export function Tabs({ tabs = [], value, defaultValue, onChange, variant = 'underline', dark, style }) {
  const [internal, setInternal] = React.useState(defaultValue || tabs[0]);
  const current = value !== undefined ? value : internal;
  const pick = t => { if (value === undefined) setInternal(t); onChange && onChange(t); };
  if (variant === 'pills') {
    return (
      <div style={{ display: 'inline-flex', gap: 4, padding: 4, background: dark ? 'rgba(255,255,255,0.08)' : 'var(--ink-050)', borderRadius: 'min(12px, var(--radius-max))', fontFamily: 'var(--font-sans)', ...style }}>
        {tabs.map(t => (
          <button key={t} onClick={() => pick(t)}
            style={{ height: 32, padding: '0 16px', borderRadius: 'min(9px, var(--radius-max))', border: 'none', cursor: 'pointer',
              background: current === t ? (dark ? '#fff' : 'var(--surface-raised)') : 'transparent',
              color: current === t ? (dark ? 'var(--ink-fixed)' : 'var(--ink-900)') : dark ? 'var(--navy-text-dim)' : 'var(--ink-500)',
              fontSize: 12.5, fontWeight: 600, fontFamily: 'inherit',
              boxShadow: current === t ? 'var(--shadow-sm)' : 'none',
              transition: 'all var(--dur-fast) var(--ease-out)' }}>{t}</button>
        ))}
      </div>
    );
  }
  return (
    <div style={{ display: 'flex', gap: 22, borderBottom: '1px solid var(--border-subtle)', fontFamily: 'var(--font-sans)', ...style }}>
      {tabs.map(t => (
        <button key={t} onClick={() => pick(t)}
          style={{ padding: '10px 2px 9px', borderStyle: 'solid', borderWidth: '0 0 2px', borderColor: current === t ? 'var(--brand-500)' : 'transparent', background: 'none', cursor: 'pointer',
            fontSize: 13, fontWeight: 600, fontFamily: 'inherit',
            color: current === t ? 'var(--brand-600)' : 'var(--ink-500)',
            transition: 'color var(--dur-fast) var(--ease-out)' }}>{t}</button>
      ))}
    </div>
  );
}
