export function RaisedPanel({ title, action, padding = 16, children, style }) {
  return (
    <div style={{ background: 'var(--surface-dark-raised)', color: '#fff', borderRadius: 'var(--radius-lg)', padding, minWidth: 0, boxSizing: 'border-box',
      fontFamily: 'var(--font-sans)', ...style }}>
      {(title || action) && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, minHeight: 30, marginBottom: 10 }}>
          <span style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.3 }}>{title}</span>
          {action}
        </div>
      )}
      {children}
    </div>
  );
}
