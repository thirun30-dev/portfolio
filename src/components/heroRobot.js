import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

// An original service-humanoid built from primitives: a ring-light head,
// a two-tone torso, shoulder pods and segmented arms. No external model.
const PANEL = 0xb4b9c0; // colour of the body panels

export function createRobotScene(canvasParent, { onLoaded } = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  canvasParent.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTexture;

  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);
  camera.position.set(0, 0, 10.5);

  // Dark studio: a soft key from the front, rims from behind, and the ring
  // light itself spilling onto the neck and chest.
  scene.add(new THREE.AmbientLight(0xffffff, 0.02));
  const key = new THREE.DirectionalLight(0xffffff, 0.45);
  key.position.set(-3, 3, 6);
  scene.add(key);
  const rimA = new THREE.DirectionalLight(0xffffff, 2.2);
  rimA.position.set(4, 3, -5);
  scene.add(rimA);
  const rimB = new THREE.DirectionalLight(0xe6f0ff, 1.4);
  rimB.position.set(-5, 1, -4);
  scene.add(rimB);

  // Materials ------------------------------------------------------------
  const shell = new THREE.MeshPhysicalMaterial({
    color: 0x121316, metalness: 0.2, roughness: 0.5, clearcoat: 0.5,
    clearcoatRoughness: 0.35, envMapIntensity: 0.35,
  });
  const panel = new THREE.MeshPhysicalMaterial({
    color: PANEL, metalness: 0.35, roughness: 0.42, clearcoat: 0.3,
    clearcoatRoughness: 0.45, envMapIntensity: 0.55,
  });
  const face = new THREE.MeshPhysicalMaterial({
    color: 0x020203, metalness: 0, roughness: 0.6, clearcoat: 0.6,
    clearcoatRoughness: 0.15, envMapIntensity: 0.08,
  });
  const steel = new THREE.MeshStandardMaterial({
    color: 0x9aa3ae, metalness: 0.85, roughness: 0.32, envMapIntensity: 0.5,
  });
  const rubber = new THREE.MeshStandardMaterial({ color: 0x0c0d0f, roughness: 0.8 });
  const glow = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
  const materials = [shell, panel, face, steel, rubber, glow];

  const box = (w, h, d, r, mat) =>
    new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 5, r), mat);
  const cyl = (r, len, mat, seg = 48) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, seg), mat);
    return m;
  };
  const at = (mesh, x, y, z) => {
    mesh.position.set(x, y, z);
    return mesh;
  };

  const rig = new THREE.Group();
  scene.add(rig);
  const robot = new THREE.Group();
  rig.add(robot);

  // Torso ----------------------------------------------------------------
  const torso = new THREE.Group();
  robot.add(torso);
  torso.add(at(box(1.9, 0.78, 1.0, 0.22, shell), 0, -1.05, 0)); // chest
  torso.add(at(box(1.6, 0.06, 0.92, 0.03, steel), 0, -1.47, 0)); // seam
  torso.add(at(box(1.58, 1.05, 0.96, 0.2, panel), 0, -2.02, 0)); // lower panel
  torso.add(at(box(1.3, 0.5, 0.82, 0.12, shell), 0, -2.75, 0)); // waist
  for (let i = 0; i < 5; i++) {
    torso.add(at(box(0.9, 0.035, 0.05, 0.015, rubber), 0, -2.6 - i * 0.07, 0.42)); // vents
  }

  // Neck + head ----------------------------------------------------------
  const neck = new THREE.Group();
  neck.position.set(0, -0.62, 0);
  robot.add(neck);
  neck.add(at(box(0.5, 0.12, 0.46, 0.04, steel), 0, 0, 0.05)); // collar plate
  neck.add(at(cyl(0.13, 0.34, shell), 0, 0.17, 0));

  const head = new THREE.Group();
  head.position.set(0, 0.62, 0); // head centre sits 0.62 above the collar
  neck.add(head);

  // The head is a short cylinder facing the camera, a glowing ring on its face.
  const R = 0.58;
  const can = cyl(R, 0.72, panel, 64);
  can.rotation.x = Math.PI / 2;
  can.position.z = -0.12;
  head.add(can);
  const backCap = new THREE.Mesh(new THREE.SphereGeometry(R, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), shell);
  backCap.rotation.x = -Math.PI / 2;
  backCap.scale.set(1, 0.38, 1);
  backCap.position.z = -0.48;
  head.add(backCap);
  for (let i = 0; i < 6; i++) {
    const rib = new THREE.Mesh(new THREE.TorusGeometry(R + 0.005, 0.012, 8, 64), rubber);
    rib.position.z = -0.2 - i * 0.045;
    head.add(rib);
  }
  const bezel = new THREE.Mesh(new THREE.TorusGeometry(R - 0.04, 0.07, 24, 96), shell);
  bezel.position.z = 0.25;
  head.add(bezel);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(R - 0.06, 0.05, 24, 128), glow);
  ring.position.z = 0.3;
  head.add(ring);
  const faceDisc = new THREE.Mesh(new THREE.CircleGeometry(R - 0.1, 64), face);
  faceDisc.position.z = 0.255;
  head.add(faceDisc);
  head.add(at(box(0.36, 0.11, 0.04, 0.018, rubber), 0, -0.22, 0.27)); // sensor slot
  const lens = new THREE.Mesh(new THREE.CircleGeometry(0.03, 24), steel);
  lens.position.set(0.1, -0.22, 0.292);
  head.add(lens);

  // Soft halo sprite behind the ring, so it reads as a light source.
  const haloTex = (() => {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const g = c.getContext('2d');
    const grad = g.createRadialGradient(64, 64, 34, 64, 64, 64);
    grad.addColorStop(0, 'rgba(255,255,255,0)');
    grad.addColorStop(0.18, 'rgba(255,255,255,0.55)');
    grad.addColorStop(0.45, 'rgba(220,235,255,0.12)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  })();
  const haloMat = new THREE.MeshBasicMaterial({
    map: haloTex, transparent: true, depthWrite: false,
    blending: THREE.AdditiveBlending, toneMapped: false,
  });
  materials.push(haloMat);
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(1.95, 1.95), haloMat);
  halo.position.z = 0.32;
  head.add(halo);

  // Light thrown by the ring onto the collar and chest.
  const ringLight = new THREE.PointLight(0xffffff, 3, 2.6, 1.6);
  ringLight.position.set(0, -0.85, 0.45);
  head.add(ringLight);

  // Antenna on the top-right of the head.
  const antenna = new THREE.Group();
  antenna.position.set(0.36, R * 0.82, -0.28);
  head.add(antenna);
  antenna.add(at(cyl(0.045, 0.3, panel, 24), 0, 0.15, 0));
  antenna.add(at(cyl(0.047, 0.08, glow, 24), 0, 0.34, 0));

  // Arms -----------------------------------------------------------------
  const arms = [];
  for (const side of [-1, 1]) {
    const shoulder = new THREE.Group();
    shoulder.position.set(side * 1.12, -0.98, 0);
    robot.add(shoulder);

    const pod = new THREE.Mesh(new THREE.SphereGeometry(0.38, 48, 32), shell);
    pod.scale.set(0.75, 1, 1);
    pod.rotation.z = Math.PI / 2;
    shoulder.add(pod);
    const podCap = cyl(0.3, 0.03, rubber, 64);
    podCap.rotation.z = Math.PI / 2;
    podCap.position.x = side * 0.27;
    shoulder.add(podCap);

    const upper = new THREE.Group();
    upper.position.set(side * 0.1, -0.18, 0);
    upper.rotation.z = side * 0.1;
    shoulder.add(upper);
    upper.add(at(box(0.42, 0.95, 0.46, 0.14, panel), side * 0.06, -0.52, 0));
    upper.add(at(box(0.3, 0.06, 0.4, 0.02, rubber), side * 0.06, -0.2, 0.02));

    const elbow = new THREE.Group();
    elbow.position.set(side * 0.06, -1.1, 0);
    upper.add(elbow);
    const ej = cyl(0.2, 0.44, shell, 48);
    ej.rotation.z = Math.PI / 2;
    elbow.add(ej);
    elbow.rotation.x = -0.35;
    elbow.add(at(box(0.38, 0.9, 0.42, 0.13, panel), 0, -0.5, 0));
    elbow.add(at(box(0.34, 0.22, 0.38, 0.08, shell), 0, -1.02, 0)); // wrist

    arms.push({ side, shoulder, elbow });
  }

  // Hips peeking out below the waist, for a sense of a full body.
  for (const side of [-1, 1]) {
    const hip = cyl(0.3, 0.4, shell, 48);
    hip.rotation.z = Math.PI / 2;
    hip.position.set(side * 0.62, -3.15, 0);
    robot.add(hip);
  }

  robot.traverse((o) => {
    if (o.isMesh) o.castShadow = false;
  });

  // Head centre at y=0 in robot space; place it above the hero's centre.
  rig.position.set(0, 0.35, 0);
  rig.scale.setScalar(0.74);

  const state = { px: 0, py: 0, yaw: 0, pitch: 0, visible: true, frame: 0 };
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const resize = () => {
    const w = canvasParent.clientWidth;
    const h = canvasParent.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.position.z = w / h < 0.9 ? 13 : 10.5;
    camera.updateProjectionMatrix();
  };
  const observer = new ResizeObserver(resize);
  observer.observe(canvasParent);
  resize();

  const onMove = (e) => {
    state.px = e.clientX / window.innerWidth - 0.5;
    state.py = e.clientY / window.innerHeight - 0.5;
  };
  window.addEventListener('pointermove', onMove, { passive: true });

  const io = new IntersectionObserver((entries) => {
    state.visible = entries[0].isIntersecting;
  });
  io.observe(canvasParent);

  const render = (now) => {
    state.frame = requestAnimationFrame(render);
    if (!state.visible) return;
    const t = now / 1000;
    const idleYaw = reduced ? 0 : Math.sin(t * 0.35) * 0.12;
    const idlePitch = reduced ? 0 : Math.sin(t * 0.5) * 0.04;
    state.yaw += (state.px * 0.9 + idleYaw - state.yaw) * 0.05;
    state.pitch += (state.py * 0.5 + idlePitch - state.pitch) * 0.05;

    // The head looks toward the pointer; the body follows a little.
    head.rotation.y = -0.38 + state.yaw * 0.8; // rest in a slight turn, like a glance
    head.rotation.x = state.pitch * 0.5;
    robot.rotation.y = state.yaw * 0.25;
    const breathe = reduced ? 0 : Math.sin(t * 1.1);
    torso.position.y = breathe * 0.008;
    for (const a of arms) {
      a.shoulder.rotation.x = (reduced ? 0 : Math.sin(t * 0.7 + a.side) * 0.04) - state.yaw * a.side * 0.08;
    }
    // A slow "breathing" pulse on the ring light.
    const pulse = reduced ? 1 : 0.85 + Math.sin(t * 1.6) * 0.15;
    haloMat.opacity = pulse;
    ringLight.intensity = 1.6 + pulse * 0.9;

    renderer.render(scene, camera);
  };
  state.frame = requestAnimationFrame(render);
  onLoaded?.();

  return () => {
    cancelAnimationFrame(state.frame);
    observer.disconnect();
    io.disconnect();
    window.removeEventListener('pointermove', onMove);
    scene.traverse((o) => {
      o.geometry?.dispose();
    });
    materials.forEach((m) => m.dispose());
    haloTex.dispose();
    envTexture.dispose();
    pmrem.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
}
