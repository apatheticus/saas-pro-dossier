export function Slider({ label, min = 0, max = 100, step = 1, defaultValue = 50, value, onChange, showValue = true, unit = '', style }) {
  const [internal, setInternal] = React.useState(defaultValue);
  const v = value !== undefined ? value : internal;
  const pct = ((v - min) / (max - min)) * 100;
  return (
    <div style={{ fontFamily: 'var(--font-sans)', ...style }}>
      {(label || showValue) && (
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          {label && <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--ink-700)' }}>{label}</span>}
          {showValue && <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--brand-600)', fontFamily: 'var(--font-mono)' }}>{v}{unit}</span>}
        </div>
      )}
      <input type="range" min={min} max={max} step={step} value={v}
        onChange={e => { const n = Number(e.target.value); if (value === undefined) setInternal(n); onChange && onChange(n); }}
        style={{ WebkitAppearance: 'none', appearance: 'none', width: '100%', height: 6, borderRadius: 'var(--radius-pill)', outline: 'none', cursor: 'pointer',
          '--sp-pct': pct + '%',
          background: 'linear-gradient(90deg, var(--brand-500) var(--sp-pct), var(--ink-200) var(--sp-pct))' }}
        className="sp-slider" />
      <style>{'.sp-slider::-webkit-slider-thumb{ -webkit-appearance:none; width:18px; height:18px; border-radius:50%; background:#fff; border:5px solid var(--brand-500); box-shadow:var(--shadow-sm); transition:transform var(--dur-instant) var(--ease-spring);} .sp-slider::-webkit-slider-thumb:hover{ transform:scale(1.15);} .sp-slider::-moz-range-thumb{ width:18px; height:18px; border-radius:50%; background:#fff; border:5px solid var(--brand-500); box-shadow:var(--shadow-sm);} .sp-slider:focus-visible::-webkit-slider-thumb{ box-shadow:var(--focus-ring);} .sp-slider:focus-visible::-moz-range-thumb{ box-shadow:var(--focus-ring);}'}</style>
    </div>
  );
}
