// SaaS Pro Dossier Brand Book — Part 2: Motion (tokens, easing lab, keyframe library, choreography, states)
(function(){
const { Section, Sub, Panel, panel, Tok, Code, Grid, SpecList, Rule, Seg, Toggle, Range, fireCopy, Ic } = window.BB;

const DURS = [['--dur-instant', 200, 'press feedback, focus ring'], ['--dur-fast', 360, 'hover, tooltip, tab switch'], ['--dur-base', 560, 'entrances, toasts, modals'], ['--dur-slow', 900, 'progress bars, layout shifts'], ['--dur-hero', 1600, 'rings, gauges, count-ups']];
const EASES = [
  ['--ease-out', 'cubic-bezier(0.16, 1, 0.3, 1)', [0.16, 1, 0.3, 1], 'Hover, press and state changes. Decelerates hard, arrives soft.'],
  ['--ease-in-out', 'cubic-bezier(0.65, 0, 0.35, 1)', [0.65, 0, 0.35, 1], 'Loops and back-and-forth motion. Symmetric.'],
  ['--ease-spring', 'cubic-bezier(0.34, 1.56, 0.64, 1)', [0.34, 1.56, 0.64, 1], 'Toggles, chips and docks. Overshoots — small elements only.'], ['--ease-draw', 'cubic-bezier(0, 0, 0.58, 1)', [0, 0, 0.58, 1], 'Line and trend chart draws. Starts at once and lands softly, without the hard snap of --ease-out.'],
  ['--ease-enter', 'cubic-bezier(0, 0, 0.58, 1)', [0, 0, 0.58, 1], 'All entrances: fade-up, fade-in, scale-in and toast-in. Even enough to watch, lands softly.'], ['--ease-linear', 'linear', null, 'Spinners and countdown bars. Nothing else.'],
];

function Curve({ pts, playing }) {
  // Under reduced motion the dot does not travel: it is shown where the curve ends.
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const px = v => v * 100, py = v => 100 - v * 100;
  const d = pts ? `M0,100 C${px(pts[0])},${py(pts[1])} ${px(pts[2])},${py(pts[3])} 100,0` : 'M0,100 L100,0';
  return (
    <svg viewBox="0 -62 100 184" style={{ width: 96, height: 96, overflow: 'visible', flexShrink: 0 }}>
      <rect x="0" y="0" width="100" height="100" fill="var(--ink-050)" rx="6" />
      <line x1="0" y1="100" x2="100" y2="100" stroke="var(--ink-200)" strokeWidth="1.5" />
      <line x1="0" y1="0" x2="100" y2="0" stroke="var(--ink-200)" strokeWidth="1" strokeDasharray="3 3" />
      {pts && <g stroke="var(--brand-300)" strokeWidth="1" strokeDasharray="2 2"><line x1="0" y1="100" x2={px(pts[0])} y2={py(pts[1])} /><line x1="100" y1="0" x2={px(pts[2])} y2={py(pts[3])} /></g>}
      <path d={d} fill="none" stroke="url(#bbcurve)" strokeWidth="3" strokeLinecap="round" />
      <defs><linearGradient id="bbcurve" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#F0641E" /><stop offset="1" stopColor="#678AB4" /></linearGradient></defs>
      {pts && <g fill="var(--brand-400)"><circle cx={px(pts[0])} cy={py(pts[1])} r="3.5" /><circle cx={px(pts[2])} cy={py(pts[3])} r="3.5" /></g>}
      {playing && (still ? <circle cx="100" cy="0" r="5" fill="var(--accent-coral)" /> : <circle r="5" fill="var(--accent-coral)"><animateMotion dur="1.1s" repeatCount="1" fill="freeze" path={d} /></circle>)}
    </svg>
  );
}

function EasingLab() {
  const [n, setN] = React.useState(0);
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 10 }}>
        <button onClick={() => setN(v => v + 1)} style={{ border: 'none', background: 'var(--brand-500)', color: 'var(--text-on-brand)', fontFamily: 'var(--font-sans)', fontSize: 11.5, fontWeight: 600, padding: '7px 14px', borderRadius: 'min(9px, var(--radius-max))', cursor: 'pointer' }}>Play all curves</button>
      </div>
      <Grid cols="1fr 1fr" gap={14}>
        {EASES.map(([token, css, pts, use]) => (
          <Panel key={token} pad={16}>
            <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
              <Curve key={token + n} pts={pts} playing={n > 0} />
              <div style={{ minWidth: 0, flex: 1 }}>
                <Tok>{token}</Tok>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--ink-500)', margin: '7px 0 8px', wordBreak: 'break-word' }}>{css}</div>
                <div style={{ fontSize: 12, color: 'var(--ink-600)', lineHeight: 1.55, textWrap: 'pretty' }}>{use}</div>
                <div key={token + n} style={{ position: 'relative', height: 18, background: 'var(--ink-050)', borderRadius: 'var(--radius-pill)', marginTop: 12 }}>
                  <span style={{ position: 'absolute', top: 3, left: 3, right: 3, height: 12, animation: n > 0 ? `bb-travel 1.1s ${css} both` : 'none' }}>
                    <span style={{ position: 'absolute', left: 0, top: 0, width: 12, height: 12, borderRadius: 'var(--radius-round)', background: 'var(--brand-500)' }}></span>
                  </span>
                </div>
              </div>
            </div>
          </Panel>
        ))}
      </Grid>
    </div>
  );
}

function DurationRace() {
  const [n, setN] = React.useState(0);
  return (
    <Panel pad={18}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
        {DURS.map(([t, ms, use]) => (
          <div key={t} style={{ display: 'grid', gridTemplateColumns: '124px 54px 1fr 170px', gap: 12, alignItems: 'center' }}>
            <Tok>{t}</Tok>
            <code style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-500)' }}>{ms}ms</code>
            <div key={t + n} style={{ position: 'relative', height: 14, background: 'var(--ink-050)', borderRadius: 'var(--radius-pill)' }}>
              <span style={{ position: 'absolute', top: 2, left: 2, right: 2, height: 10, animation: n > 0 ? `bb-travel ${ms}ms var(--ease-out) both` : 'none' }}>
                <span style={{ position: 'absolute', left: 0, top: 0, width: 10, height: 10, borderRadius: 'var(--radius-round)', background: 'var(--brand-500)' }}></span>
              </span>
            </div>
            <span style={{ fontSize: 11, color: 'var(--ink-500)' }}>{use}</span>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 14 }}>
        <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Fast chrome, slow data: controls respond ≤ 360ms; data visualisations may take up to 1.6s.</span>
        <button onClick={() => setN(v => v + 1)} style={{ ...panel, boxShadow: 'none', cursor: 'pointer', fontFamily: 'var(--font-sans)', fontSize: 11.5, fontWeight: 600, color: 'var(--brand-600)', padding: '6px 13px', borderRadius: 'min(9px, var(--radius-max))' }}>Race durations</button>
      </div>
    </Panel>
  );
}

const GSAP_SNIP = "gsap.from('.card', {\n  y: 22, opacity: 0,\n  stagger: 0.08, ease: 'power3.out'\n});";
const RM_SNIP = '@media (prefers-reduced-motion: reduce) {\n  *, *::before, *::after {\n    animation-duration: .01ms !important;\n    animation-iteration-count: 1 !important;\n    transition-duration: .01ms !important;\n  }\n}';

const KEYFRAMES = [
  ['sp-fade-up', 'Entrance — the default', 'animation: sp-fade-up var(--dur-base) var(--ease-enter) both;', '560ms', 'from { opacity:0; transform: translateY(10px) }'], ['sp-fade-in', 'Backdrops and overlays', 'animation: sp-fade-in var(--dur-base) var(--ease-enter) both;', '560ms', 'from { opacity:0 }'],
  ['sp-scale-in', 'Modals, popovers', 'animation: sp-scale-in var(--dur-base) var(--ease-enter) both;', '560ms', 'from { opacity:0; transform: scale(.94) }'],
  ['sp-toast-in', 'Toast arrival', 'animation: sp-toast-in var(--dur-base) var(--ease-enter) both;', '560ms', 'from { opacity:0; transform: translateY(12px) scale(.97) }'],
  ['sp-spin', 'Spinner ring', 'animation: sp-spin .9s linear infinite;', '900ms loop', 'to { transform: rotate(360deg) }'],
  ['sp-pulse', 'Loading dots, skeletons, live status', 'animation: sp-pulse 1.2s var(--ease-in-out) infinite;', '1.2s loop', '50% { opacity:.45 }'],
  ['sp-shimmer', 'Skeletons, gradient opt-in only', 'animation: sp-shimmer 1.4s linear infinite;', '1.4s loop', 'background-position: -200% → 200%'],
  ['sp-float', 'Empty-state icons only', 'animation: sp-float 3s var(--ease-in-out) infinite;', '3s loop', '50% { transform: translateY(-6px) }'],
  ['sp-bar-grow', 'Bar chart columns', 'animation: sp-bar-grow var(--dur-slow) var(--ease-out) both;', '900ms + 50ms stagger', 'from { transform: scaleY(0) }'],
  ['sp-draw', 'Line + area charts', 'animation: sp-draw var(--dur-hero) var(--ease-draw) both;', '1600ms', 'stroke-dashoffset: len → 0'],
];

function KeyframeTile({ name, use, css, timing, from, nonce }) {
  const box = { width: 40, height: 40, borderRadius: 'min(12px, var(--radius-max))', background: 'var(--brand-500)' };
  const card = { width: 132, height: 48, borderRadius: 'min(12px, var(--radius-max))', background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-md)', display: 'flex', alignItems: 'center', gap: 9, padding: '0 12px', boxSizing: 'border-box' };
  const once = !/spin|pulse|shimmer|float/.test(name);
  const stage = React.useRef(null);
  const [lap, setLap] = React.useState(0);
  React.useEffect(() => {
    if (!once || !stage.current || !window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let timer = null;
    const io = new IntersectionObserver(([entry]) => {
      clearInterval(timer);
      if (!entry.isIntersecting) return;
      setLap(v => v + 1);
      timer = setInterval(() => setLap(v => v + 1), 2800);
    }, { threshold: 0.5 });
    io.observe(stage.current);
    return () => { io.disconnect(); clearInterval(timer); };
  }, []);
  const demo = () => {
    if (name === 'sp-shimmer') return <div style={{ width: 120, height: 14, borderRadius: 'min(7px, var(--radius-max))', background: 'linear-gradient(90deg, var(--ink-100) 25%, var(--ink-050) 50%, var(--ink-100) 75%)', backgroundSize: '200% 100%', animation: 'sp-shimmer 1.4s linear infinite' }}></div>;
    if (name === 'sp-spin') return <div style={{ width: 34, height: 34, borderRadius: 'var(--radius-round)', border: '3px solid var(--ink-100)', borderTopColor: 'var(--brand-500)', animation: 'sp-spin .9s linear infinite' }}></div>;
    if (name === 'sp-pulse') return <div style={{ display: 'flex', gap: 6 }}>{[0, 1, 2].map(i => <span key={i} style={{ width: 9, height: 9, borderRadius: 'var(--radius-round)', background: 'var(--brand-500)', animation: `sp-pulse 1.2s var(--ease-in-out) ${i * 0.16}s infinite` }}></span>)}</div>;
    if (name === 'sp-bar-grow') return <div style={{ display: 'flex', gap: 5, alignItems: 'flex-end', height: 46 }}>{[18, 30, 24, 42, 36].map((h, i) => <span key={i} style={{ width: 11, height: h, borderRadius: 'min(4px, var(--radius-max))', background: 'var(--brand-500)', transformOrigin: 'bottom', animation: `sp-bar-grow var(--dur-slow) var(--ease-out) ${i * 0.05}s both` }}></span>)}</div>;
    if (name === 'sp-draw') return (
      <svg width="118" height="46" viewBox="0 0 118 46"><path d="M2 40 L24 26 L46 32 L68 12 L90 20 L116 4" fill="none" stroke="var(--brand-500)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="133" style={{ animation: 'bb-draw var(--dur-hero) var(--ease-draw) both' }} /></svg>
    );
    if (name === 'sp-float') return <div style={{ ...box, animation: 'sp-float 3s var(--ease-in-out) infinite', display: 'grid', placeItems: 'center', color: '#fff' }}>{Ic.box(20)}</div>;
    return (
      <div style={{ ...card, animation: `${name} var(--dur-base) var(--ease-enter) both` }}>
        <span style={{ width: 22, height: 22, borderRadius: 'min(7px, var(--radius-max))', background: 'var(--brand-500)', flexShrink: 0 }}></span>
        <span style={{ flex: 1, display: 'grid', gap: 5 }}>
          <span style={{ height: 6, borderRadius: 'min(3px, var(--radius-max))', background: 'var(--ink-200)' }}></span>
          <span style={{ height: 6, width: '62%', borderRadius: 'min(3px, var(--radius-max))', background: 'var(--ink-100)' }}></span>
        </span>
      </div>
    );
  };
  return (
    <Panel pad={0} style={{ overflow: 'hidden' }}>
      <div ref={stage} style={{ height: 92, display: 'grid', placeItems: 'center', background: 'var(--surface-sunken)' }}><React.Fragment key={nonce + ':' + lap}>{demo()}</React.Fragment></div>
      <div style={{ padding: '11px 14px 13px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
          <code onClick={() => fireCopy(css)} title="Click to copy the CSS" style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 600, color: 'var(--brand-600)', cursor: 'pointer' }}>{name}</code>
          <code style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, color: 'var(--text-muted)' }}>{timing}</code>
        </div>
        <div style={{ fontSize: 11.5, color: 'var(--ink-500)', marginTop: 3 }}>{use}</div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, color: 'var(--text-muted)', marginTop: 5, wordBreak: 'break-word' }}>{from}</div>
      </div>
    </Panel>
  );
}

function Choreography() {
  const [n, setN] = React.useState(0);
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (!window.gsap || !ref.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(ref.current.querySelectorAll('.bb-chor'), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out', stagger: 0.06 });
  }, [n]);
  const tile = (label, style) => <div className="bb-chor" style={{ borderRadius: 'min(12px, var(--radius-max))', padding: '12px 14px', fontSize: 11.5, fontWeight: 600, ...style }}>{label}</div>;
  return (
    <Panel pad={0} style={{ overflow: 'hidden' }}>
      <div ref={ref} style={{ padding: 18, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, background: 'var(--surface-sunken)' }}>
        {tile('Chrome · 0ms', { background: 'var(--brand-500)', color: 'var(--text-on-brand)', gridColumn: 'span 4' })}
        {tile('KPI · 60ms', { background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', color: 'var(--ink-700)' })}
        {tile('KPI · 120ms', { background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', color: 'var(--ink-700)' })}
        {tile('KPI · 180ms', { background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', color: 'var(--ink-700)' })}
        {tile('KPI · 240ms', { background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', color: 'var(--ink-700)' })}
        {tile('Chart draws · 300ms → 1.9s  ·  the one hero animation', { background: 'var(--navy-900)', color: 'rgba(255,255,255,0.85)', gridColumn: 'span 3' })}
        {tile('Table · 360ms', { background: 'var(--navy-900)', color: 'rgba(255,255,255,0.85)' })}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '11px 18px', background: 'var(--ink-050)' }}>
        <span style={{ fontSize: 11, color: 'var(--ink-500)' }}>Load order: chrome instantly → cards stagger top-left to bottom-right at 40–60ms → the single hero animation. Total settle &lt; 2.4s.</span>
        <button onClick={() => setN(v => v + 1)} style={{ ...panel, boxShadow: 'none', cursor: 'pointer', fontFamily: 'var(--font-sans)', fontSize: 11.5, fontWeight: 600, color: 'var(--brand-600)', padding: '6px 13px', borderRadius: 'min(9px, var(--radius-max))' }}>Replay load</button>
      </div>
    </Panel>
  );
}

function StateLab() {
  const items = [
    ['Rest', {}, 'the resting card: --shadow-md, no transform'],
    ['Hover', { transform: 'translateY(-2px)', boxShadow: 'var(--shadow-lg)' }, 'translateY(−2px) + shadow deepen @ --dur-fast'],
    ['Press', { transform: 'scale(0.97)' }, 'scale(0.97) @ --dur-instant'],
    ['Focus', { boxShadow: 'var(--focus-ring), var(--shadow-md)' }, '2px gap + 2px brand-600 ring, never removed'],
    ['Disabled', { opacity: 0.5, boxShadow: 'none' }, '50% opacity, shadow removed, no pointer events'],
  ];
  return (
    <Grid cols="repeat(auto-fit, minmax(160px, 1fr))" gap={12}>
      {items.map(([label, sty, note]) => (
        <div key={label}>
          <div style={{ height: 68, borderRadius: 'min(14px, var(--radius-max))', background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-md)', display: 'grid', placeItems: 'center', fontSize: 12, fontWeight: 700, color: 'var(--ink-800)', transition: 'all var(--dur-fast) var(--ease-out)', ...sty }}>{label}</div>
          <div style={{ fontSize: 11, color: 'var(--ink-500)', marginTop: 7, lineHeight: 1.5 }}>{note}</div>
        </div>
      ))}
    </Grid>
  );
}

function RefMotion() {
  const [kn, setKn] = React.useState(0);
  return (
    <Section id="motion" eyebrow="Foundations" title="Motion" keywords="animation transition easing duration keyframe stagger choreography spring reduced motion gsap"
      rules="Motion explains hierarchy first and delights second. Fast chrome, slow data. Exactly one hero animation per view — a count-up or a chart draw, never both. Springs are budgeted to small elements: toggles, chips and docks.">
      <Sub note="press Race durations to feel the difference">Duration tokens</Sub>
      <DurationRace />
      <Sub note="control points shown; press play to send a dot along the curve">Easing</Sub>
      <EasingLab />
      <Sub note="all ten live in tokens/motion.css. One-shot keyframes replay every 2.8s while on screen. Click a name to copy its declaration" right={<button onClick={() => setKn(v => v + 1)} style={{ ...panel, boxShadow: 'none', cursor: 'pointer', fontFamily: 'var(--font-sans)', fontSize: 11.5, fontWeight: 600, color: 'var(--brand-600)', padding: '6px 13px', borderRadius: 'min(9px, var(--radius-max))' }}>Replay all</button>}>Keyframe library</Sub>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(216px, 1fr))', gap: 14 }}>
        {KEYFRAMES.map(([n, u, c, t, f]) => <KeyframeTile key={n} name={n} use={u} css={c} timing={t} from={f} nonce={kn} />)}
      </div>
      <Sub note="every interactive surface uses the same five">Interaction states</Sub>
      <StateLab />
      <Sub note="the screen-load sequence, replayable">Choreography</Sub>
      <Choreography />
      <Sub>Libraries &amp; reduced motion</Sub>
      <Grid cols="1fr 1fr" gap={14}>
        <Panel pad={16}>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--ink-900)', marginBottom: 8 }}>What to reach for</div>
          <div style={{ fontSize: 12.5, color: 'var(--ink-600)', lineHeight: 1.65, textWrap: 'pretty' }}>CSS keyframes cover 90% of cases — prefer them. GSAP for orchestrated sequences (stagger timelines, scroll reveals). three.js / WebGL only for hero and marketing moments: brand-coloured geometry, ambient rotation ≤ 0.02 rad/frame, always behind content, never on a data screen.</div>
          <div style={{ marginTop: 12 }}><Code src={GSAP_SNIP}></Code></div>
        </Panel>
        <Panel pad={16}>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--ink-900)', marginBottom: 8 }}>prefers-reduced-motion: reduce</div>
          <div style={{ fontSize: 12.5, color: 'var(--ink-600)', lineHeight: 1.65, textWrap: 'pretty' }}>Loops (float, shimmer, WebGL rotation) stop. Entrances become opacity-only. Counters, charts, gauges and rings render their final state immediately. Never rely on motion to convey status. tokens/motion.css does this for the sp-* keyframes and for every transition; the snippet below is for keyframes of your own.</div>
          <div style={{ marginTop: 12 }}><Code src={RM_SNIP}></Code></div>
        </Panel>
      </Grid>
      <Grid cols="1fr 1fr" gap={12} style={{ marginTop: 16 }}>
        <Rule good title="One hero per view">A single count-up or chart draw. Everything else enters quietly on fade-up with a 40–60ms stagger.</Rule>
        <Rule title="Springs on big surfaces">Overshoot on a full card or panel reads as a glitch. Spring belongs on toggles, chips and docks.</Rule>
      </Grid>
    </Section>
  );
}

Object.assign(window, { BBMotion: { RefMotion } });
})();
