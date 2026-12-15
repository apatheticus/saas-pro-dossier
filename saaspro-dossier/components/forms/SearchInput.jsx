export function SearchInput({ placeholder = 'Search…', glass, onChange, style, ...rest }) {
  const [focus, setFocus] = React.useState(false);
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, height: 38, padding: '0 14px', minWidth: 220,
      borderRadius: 'var(--radius-sm)',
      background: glass ? 'rgba(23,22,19,0.3)' : 'var(--surface-control)',
      border: '1px solid ' + (focus ? (glass ? '#fff' : 'transparent') : (glass ? 'rgba(255,255,255,0.85)' : 'var(--border-control)')),
      backdropFilter: glass ? 'blur(12px)' : 'none',
      boxShadow: focus ? 'var(--focus-ring)' : glass ? 'var(--shadow-inner-glass)' : 'var(--shadow-xs)',
      transition: 'all var(--dur-fast) var(--ease-out)', ...style }}>
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={glass ? '#fff' : 'var(--text-muted)'} strokeWidth="2.2" strokeLinecap="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.5" y2="16.5"/></svg>
      <input placeholder={placeholder} onChange={onChange} {...rest}
        onFocus={e => { setFocus(true); }}
        onBlur={e => { setFocus(false); }}
        style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent', minWidth: 0,
          fontFamily: 'var(--font-sans)', fontSize: 13,
          color: glass ? '#fff' : 'var(--ink-800)' }}
        className={glass ? 'sp-search-glass' : ''} />
      {glass && <style>{'.sp-search-glass::placeholder{ color: rgba(255,255,255,0.8);}'}</style>}
    </span>
  );
}
