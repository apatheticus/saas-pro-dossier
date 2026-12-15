export function Radio({ options = [], value, defaultValue, onChange, name, style }) {
  const [internal, setInternal] = React.useState(defaultValue);
  const [focused, setFocused] = React.useState(null);
  const autoName = React.useId();
  const current = value !== undefined ? value : internal;
  return (
    <div role="radiogroup" style={{ display: 'flex', flexDirection: 'column', gap: 10, ...style }}>
      {options.map(o => {
        const v = typeof o === 'string' ? o : o.value;
        const l = typeof o === 'string' ? o : o.label;
        const on = current === v;
        return (
          <label key={v}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 9, cursor: 'pointer',
              fontFamily: 'var(--font-sans)', fontSize: 13, color: 'var(--ink-700)', userSelect: 'none' }}>
            <span style={{ position: 'relative', flexShrink: 0, boxSizing: 'border-box', width: 19, height: 19, borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              border: on ? '6px solid var(--brand-500)' : '1.5px solid var(--border-control)', background: 'var(--surface-control)',
              boxShadow: focused === v ? 'var(--focus-ring)' : 'none',
              outline: focused === v ? '2px solid transparent' : 'none', outlineOffset: 2,
              transition: 'border var(--dur-fast) var(--ease-spring)' }}>
              {/* The real radio: invisible, on top of the dot. One Tab stop per group; the arrow keys move the choice. */}
              <input type="radio" name={name || autoName} value={v} checked={on}
                onChange={() => { if (value === undefined) setInternal(v); onChange && onChange(v); }}
                onFocus={e => setFocused(e.target.matches(':focus-visible') ? v : null)} onKeyDown={() => setFocused(v)} onBlur={() => setFocused(null)}
                style={{ position: 'absolute', top: '50%', left: '50%', width: 19, height: 19, margin: 0, transform: 'translate(-50%, -50%)', opacity: 0, cursor: 'inherit' }} />
            </span>
            {l}
          </label>
        );
      })}
    </div>
  );
}
