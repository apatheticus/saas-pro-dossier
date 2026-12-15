export function Gauge({ value = 0, max = 100, size = 150, stroke = 13, label, unit = '%', color, style }) {
  const [m, setM] = React.useState(false);
  React.useEffect(() => { const r = requestAnimationFrame(() => setM(true)); return () => cancelAnimationFrame(r); }, []);
  const pct = Math.min(1, value / max);
  const shown = m ? pct : 0;
  const r = (size - stroke) / 2;
  const cx = size / 2, cy = size / 2;
  const startAngle = 225, sweep = 270; // gap at bottom (speedometer) — tips at ±135° from top
  // lowest points are the two tips → y = cy + r·cos45° (+ cap)
  const contentH = Math.ceil(cy + r * Math.SQRT1_2 + stroke / 2 + 1);
  const polar = (angle) => {
    const a = (angle - 90) * Math.PI / 180;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  };
  const arc = (from, to) => {
    const [x1, y1] = polar(from), [x2, y2] = polar(to);
    const large = to - from > 180 ? 1 : 0;
    return 'M ' + x1 + ' ' + y1 + ' A ' + r + ' ' + r + ' 0 ' + large + ' 1 ' + x2 + ' ' + y2;
  };
  const zone = color || (pct < 0.5 ? 'var(--danger)' : pct < 0.8 ? 'var(--warning)' : 'var(--success)');
  const total = arc(startAngle, startAngle + sweep);
  const totalLen = r * Math.PI * (sweep / 180);
  const numSize = Math.max(18, size * 0.19);
  const unitSize = Math.max(11, size * 0.1);
  const labelSize = Math.max(10, size * 0.075);
  return (
    <div style={{ position: 'relative', width: size, height: contentH, maxWidth: '100%', fontFamily: 'var(--font-sans)', ...style }}>
      <svg width={size} height={contentH} viewBox={'0 0 ' + size + ' ' + contentH} preserveAspectRatio="xMidYMid meet" style={{ display: 'block' }}>
        <path d={total} fill="none" stroke="var(--ink-100)" strokeWidth={stroke} strokeLinecap="round" />
        <path d={total} fill="none" stroke={zone} strokeWidth={stroke} strokeLinecap="round"
          strokeDasharray={totalLen}
          strokeDashoffset={totalLen * (1 - shown)}
          style={{ transition: 'stroke-dashoffset var(--dur-hero) var(--ease-out), stroke var(--dur-base) var(--ease-out)' }} />
      </svg>
      <div style={{ position: 'absolute', left: 0, right: 0, top: cy, textAlign: 'center', transform: 'translateY(-50%)' }}>
        <div style={{ fontSize: numSize, fontWeight: 800, color: 'var(--ink-900)', letterSpacing: '-0.02em', lineHeight: 1 }}>{Math.round(pct * 100)}<span style={{ fontSize: unitSize, fontWeight: 700, color: 'var(--text-muted)' }}>{unit}</span></div>
        {label && <div style={{ fontSize: labelSize, color: 'var(--text-muted)', fontWeight: 600, marginTop: 3, lineHeight: 1.2 }}>{label}</div>}
      </div>
    </div>
  );
}
