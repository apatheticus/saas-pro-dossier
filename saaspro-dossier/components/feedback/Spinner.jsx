export function Spinner({ size = 28, variant = 'ring', color = 'var(--brand-500)', style }) {
  if (variant === 'dots') {
    return (
      <span style={{ display: 'inline-flex', gap: size * 0.18, ...style }}>
        {[0, 1, 2].map(i => (
          <span key={i} style={{ width: size * 0.28, height: size * 0.28, borderRadius: '50%', background: color,
            animation: 'sp-pulse 1.2s var(--ease-in-out) ' + i * 0.16 + 's infinite' }} />
        ))}
      </span>
    );
  }
  if (variant === 'bars') {
    return (
      <span style={{ display: 'inline-flex', alignItems: 'flex-end', gap: size * 0.12, height: size, ...style }}>
        {[0, 1, 2, 3].map(i => (
          <span key={i} style={{ width: size * 0.16, height: '100%', borderRadius: 'var(--radius-pill)', background: color, transformOrigin: 'bottom',
            animation: 'sp-bar-bounce 1s var(--ease-in-out) ' + i * 0.12 + 's infinite' }} />
        ))}
        {/* Under reduced motion the bars stand still, like the sp-* loops in tokens/motion.css. */}
        <style>{'@keyframes sp-bar-bounce { 0%,100% { transform: scaleY(0.35);} 50% { transform: scaleY(1);} } @media (prefers-reduced-motion: reduce) { @keyframes sp-bar-bounce { from, to { transform: scaleY(0.65);} } }'}</style>
      </span>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" style={{ animation: 'sp-spin 0.9s linear infinite', ...style }}>
      <circle cx="22" cy="22" r="18" fill="none" stroke="var(--ink-100)" strokeWidth="5" />
      <circle cx="22" cy="22" r="18" fill="none" stroke={color} strokeWidth="5" strokeLinecap="round" strokeDasharray="113" strokeDashoffset="80" />
    </svg>
  );
}
