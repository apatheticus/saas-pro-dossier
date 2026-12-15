export function TabColumns({ items = [], active = 'max', minHeight = 96, maxHeight = 166, dark, onSelect, style }) {
  const [m, setM] = React.useState(false);
  React.useEffect(() => { const r = requestAnimationFrame(() => setM(true)); return () => cancelAnimationFrame(r); }, []);
  const max = Math.max(1, ...items.map(i => i.value || 0));
  const idx = active === 'max' ? items.findIndex(i => (i.value || 0) === max) : active;
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, fontFamily: 'var(--font-sans)', ...style }}>
      {items.map((it, i) => {
        const on = i === idx;
        const Tag = it.href ? 'a' : onSelect ? 'button' : 'div';
        const shown = it.display != null ? it.display : it.value;
        return (
          <Tag key={i} href={it.href} onClick={onSelect ? () => onSelect(it, i) : undefined} aria-label={it.label + ': ' + shown}
            style={{ flex: 1, minWidth: 0, boxSizing: 'border-box', height: m ? minHeight + (maxHeight - minHeight) * ((it.value || 0) / max) : minHeight,
              display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '14px 12px', border: 'none', textAlign: 'left',
              textDecoration: 'none', cursor: Tag === 'div' ? 'default' : 'pointer', borderRadius: 'var(--radius-md) var(--radius-md) 0 0',
              background: on ? 'var(--fill-brand)' : dark ? 'var(--surface-dark-raised)' : 'var(--brand-050)',
              color: on ? 'var(--text-on-brand)' : dark ? 'var(--navy-text)' : 'var(--ink-700)',
              fontFamily: 'inherit', fontSize: 12, fontWeight: 600, lineHeight: 1.3, transition: 'height var(--dur-slow) var(--ease-out)' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 15 }}>{shown}</span>
            <span>{it.label}</span>
          </Tag>
        );
      })}
    </div>
  );
}
