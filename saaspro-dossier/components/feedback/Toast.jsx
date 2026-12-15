export function Toast({ status = 'success', title, message, onDismiss, progress, style }) {
  const map = { success: 'var(--success)', warning: 'var(--warning)', danger: 'var(--danger)', info: 'var(--info)', brand: 'var(--brand-500)' };
  const c = map[status] || map.success;
  const on = { warning: 'var(--ink-fixed)', danger: '#fff', info: '#fff', brand: 'var(--text-on-brand)' }[status] || 'var(--ink-fixed)';
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', width: 340, padding: '14px 16px',
      background: 'rgba(var(--glass-rgb),0.85)', backdropFilter: 'blur(16px)',
      borderRadius: 'var(--radius-md)', border: '1px solid var(--border-glass)',
      boxShadow: 'var(--shadow-lg), var(--shadow-inner-glass)', position: 'relative', overflow: 'hidden',
      fontFamily: 'var(--font-sans)', animation: 'sp-toast-in var(--dur-base) var(--ease-enter) both', ...style }}>
      <span style={{ width: 30, height: 30, borderRadius: 'min(10px, var(--radius-max))', background: c, flexShrink: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 12px ' + 'rgba(0,0,0,0.15)' }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={on} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          {status === 'success' ? <polyline points="20 6 9 17 4 12" /> : status === 'danger' ? <path d="M15 9l-6 6m0-6 6 6" /> : <path d="M12 8v5m0 3.5h.01" />}
        </svg>
      </span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink-900)' }}>{title}</div>
        {message && <div style={{ fontSize: 12, color: 'var(--ink-500)', marginTop: 2, lineHeight: 1.45 }}>{message}</div>}
      </div>
      {onDismiss && <button onClick={onDismiss} style={{ border: 'none', background: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontSize: 16, lineHeight: 1, padding: 0 }}>×</button>}
      {progress !== undefined && (
        <span style={{ position: 'absolute', left: 0, bottom: 0, height: 3, width: progress + '%',
          background: c, borderRadius: 'var(--radius-pill)', transition: 'width 100ms linear' }} />
      )}
    </div>
  );
}
