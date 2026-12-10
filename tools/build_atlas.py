"""Assemble the open-source DRC Atlas (osrf/drcsim, Apache 2.0) upper body
into one glb, posed with the arms lowered. Usage: build_atlas.py <drcsim dir> <out.glb>"""
import re, sys, math
import xml.etree.ElementTree as ET
import numpy as np
import trimesh
from trimesh.transformations import euler_matrix, rotation_matrix, translation_matrix

root_dir, out = sys.argv[1], sys.argv[2]
desc = f'{root_dir}/atlas_description'
text = open(f'{desc}/urdf/atlas_v4.urdf').read()
text = re.sub(r'\$\{([^}]*)\}', lambda m: repr(eval(m.group(1), {})), text)
urdf = ET.fromstring(text)

def origin(el):
    o = el.find('origin') if el is not None else None
    xyz = [float(v) for v in (o.get('xyz', '0 0 0') if o is not None else '0 0 0').split()]
    rpy = [float(v) for v in (o.get('rpy', '0 0 0') if o is not None else '0 0 0').split()]
    return translation_matrix(xyz) @ euler_matrix(*rpy, axes='sxyz')

def mesh_path(fn):
    fn = fn.replace('package://atlas_description', desc)
    fn = fn.replace('package://multisense_sl_description', f'{root_dir}/multisense_sl_description')
    return fn

links = {}
for link in urdf.findall('link'):
    vis = link.find('visual')
    if vis is None or vis.find('geometry/mesh') is None:
        continue
    links[link.get('name')] = (origin(vis), mesh_path(vis.find('geometry/mesh').get('filename')))

joints = {}
for j in urdf.findall('joint'):
    joints[j.get('name')] = dict(
        parent=j.find('parent').get('link'), child=j.find('child').get('link'),
        origin=origin(j), axis=np.array([float(v) for v in (j.find('axis').get('xyz') if j.find('axis') is not None else '1 0 0').split()]))

# Head: MultiSense SL sensor head and its spinning Hokuyo LiDAR.
links['head'] = (np.eye(4), f'{root_dir}/multisense_sl_description/meshes/head.dae')
links['hokuyo_link'] = (euler_matrix(math.pi / 2, 0, math.pi / 2, axes='sxyz'),
                        f'{root_dir}/multisense_sl_description/meshes/hokuyo_link.STL')
joints['hokuyo_joint'] = dict(parent='head', child='hokuyo_link',
                              origin=translation_matrix([-0.0446, 0, 0.0880]), axis=np.array([1.0, 0, 0]))

# Pose: arms lowered beside the body, elbows slightly bent.
POSE = {
    'l_arm_shx': -1.42, 'r_arm_shx': 1.42,
    'l_arm_shz': -0.05, 'r_arm_shz': 0.05,
    'l_arm_ely': 1.4, 'r_arm_ely': 1.4,
    'l_arm_elx': 0.5, 'r_arm_elx': -0.5,
}
UPPER = {'pelvis', 'ltorso', 'mtorso', 'utorso', 'head', 'hokuyo_link'}
for side in 'lr':
    UPPER |= {f'{side}_clav', f'{side}_scap', f'{side}_uarm', f'{side}_larm', f'{side}_farm', f'{side}_hand'}

children = {}
for name, j in joints.items():
    children.setdefault(j['parent'], []).append((name, j))

scene = trimesh.Scene()
# z-up (ROS) to y-up (glTF)
scene.graph.update(frame_from='world', frame_to='atlas', matrix=rotation_matrix(-math.pi / 2, [1, 0, 0]))

def add_link(name, frame):
    if name not in links:
        return
    vis_tf, path = links[name]
    loaded = trimesh.load(path, force='scene')
    for node in loaded.graph.nodes_geometry:
        tf, geom_name = loaded.graph[node]
        geom = loaded.geometry[geom_name].copy()
        geom.merge_vertices()
        geom = geom.smooth_shaded  # split normals at sharp CAD edges
        geom.visual = trimesh.visual.ColorVisuals(geom, face_colors=[180, 180, 180, 255])
        scene.add_geometry(geom, node_name=f'{name}__{node}', geom_name=f'{name}__{geom_name}',
                           parent_node_name=frame, transform=vis_tf @ tf)

def walk(link, parent_frame):
    add_link(link, parent_frame)
    for jname, j in children.get(link, []):
        if j['child'] not in UPPER:
            continue
        angle = POSE.get(jname, 0.0)
        tf = j['origin'] @ rotation_matrix(angle, j['axis'])
        frame = f"J_{jname}"
        scene.graph.update(frame_from=parent_frame, frame_to=frame, matrix=tf)
        walk(j['child'], frame)

scene.graph.update(frame_from='atlas', frame_to='L_pelvis', matrix=np.eye(4))
walk('pelvis', 'L_pelvis')
print('parts:', len(scene.geometry), 'bounds (m):', np.round(scene.bounds, 3).tolist())
scene.export(out, include_normals=True)
