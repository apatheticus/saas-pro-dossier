export function Avatar({ name = '', src, size = 40, color = 'brand', ring, status, style }) {
  const fills = { brand: 'var(--fill-brand)', coral: 'var(--fill-coral)', green: 'var(--fill-green)', orange: 'var(--fill-orange)', purple: 'var(--fill-purple)' };
  const inks = { brand: 'var(--text-on-brand)', coral: 'var(--text-on-coral)', green: 'var(--text-on-green)', orange: 'var(--text-on-orange)', purple: 'var(--text-on-purple)' };
  const initials = name.split(' ').map(w => w[0]).filter(Boolean).slice(0, 2).join('').toUpperCase();
  const statusColors = { online: 'var(--success)', away: 'var(--warning-text)', busy: 'var(--danger)', offline: 'var(--ink-500)' };
  return (
    <span style={{ position: 'relative', display: 'inline-flex', flexShrink: 0, ...style }}>
      <span style={{ width: size, height: size, borderRadius: 'var(--radius-round)', overflow: 'hidden',
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        background: fills[color] || fills.brand, color: inks[color] || inks.brand,
        fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: Math.round(size * 0.38),
        boxShadow: ring ? '0 0 0 2.5px var(--surface-card), 0 0 0 4.5px var(--brand-300)' : 'var(--shadow-sm)' }}>
        {src ? <img src={src} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : initials}
      </span>
      {status && <span style={{ position: 'absolute', right: -1, bottom: -1, width: Math.max(9, size * 0.26), height: Math.max(9, size * 0.26),
        borderRadius: 'var(--radius-round)', background: statusColors[status], border: '2px solid var(--surface-card)' }} />}
    </span>
  );
}
