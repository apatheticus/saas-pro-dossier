export function BoardLane({ title, count, more, onMore, emptyLabel = 'Nothing here', width = 240, children, style }) {
  const empty = React.Children.count(children) === 0;
  return (
    <section aria-label={title + (count != null ? ', ' + count : '')}
      style={{ flex: '0 0 ' + width + 'px', width, minWidth: 0, boxSizing: 'border-box', alignSelf: 'flex-start', scrollSnapAlign: 'start',
        display: 'flex', flexDirection: 'column', gap: 6, padding: 8, borderRadius: 'var(--radius-lg)',
        background: 'var(--surface-dark-raised)', fontFamily: 'var(--font-sans)', ...style }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, minHeight: 38, padding: '4px 6px 2px' }}>
        <h3 style={{ margin: 0, fontSize: 13, fontWeight: 700, lineHeight: 1.3, color: '#fff' }}>{title}</h3>
        {count != null && <span style={{ minWidth: 24, height: 22, padding: '0 7px', borderRadius: 'var(--radius-pill)', boxSizing: 'border-box', flexShrink: 0,
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: '#fff', color: 'var(--brand-700)',
          fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 700 }}>{count}</span>}
      </div>
      {children}
      {empty && <div style={{ minHeight: 84, padding: 10, borderRadius: 'min(12px, var(--radius-max))', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center',
        border: '1px dashed var(--border-control-dark)', background: 'var(--hatch-dark)', fontSize: 12, color: 'var(--navy-text-muted)' }}>{emptyLabel}</div>}
      {more > 0 && <button onClick={onMore} style={{ height: 32, width: '100%', borderRadius: 'var(--radius-sm)', cursor: 'pointer', background: 'transparent',
        border: '1px dashed var(--border-control-dark)', color: '#fff', fontFamily: 'inherit', fontSize: 12, fontWeight: 600 }}>Show {more} more</button>}
    </section>
  );
}
