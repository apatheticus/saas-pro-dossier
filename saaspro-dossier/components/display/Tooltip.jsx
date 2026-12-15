export function Tooltip({ label, side = 'top', children, style }) {
  const [show, setShow] = React.useState(false);
  const pos = {
    top: { bottom: '100%', left: '50%', transform: 'translate(-50%, -7px)' },
    bottom: { top: '100%', left: '50%', transform: 'translate(-50%, 7px)' },
    left: { right: '100%', top: '50%', transform: 'translate(-7px, -50%)' },
    right: { left: '100%', top: '50%', transform: 'translate(7px, -50%)' },
  };
  return (
    <span style={{ position: 'relative', display: 'inline-flex', ...style }}
      onMouseEnter={() => setShow(true)} onMouseLeave={() => setShow(false)}>
      {children}
      <span role="tooltip" style={{ position: 'absolute', zIndex: 50, whiteSpace: 'nowrap', pointerEvents: 'none',
        padding: '6px 10px', borderRadius: 'min(8px, var(--radius-max))', background: 'var(--surface-inverse)', color: 'var(--text-on-inverse)',
        fontFamily: 'var(--font-sans)', fontSize: 11.5, fontWeight: 600,
        opacity: show ? 1 : 0, transition: 'opacity var(--dur-fast) var(--ease-out)',
        boxShadow: 'var(--shadow-md)', ...pos[side] }}>
        {label}
      </span>
    </span>
  );
}
