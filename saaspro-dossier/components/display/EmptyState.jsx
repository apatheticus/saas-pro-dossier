export function EmptyState({ title = 'Nothing here yet', message, action, icon, style }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10,
      padding: '36px 24px', textAlign: 'center', fontFamily: 'var(--font-sans)', ...style }}>
      <span style={{ width: 56, height: 56, borderRadius: 'min(18px, var(--radius-max))', background: 'var(--brand-050)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--brand-400)',
        animation: 'sp-float 3s var(--ease-in-out) infinite' }}>
        {icon || <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.5" y2="16.5"/></svg>}
      </span>
      <span style={{ fontSize: 15, fontWeight: 700, color: 'var(--ink-800)' }}>{title}</span>
      {message && <span style={{ fontSize: 12.5, color: 'var(--text-muted)', maxWidth: 280, lineHeight: 1.5 }}>{message}</span>}
      {action && <div style={{ marginTop: 6 }}>{action}</div>}
    </div>
  );
}
