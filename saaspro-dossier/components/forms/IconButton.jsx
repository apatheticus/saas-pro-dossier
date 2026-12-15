export function IconButton({ variant = 'outline', size = 'md', label, disabled, children, style, ...rest }) {
  const dims = { sm: 30, md: 38, lg: 46 };
  const d = dims[size] || 38;
  const variants = {
    primary: { background: 'var(--fill-brand)', color: 'var(--text-on-brand)', border: 'none', boxShadow: 'var(--shadow-sm)' },
    outline: { background: 'var(--surface-raised)', color: 'var(--ink-600)', border: '1px solid var(--border-default)', boxShadow: 'var(--shadow-xs)' },
    ghost: { background: 'transparent', color: 'var(--ink-500)', border: 'none' },
    dark: { background: 'transparent', color: '#fff', border: '1px solid var(--border-control-dark)' },
    glass: { background: 'rgba(var(--glass-rgb),0.55)', color: 'var(--ink-700)', border: '1px solid var(--border-glass)', backdropFilter: 'blur(12px)', boxShadow: 'var(--shadow-inner-glass)' },
  };
  return (
    <button aria-label={label} title={label} disabled={disabled}
      style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: d, height: d,
        borderRadius: 'var(--radius-sm)', cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.5 : 1,
        transition: 'transform var(--dur-instant) var(--ease-out), background var(--dur-fast) var(--ease-out)',
        ...variants[variant], ...style }}
      onMouseDown={e => { if (!disabled) e.currentTarget.style.transform = 'scale(0.94)'; }}
      onMouseUp={e => { e.currentTarget.style.transform = 'none'; }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'none'; }}
      {...rest}
    >{children}</button>
  );
}
