// SaaS Pro Dossier Brand Book — shared chrome, copy utilities, demo frames, search plumbing
(function(){
const NS = window['SaaSProDesignSystem_a02003'];
const Ic = window.SPIcons;
const SearchCtx = React.createContext('');
// 'light' or 'dark'. The page sets data-theme on html before it changes this, so tok() already reads the new values.
const ThemeCtx = React.createContext('light');
// The value a token has right now, in the theme that is showing.
const tok = (name, fallback) => { const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim(); return v || fallback; };

const matches = (q, ...bits) => !q || bits.join(' ').toLowerCase().includes(q.toLowerCase());

function fireCopy(text) {
  const done = () => window.dispatchEvent(new CustomEvent('bb-copied', { detail: text }));
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, done);
  else {
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta); done();
  }
}

function CopyToaster() {
  const [msg, setMsg] = React.useState(null);
  React.useEffect(() => {
    let t;
    const h = e => { setMsg(e.detail); clearTimeout(t); t = setTimeout(() => setMsg(null), 1700); };
    window.addEventListener('bb-copied', h);
    return () => { window.removeEventListener('bb-copied', h); clearTimeout(t); };
  }, []);
  if (!msg) return null;
  return (
    <div style={{ position: 'fixed', bottom: 22, right: 22, zIndex: 900, animation: 'sp-toast-in var(--dur-base) var(--ease-enter) both', display: 'flex', alignItems: 'center', gap: 10, background: 'rgba(var(--glass-rgb),0.78)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', border: '1px solid var(--border-glass)', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-inner-glass), var(--shadow-lg)', padding: '10px 16px 10px 12px', maxWidth: 380 }}>
      <span style={{ display: 'grid', placeItems: 'center', width: 26, height: 26, borderRadius: 'min(8px, var(--radius-max))', background: 'var(--accent-green)', color: '#fff', flexShrink: 0 }}>{Ic.check(14)}</span>
      <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--ink-800)' }}>Copied</span>
      <code style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-500)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{msg}</code>
    </div>
  );
}

/* ---- section chrome ---- */
function Section({ id, title, eyebrow, rules, keywords, children }) {
  const q = React.useContext(SearchCtx);
  if (!matches(q, title, eyebrow || '', rules || '', keywords || '', id)) return null;
  return (
    <section id={id} className="bb-section" style={{ scrollMarginTop: 86, marginBottom: 52 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 5 }}>
        {eyebrow && <span style={{ fontSize: 10.5, fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--brand-600)' }}>{eyebrow}</span>}
        {eyebrow && <span style={{ width: 4, height: 4, borderRadius: 'var(--radius-round)', background: 'var(--ink-300)' }}></span>}
        <span style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>#{id}</span>
      </div>
      <h2 style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--ink-900)', margin: '0 0 8px' }}>{title}</h2>
      {rules && <p style={{ margin: '0 0 20px', fontSize: 13.5, lineHeight: 1.65, color: 'var(--ink-500)', maxWidth: 900, textWrap: 'pretty' }}>{rules}</p>}
      {children}
    </section>
  );
}

function Sub({ children, note, right }) {
  return (
    <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, margin: '26px 0 12px' }}>
      <h3 style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--ink-800)', margin: 0, letterSpacing: '-0.01em' }}>{children}</h3>
      {note && <span style={{ fontSize: 11.5, color: 'var(--text-muted)', lineHeight: 1.4 }}>{note}</span>}
      {right && <span style={{ marginLeft: 'auto' }}>{right}</span>}
    </div>
  );
}

const panel = { background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)' };

function Panel({ children, pad, style }) {
  return <div style={{ ...panel, padding: pad === undefined ? 20 : pad, ...style }}>{children}</div>;
}

/* ---- copy affordances ---- */
function Tok({ children, tone }) {
  const [hov, setHov] = React.useState(false);
  const text = String(children);
  return (
    <code onClick={() => fireCopy(text)} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} title="Click to copy"
      style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 600, cursor: 'pointer', padding: '2px 7px', borderRadius: 'min(6px, var(--radius-max))', whiteSpace: 'nowrap',
        color: tone === 'dim' ? 'var(--ink-500)' : 'var(--brand-600)', background: hov ? 'var(--brand-100)' : 'var(--brand-050)', transition: 'background var(--dur-fast) var(--ease-out)' }}>{text}</code>
  );
}

function Code({ children, label, src }) {
  const raw = src != null ? src : children;
  const text = (typeof raw === 'string' ? raw : Array.isArray(raw) ? raw.join('') : String(raw)).trim();
  return (
    <div style={{ position: 'relative', background: 'var(--navy-900)', borderRadius: 'var(--radius-md)', padding: '14px 16px', overflow: 'auto' }}>
      {label && <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--navy-text-dim)', marginBottom: 8 }}>{label}</div>}
      <pre style={{ margin: 0, fontFamily: 'var(--font-mono)', fontSize: 11.5, lineHeight: 1.7, color: 'rgba(255,255,255,0.88)', whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>{text}</pre>
      <button onClick={() => fireCopy(text)} className="bb-codecopy"
        style={{ position: 'absolute', top: 10, right: 10, border: '1px solid rgba(255,255,255,0.18)', background: 'rgba(255,255,255,0.10)', color: 'rgba(255,255,255,0.75)', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 600, padding: '4px 9px', borderRadius: 'min(7px, var(--radius-max))', cursor: 'pointer' }}>copy</button>
    </div>
  );
}

/* ---- component entry: live demo + controls + code + props ---- */
function Entry({ name, file, summary, keywords, controls, code, props: propRows, dark, wide, children }) {
  const q = React.useContext(SearchCtx);
  const [tab, setTab] = React.useState('preview');
  const [nonce, setNonce] = React.useState(0);
  if (!matches(q, name, summary || '', keywords || '', file || '')) return null;
  const tabs = [['preview', 'Preview'], code && ['code', 'Code'], propRows && ['props', 'Props']].filter(Boolean);
  const tabBtn = (k, l) => (
    <button key={k} onClick={() => setTab(k)} style={{ border: 'none', background: tab === k ? 'var(--surface-raised)' : 'transparent', color: tab === k ? 'var(--ink-900)' : 'var(--ink-500)', boxShadow: tab === k ? 'var(--shadow-xs)' : 'none', fontFamily: 'var(--font-sans)', fontSize: 11.5, fontWeight: 600, padding: '5px 11px', borderRadius: 'min(7px, var(--radius-max))', cursor: 'pointer', transition: 'all var(--dur-fast) var(--ease-out)' }}>{l}</button>
  );
  return (
    <div className="bb-entry" style={{ ...panel, overflow: 'hidden', gridColumn: wide ? '1 / -1' : 'auto' }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap', padding: '14px 18px 12px', borderBottom: '1px solid var(--ink-100)' }}>
        <div style={{ minWidth: 200, flex: '1 1 220px' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, flexWrap: 'wrap' }}>
            <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--ink-900)', letterSpacing: '-0.01em' }}>{name}</span>
            {file && <code style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)' }}>{file}</code>}
          </div>
          {summary && <div style={{ fontSize: 12, lineHeight: 1.55, color: 'var(--ink-500)', marginTop: 3, textWrap: 'pretty' }}>{summary}</div>}
        </div>
        <div style={{ display: 'flex', gap: 4, background: 'var(--ink-050)', borderRadius: 'min(9px, var(--radius-max))', padding: 3, flexShrink: 0 }}>
          {tabs.map(([k, l]) => tabBtn(k, l))}
          <button onClick={() => setNonce(n => n + 1)} title="Replay animation" style={{ border: 'none', background: 'transparent', color: 'var(--text-muted)', padding: '5px 8px', borderRadius: 'min(7px, var(--radius-max))', cursor: 'pointer', display: 'grid', placeItems: 'center' }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5" /></svg>
          </button>
        </div>
      </div>
      {tab === 'preview' && (
        <div key={nonce} style={{ padding: 20, overflowX: 'auto', background: dark ? 'var(--navy-900)' : 'var(--surface-sunken)', minHeight: 96, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>{children}</div>
      )}
      {tab === 'code' && <div style={{ padding: 16 }}><Code>{code}</Code></div>}
      {tab === 'props' && (
        <div style={{ padding: '4px 18px 12px' }}>
          {propRows.map(([p, t, d, note]) => (
            <div key={p} style={{ display: 'grid', gridTemplateColumns: '150px 1fr', gap: 12, padding: '9px 0', borderBottom: '1px solid var(--ink-100)', alignItems: 'baseline' }}>
              <code style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 600, color: 'var(--brand-600)' }}>{p}</code>
              <div style={{ minWidth: 0 }}>
                <code style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-700)', wordBreak: 'break-word' }}>{t}</code>
                {d !== undefined && d !== '' && <code style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--accent-purple)', marginLeft: 8 }}>= {d}</code>}
                {note && <div style={{ fontSize: 11.5, color: 'var(--ink-500)', marginTop: 2, lineHeight: 1.5 }}>{note}</div>}
              </div>
            </div>
          ))}
        </div>
      )}
      {controls && tab === 'preview' && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', padding: '10px 18px', borderTop: '1px solid var(--ink-100)', background: 'var(--ink-050)' }}>
          <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Try it</span>
          {controls}
        </div>
      )}
    </div>
  );
}

/* ---- tiny inline controls for playgrounds ---- */
function Seg({ label, value, options, onChange }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
      {label && <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--ink-500)' }}>{label}</span>}
      <span style={{ display: 'inline-flex', gap: 2, background: 'var(--surface-card)', border: '1px solid var(--border-default)', borderRadius: 'min(8px, var(--radius-max))', padding: 2 }}>
        {options.map(o => {
          const v = typeof o === 'string' ? o : o.value, l = typeof o === 'string' ? o : o.label;
          const on = v === value;
          return <button key={v} onClick={() => onChange(v)} style={{ border: 'none', cursor: 'pointer', fontFamily: 'var(--font-sans)', fontSize: 11, fontWeight: 600, padding: '3px 9px', borderRadius: 'min(6px, var(--radius-max))', color: on ? 'var(--text-on-brand)' : 'var(--ink-600)', background: on ? 'var(--brand-500)' : 'transparent', transition: 'all var(--dur-fast) var(--ease-out)' }}>{l}</button>;
        })}
      </span>
    </span>
  );
}

function Toggle({ label, value, onChange }) {
  return (
    <button onClick={() => onChange(!value)} style={{ display: 'inline-flex', alignItems: 'center', gap: 7, border: '1px solid ' + (value ? 'var(--brand-300)' : 'var(--border-default)'), background: value ? 'var(--brand-050)' : 'var(--surface-card)', borderRadius: 'min(8px, var(--radius-max))', padding: '4px 10px', cursor: 'pointer', fontFamily: 'var(--font-sans)', fontSize: 11, fontWeight: 600, color: value ? 'var(--brand-600)' : 'var(--ink-600)', transition: 'all var(--dur-fast) var(--ease-out)' }}>
      <span style={{ width: 22, height: 13, borderRadius: 'var(--radius-pill)', background: value ? 'var(--brand-500)' : 'var(--ink-200)', position: 'relative', transition: 'background var(--dur-fast)' }}>
        <span style={{ position: 'absolute', top: 2, left: value ? 11 : 2, width: 9, height: 9, borderRadius: 'var(--radius-round)', background: '#fff', transition: 'left var(--dur-fast) var(--ease-spring)' }}></span>
      </span>
      {label}
    </button>
  );
}

function Range({ label, value, min, max, step, onChange, unit }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
      <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--ink-500)' }}>{label}</span>
      <input type="range" min={min} max={max} step={step || 1} value={value} onChange={e => onChange(Number(e.target.value))} style={{ width: 96, accentColor: 'var(--brand-500)' }} />
      <code style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-600)', minWidth: 34 }}>{value}{unit || ''}</code>
    </span>
  );
}

/* ---- do / don't ---- */
function Rule({ good, title, children }) {
  return (
    <div style={{ ...panel, padding: '14px 16px', borderColor: good ? 'rgba(34,176,125,0.25)' : 'rgba(213,73,60,0.22)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
        <span style={{ display: 'grid', placeItems: 'center', width: 20, height: 20, borderRadius: 'min(6px, var(--radius-max))', background: good ? 'var(--success-soft)' : 'var(--danger-soft)', color: good ? 'var(--success-text)' : 'var(--danger-text)' }}>
          {good
            ? <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
            : <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12" /></svg>}
        </span>
        <span style={{ fontSize: 11, fontWeight: 800, letterSpacing: '0.06em', textTransform: 'uppercase', color: good ? 'var(--success-text)' : 'var(--danger-text)' }}>{good ? 'Do' : "Don't"}</span>
        <span style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--ink-800)' }}>{title}</span>
      </div>
      <div style={{ fontSize: 12.5, lineHeight: 1.6, color: 'var(--ink-600)', textWrap: 'pretty' }}>{children}</div>
    </div>
  );
}

function Grid({ cols, gap, children, style }) {
  return <div style={{ display: 'grid', gridTemplateColumns: cols || '1fr 1fr', gap: gap === undefined ? 16 : gap, ...style }}>{children}</div>;
}

function SpecList({ rows, cols }) {
  return (
    <div style={{ ...panel, padding: '4px 20px' }}>
      {rows.map(r => (
        <div key={r[0]} style={{ display: 'grid', gridTemplateColumns: cols || '190px 1fr', gap: 14, padding: '9px 0', borderBottom: '1px solid var(--ink-100)', alignItems: 'baseline' }}>
          <code style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 600, color: 'var(--brand-600)', cursor: 'pointer' }} onClick={() => fireCopy(r[0])} title="Click to copy">{r[0]}</code>
          <div style={{ minWidth: 0 }}>
            <code style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-700)', wordBreak: 'break-word' }}>{r[1]}</code>
            {r[2] && <div style={{ fontSize: 11.5, color: 'var(--ink-500)', marginTop: 2, lineHeight: 1.5 }}>{r[2]}</div>}
          </div>
        </div>
      ))}
    </div>
  );
}

Object.assign(window, { BB: { NS, Ic, SearchCtx, ThemeCtx, tok, matches, fireCopy, CopyToaster, Section, Sub, Panel, panel, Tok, Code, Entry, Seg, Toggle, Range, Rule, Grid, SpecList } });
})();
