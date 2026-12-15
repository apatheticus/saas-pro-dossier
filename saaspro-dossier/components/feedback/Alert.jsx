export function Alert({ status = 'info', title, children, onDismiss, style }) {
  const map = {
    success: { bg: 'var(--success-soft)', fg: 'var(--success-text)', icon: <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14M22 4 12 14.01l-3-3" /> },
    warning: { bg: 'var(--warning-soft)', fg: 'var(--warning-text)', icon: <path d="m10.29 3.86-8.47 14.14A2 2 0 0 0 3.53 21h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0zM12 9v4m0 4h.01" /> },
    danger: { bg: 'var(--danger-soft)', fg: 'var(--danger-text)', icon: <path d="M12 22c5.52 0 10-4.48 10-10S17.52 2 12 2 2 6.48 2 12s4.48 10 10 10zM15 9l-6 6m0-6 6 6" /> },
    info: { bg: 'var(--info-soft)', fg: 'var(--info-text)', icon: <path d="M12 22c5.52 0 10-4.48 10-10S17.52 2 12 2 2 6.48 2 12s4.48 10 10 10zm0-6v-4m0-4h.01" /> },
  };
  const c = map[status] || map.info;
  return (
    <div style={{ display: 'flex', gap: 12, padding: '13px 16px', borderRadius: 'var(--radius-md)',
      background: c.bg, fontFamily: 'var(--font-sans)', alignItems: 'flex-start',
      animation: 'sp-fade-up var(--dur-base) var(--ease-enter) both', ...style }}>
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke={c.fg} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 1 }}>{c.icon}</svg>
      <div style={{ flex: 1 }}>
        {title && <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink-900)', marginBottom: children ? 3 : 0 }}>{title}</div>}
        {children && <div style={{ fontSize: 12.5, color: 'var(--ink-600)', lineHeight: 1.5 }}>{children}</div>}
      </div>
      {onDismiss && <button onClick={onDismiss} style={{ border: 'none', background: 'none', cursor: 'pointer', color: 'var(--ink-600)', fontSize: 16, lineHeight: 1, padding: 0 }}>×</button>}
    </div>
  );
}
