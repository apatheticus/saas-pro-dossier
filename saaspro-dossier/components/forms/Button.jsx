export function Button({ variant = 'primary', size = 'md', icon, disabled, glow, children, style, ...rest }) {
  const sizes = { sm: { h: 32, px: 14, fs: 12 }, md: { h: 40, px: 18, fs: 13 }, lg: { h: 48, px: 24, fs: 14 } };
  const s = sizes[size] || sizes.md;
  const variants = {
    primary: { background: 'var(--fill-brand)', color: 'var(--text-on-brand)', border: 'none', boxShadow: glow ? 'var(--shadow-glow-brand)' : 'var(--shadow-sm)' },
    secondary: { background: 'var(--brand-050)', color: 'var(--brand-600)', border: '1px solid var(--brand-100)' },
    outline: { background: 'var(--surface-raised)', color: 'var(--ink-700)', border: '1px solid var(--border-default)', boxShadow: 'var(--shadow-xs)' },
    ghost: { background: 'transparent', color: 'var(--ink-600)', border: 'none' },
    dark: { background: 'transparent', color: '#fff', border: '1px solid var(--border-control-dark)' },
    danger: { background: 'var(--fill-danger)', color: 'var(--text-on-danger)', border: 'none', boxShadow: glow ? 'var(--shadow-glow-coral)' : 'var(--shadow-sm)' },
    success: { background: 'var(--fill-green)', color: 'var(--text-on-green)', border: 'none', boxShadow: glow ? 'var(--shadow-glow-green)' : 'var(--shadow-sm)' },
  };
  return (
    <button
      disabled={disabled}
      style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        height: s.h, padding: '0 ' + s.px + 'px', borderRadius: 'var(--radius-sm)',
        fontFamily: 'var(--font-sans)', fontSize: s.fs, fontWeight: 600, letterSpacing: '0.01em',
        cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.5 : 1,
        transition: 'transform var(--dur-instant) var(--ease-out), filter var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out)',
        ...variants[variant], ...style,
      }}
      onMouseDown={e => { if (!disabled) e.currentTarget.style.transform = 'scale(0.97)'; }}
      onMouseUp={e => { e.currentTarget.style.transform = 'none'; }}
      onMouseEnter={e => { if (!disabled) e.currentTarget.style.filter = 'brightness(1.06)'; }}
      onMouseLeave={e => { e.currentTarget.style.filter = 'none'; e.currentTarget.style.transform = 'none'; }}
      {...rest}
    >
      {icon}{children}
    </button>
  );
}
