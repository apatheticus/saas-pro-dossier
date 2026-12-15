export function GlassPanel({ children, blur = 18, tint = 0.6, radius = 'var(--radius-xl)', style }) {
  return (
    <div style={{ background: 'rgba(var(--glass-rgb),' + tint + ')', backdropFilter: 'blur(' + blur + 'px)',
      WebkitBackdropFilter: 'blur(' + blur + 'px)', borderRadius: radius,
      border: '1px solid var(--border-glass)',
      boxShadow: 'var(--shadow-md), var(--shadow-inner-glass)',
      fontFamily: 'var(--font-sans)', ...style }}>
      {children}
    </div>
  );
}
