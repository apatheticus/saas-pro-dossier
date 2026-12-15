export function Stepper({ steps = [], current = 0, style }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', fontFamily: 'var(--font-sans)', ...style }}>
      {steps.map((s, i) => {
        const done = i < current, active = i === current;
        return (
          <React.Fragment key={i}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 7, minWidth: 70 }}>
              <span style={{ width: 30, height: 30, borderRadius: 'var(--radius-round)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: done || active ? 'var(--fill-brand)' : 'var(--surface-card)',
                border: done || active ? 'none' : '1.5px solid var(--ink-200)',
                color: done || active ? 'var(--text-on-brand)' : 'var(--text-muted)',
                fontSize: 12, fontWeight: 700,
                boxShadow: active ? 'var(--glow-brand)' : 'none',
                transition: 'all var(--dur-base) var(--ease-out)' }}>
                {done ? <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--text-on-brand)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg> : i + 1}
              </span>
              <span style={{ fontSize: 11, fontWeight: active ? 700 : 500, color: active ? 'var(--ink-900)' : 'var(--text-muted)', textAlign: 'center' }}>{s}</span>
            </div>
            {i < steps.length - 1 && (
              <span style={{ flex: 1, height: 2, marginTop: 14, borderRadius: 'var(--radius-pill)', minWidth: 24,
                background: i < current ? 'var(--brand-500)' : 'var(--ink-150, var(--ink-100))',
                transition: 'background var(--dur-base) var(--ease-out)' }} />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}
