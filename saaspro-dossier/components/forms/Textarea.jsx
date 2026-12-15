export function Textarea({ label, hint, error, rows = 4, style, ...rest }) {
  const [focus, setFocus] = React.useState(false);
  return (
    <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontFamily: 'var(--font-sans)', ...style }}>
      {label && <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--ink-700)' }}>{label}</span>}
      <textarea rows={rows} {...rest}
        onFocus={e => { setFocus(true); rest.onFocus && rest.onFocus(e); }}
        onBlur={e => { setFocus(false); rest.onBlur && rest.onBlur(e); }}
        style={{ resize: 'vertical', padding: '10px 12px', background: 'var(--surface-control)',
          borderRadius: 'var(--radius-sm)', outline: 'none',
          border: '1px solid ' + (error ? 'var(--danger)' : focus ? 'transparent' : 'var(--border-control)'),
          boxShadow: focus ? 'var(--focus-ring)' : 'var(--shadow-xs)',
          fontFamily: 'var(--font-sans)', fontSize: 13, color: 'var(--ink-800)', lineHeight: 1.55,
          transition: 'border-color var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out)' }} />
      {(error || hint) && <span style={{ fontSize: 11.5, color: error ? 'var(--danger-text)' : 'var(--text-muted)' }}>{error || hint}</span>}
    </label>
  );
}
