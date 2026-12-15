export function Modal({ open, title, onClose, footer, width = 440, children }) {
  if (!open) return null;
  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 100,
      background: 'rgba(23,22,19,0.45)', backdropFilter: 'blur(6px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24,
      animation: 'sp-fade-in var(--dur-base) var(--ease-enter) both' }}>
      <div onClick={e => e.stopPropagation()} role="dialog" aria-modal="true"
        style={{ width, maxWidth: '100%', maxHeight: '86vh', overflow: 'auto',
          background: 'var(--surface-raised)', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-lg)',
          fontFamily: 'var(--font-sans)', animation: 'sp-scale-in var(--dur-base) var(--ease-enter) both' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 22px 0' }}>
          <span style={{ fontSize: 16, fontWeight: 800, color: 'var(--ink-900)', letterSpacing: '-0.01em' }}>{title}</span>
          <button onClick={onClose} aria-label="Close" style={{ width: 30, height: 30, borderRadius: 'min(10px, var(--radius-max))', border: 'none',
            background: 'var(--ink-050)', color: 'var(--ink-500)', cursor: 'pointer', fontSize: 15, lineHeight: 1 }}>×</button>
        </div>
        <div style={{ padding: '16px 22px', fontSize: 13, color: 'var(--ink-600)', lineHeight: 1.55 }}>{children}</div>
        {footer && <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, padding: '0 22px 20px' }}>{footer}</div>}
      </div>
    </div>
  );
}
