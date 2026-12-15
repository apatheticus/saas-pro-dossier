export function AvatarStack({ people = [], size = 28, max, ringColor = 'var(--surface-card)', style }) {
  const fills = { brand: 'var(--fill-brand)', coral: 'var(--fill-coral)', green: 'var(--fill-green)', orange: 'var(--fill-orange)', purple: 'var(--fill-purple)', teal: 'var(--accent-teal)' };
  const inks = { brand: 'var(--text-on-brand)', coral: 'var(--text-on-coral)', green: 'var(--text-on-green)', orange: 'var(--text-on-orange)', purple: 'var(--text-on-purple)', teal: 'var(--ink-fixed)' };
  const shown = max ? people.slice(0, max) : people;
  const extra = people.length - shown.length;
  const wide = shown.some(p => (p.text || '').length > 2);
  const base = { width: size, height: size, borderRadius: 'var(--radius-round)', marginLeft: wide ? 0 : -4, flexShrink: 0, overflow: 'hidden',
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 0 2px ' + ringColor,
    fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: Math.max(11, Math.round(size * 0.36)), letterSpacing: '-0.01em' };
  return (
    <span role="img" aria-label={people.map(p => p.name).join(', ')} style={{ display: 'inline-flex', paddingLeft: wide ? 0 : 4, ...style }}>
      {shown.map((p, i) => {
        const text = p.text || (p.name || '').split(' ').map(w => w[0]).filter(Boolean).slice(0, 2).join('').toUpperCase();
        return (
          <span key={i} title={p.name} style={{ ...base, background: fills[p.color] || fills.brand, color: inks[p.color] || inks.brand }}>
            {p.src ? <img src={p.src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : text}
          </span>
        );
      })}
      {extra > 0 && <span style={{ ...base, background: 'var(--ink-100)', color: 'var(--ink-700)' }}>+{extra}</span>}
    </span>
  );
}
