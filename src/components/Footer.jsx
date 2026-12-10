export default function Footer() {
  return (
    <footer
      className="band"
      style={{
        paddingBlock: '28px',
        background: '#050608',
        color: 'var(--mute)',
        borderTop: '1px solid var(--line)',
        fontSize: '14px',
      }}
    >
      <div
        className="wrap"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          gap: '16px',
          flexWrap: 'wrap',
        }}
      >
        <span>
          © 2026 Thirunavukkarasu Veeramani · Robotics &amp; CAD engineer,
          Chennai
        </span>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}
