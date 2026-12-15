export function Checkbox({ label, checked, defaultChecked, onChange, disabled, style }) {
  const [internal, setInternal] = React.useState(!!defaultChecked);
  const [focus, setFocus] = React.useState(false);
  const isOn = checked !== undefined ? checked : internal;
  const toggle = () => { if (disabled) return; if (checked === undefined) setInternal(v => !v); onChange && onChange(!isOn); };
  return (
    <label style={{ display: 'inline-flex', alignItems: 'center', gap: 9, cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1, fontFamily: 'var(--font-sans)', fontSize: 13, color: 'var(--ink-700)', userSelect: 'none', ...style }}>
      <span className="sp-check" data-on={isOn ? '' : undefined} data-focus={focus ? '' : undefined}
        style={{ position: 'relative', flexShrink: 0, boxSizing: 'border-box', width: 19, height: 19, borderRadius: 'min(6px, var(--radius-max))', display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        background: isOn ? 'var(--fill-brand)' : 'var(--surface-control)',
        border: isOn ? 'none' : '1.5px solid var(--border-control)',
        boxShadow: focus ? 'var(--focus-ring)' : isOn ? 'var(--shadow-sm)' : 'none',
        outline: focus ? '2px solid transparent' : 'none', outlineOffset: 2,
        transition: 'all var(--dur-fast) var(--ease-spring)' }}>
        {/* The real checkbox: invisible, on top of the box. It takes the click, the Tab stop and the Space key. */}
        <input type="checkbox" checked={!!isOn} disabled={disabled} onChange={toggle}
          onFocus={e => setFocus(e.target.matches(':focus-visible'))} onKeyDown={() => setFocus(true)} onBlur={() => setFocus(false)}
          style={{ position: 'absolute', top: '50%', left: '50%', width: 19, height: 19, margin: 0, transform: 'translate(-50%, -50%)', opacity: 0, cursor: 'inherit' }} />
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="var(--text-on-brand)" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"
          style={{ opacity: isOn ? 1 : 0, transform: isOn ? 'scale(1)' : 'scale(0.5)', transition: 'all var(--dur-fast) var(--ease-spring)' }}>
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </span>
      {label}
    </label>
  );
}
