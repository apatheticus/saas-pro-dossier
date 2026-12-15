export function Switch({ label, checked, defaultChecked, onChange, disabled, style }) {
  const [internal, setInternal] = React.useState(!!defaultChecked);
  const [focus, setFocus] = React.useState(false);
  const isOn = checked !== undefined ? checked : internal;
  const toggle = () => { if (disabled) return; if (checked === undefined) setInternal(v => !v); onChange && onChange(!isOn); };
  return (
    <label style={{ display: 'inline-flex', alignItems: 'center', gap: 10, cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1, fontFamily: 'var(--font-sans)', fontSize: 13, color: 'var(--ink-700)', userSelect: 'none', ...style }}>
      <span className="sp-switch" data-on={isOn ? '' : undefined} data-focus={focus ? '' : undefined}
        style={{ width: 40, height: 23, borderRadius: 'var(--radius-pill)', position: 'relative', flexShrink: 0,
        background: isOn ? 'var(--fill-brand)' : 'var(--surface-control)',
        boxShadow: (focus ? 'var(--focus-ring), ' : '') + (isOn ? 'inset 0 1px 2px rgba(0,0,0,0.15), var(--glow-brand)' : 'inset 0 0 0 1.5px var(--border-control)'),
        outline: focus ? '2px solid transparent' : 'none', outlineOffset: 2,
        transition: 'all var(--dur-base) var(--ease-spring)' }}>
        <span className="sp-switch-knob" style={{ position: 'absolute', top: 2.5, left: isOn ? 19.5 : 2.5, width: 18, height: 18, borderRadius: 'var(--radius-round)',
          background: isOn ? 'var(--text-on-brand)' : 'var(--border-control)', boxShadow: isOn ? '0 1px 3px rgba(0,0,0,0.25)' : 'none',
          transition: 'left var(--dur-base) var(--ease-spring)' }} />
        {/* The real switch: invisible, on top of the track. It takes the click, the Tab stop and the Space key. */}
        <input type="checkbox" role="switch" checked={!!isOn} disabled={disabled} onChange={toggle}
          onFocus={e => setFocus(e.target.matches(':focus-visible'))} onKeyDown={() => setFocus(true)} onBlur={() => setFocus(false)}
          style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', margin: 0, opacity: 0, cursor: 'inherit' }} />
      </span>
      {label}
    </label>
  );
}
