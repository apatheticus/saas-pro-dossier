export function Input({ label, hint, error, prefix, suffix, size = 'md', style, ...rest }) {
  const h = size === 'sm' ? 34 : 42;
  const [focus, setFocus] = React.useState(false);
  return (
    <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontFamily: 'var(--font-sans)', ...style }}>
      {label && <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--ink-700)' }}>{label}</span>}
      <span style={{ display: 'flex', alignItems: 'center', gap: 8, height: h, padding: '0 12px',
        background: 'var(--surface-control)', borderRadius: 'var(--radius-sm)',
        border: '1px solid ' + (error ? 'var(--danger)' : focus ? 'transparent' : 'var(--border-control)'),
        boxShadow: focus ? 'var(--focus-ring)' : 'var(--shadow-xs)',
        transition: 'border-color var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out)' }}>
        {prefix && <span style={{ color: 'var(--text-muted)', display: 'flex' }}>{prefix}</span>}
        <input {...rest}
          onFocus={e => { setFocus(true); rest.onFocus && rest.onFocus(e); }}
          onBlur={e => { setFocus(false); rest.onBlur && rest.onBlur(e); }}
          style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent',
            fontFamily: 'var(--font-sans)', fontSize: 13, color: 'var(--ink-800)', minWidth: 0 }} />
        {suffix && <span style={{ color: 'var(--text-muted)', display: 'flex' }}>{suffix}</span>}
      </span>
      {(error || hint) && <span style={{ fontSize: 11.5, color: error ? 'var(--danger-text)' : 'var(--text-muted)' }}>{error || hint}</span>}
    </label>
  );
}
