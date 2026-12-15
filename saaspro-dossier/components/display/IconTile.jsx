export function IconTile({ color = 'brand', size = 44, radius, children, style }) {
  const fills = { brand: 'var(--fill-brand)', coral: 'var(--fill-coral)', green: 'var(--fill-green)', orange: 'var(--fill-orange)', purple: 'var(--fill-purple)', navy: 'var(--fill-navy)' };
  const inks = { brand: 'var(--text-on-brand)', coral: 'var(--text-on-coral)', green: 'var(--text-on-green)', orange: 'var(--text-on-orange)', purple: 'var(--text-on-purple)', navy: '#fff' };
  const glows = { brand: 'var(--glow-brand)', coral: 'var(--glow-coral)', green: 'var(--glow-green)', orange: 'var(--glow-orange)', purple: 'var(--glow-purple)', navy: 'var(--glow-navy)' };
  return (
    <span style={{ width: size, height: size, borderRadius: radius || Math.round(size * 0.32),
      background: fills[color] || fills.brand, color: inks[color] || inks.brand,
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      boxShadow: (glows[color] || glows.brand) + ', inset 0 1px 0 rgba(255,255,255,0.35)',
      flexShrink: 0, ...style }}>
      {children}
    </span>
  );
}
