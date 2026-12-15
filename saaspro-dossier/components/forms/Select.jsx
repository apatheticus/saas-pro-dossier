export function Select({ label, options = [], hint, error, dark, compact, style, ...rest }) {
  const [focus, setFocus] = React.useState(false);
  return (
    <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontFamily: 'var(--font-sans)', ...style }}>
      {label && <span style={{ fontSize: 12, fontWeight: 600, color: dark ? 'var(--navy-text)' : 'var(--ink-700)' }}>{label}</span>}
      <span style={{ position: 'relative', display: 'flex' }}>
        <select {...rest}
          onFocus={e => { setFocus(true); rest.onFocus && rest.onFocus(e); }}
          onBlur={e => { setFocus(false); rest.onBlur && rest.onBlur(e); }}
          style={{ appearance: 'none', WebkitAppearance: 'none', width: '100%', height: compact ? 30 : 42, padding: compact ? '0 28px 0 10px' : '0 34px 0 12px',
            background: dark ? 'var(--navy-900)' : 'var(--surface-control)', borderRadius: 'var(--radius-sm)', outline: 'none', cursor: 'pointer', textOverflow: 'ellipsis',
            border: '1px solid ' + (error ? 'var(--danger)' : focus ? 'transparent' : dark ? 'var(--border-control-dark)' : 'var(--border-control)'),
            boxShadow: focus ? 'var(--focus-ring)' : dark ? 'none' : 'var(--shadow-xs)',
            fontFamily: 'var(--font-sans)', fontSize: compact ? 12 : 13, color: dark ? '#fff' : 'var(--ink-800)',
            transition: 'border-color var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out)' }}>
          {options.map(o => <option key={typeof o === 'string' ? o : o.value} value={typeof o === 'string' ? o : o.value}>{typeof o === 'string' ? o : o.label}</option>)}
        </select>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={dark ? '#fff' : 'var(--text-muted)'} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"
          style={{ position: 'absolute', right: compact ? 9 : 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}>
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </span>
      {(error || hint) && <span style={{ fontSize: 11.5, color: error ? (dark ? 'var(--accent-coral)' : 'var(--danger-text)') : dark ? 'var(--navy-text-muted)' : 'var(--text-muted)' }}>{error || hint}</span>}
    </label>
  );
}
