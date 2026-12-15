export function Tile({ label, icon, value, note, mono, empty, children, style }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 10, minHeight: 96, boxSizing: 'border-box', padding: 14,
      borderRadius: 'var(--radius-md)', background: empty ? 'var(--hatch-dark)' : 'var(--surface-dark-tile)',
      border: empty ? '1px dashed var(--border-control-dark)' : '1px solid transparent', color: '#fff', fontFamily: 'var(--font-sans)', ...style }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, fontWeight: 500, color: 'var(--navy-text-muted)' }}>{icon}{label}</div>
      <div>
        {value != null && <div style={{ fontSize: mono ? 16 : 15, fontWeight: 600, lineHeight: 1.3, fontVariantNumeric: 'tabular-nums',
          fontFamily: mono ? 'var(--font-mono)' : 'inherit' }}>{value}</div>}
        {note && <div style={{ marginTop: 6, fontSize: 12, color: 'var(--navy-text-muted)' }}>{note}</div>}
        {children}
      </div>
    </div>
  );
}
