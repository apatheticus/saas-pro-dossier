export function Topbar({ brand = 'SaaSPro', center, right, style }) {
  return (
    <header className="sp-topbar" style={{ display: 'flex', alignItems: 'center', gap: 20, height: 62, padding: '0 22px',
      background: 'var(--fill-header)', borderRadius: 'var(--radius-lg) var(--radius-lg) 0 0',
      fontFamily: 'var(--font-sans)', boxSizing: 'border-box', ...style }}>
      <span style={{ color: '#fff', fontSize: 17, fontWeight: 800, letterSpacing: '-0.01em' }}>{brand}</span>
      <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>{center}</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>{right}</div>
    </header>
  );
}
