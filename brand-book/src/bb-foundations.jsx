// SaaS Pro Dossier Brand Book — Part 1: Foundations (brand, color, type, space, elevation, layout, icons)
(function(){
const { Section, Sub, Panel, panel, Tok, Code, Grid, SpecList, Rule, Seg, Toggle, Range, fireCopy, Ic, SearchCtx, ThemeCtx, tok, matches } = window.BB;
const { ListRow, Badge, Avatar, SegmentBar, Tile } = window.BB.NS;

/* plain spec rows: a label, a value, a note (SpecList is for tokens you can copy) */
function Rows({ rows, cols }) {
  return (
    <div style={{ ...panel, padding: '4px 20px' }}>
      {rows.map((r, i) => (
        <div key={i} style={{ display: 'grid', gridTemplateColumns: cols || '150px 1fr', gap: 14, padding: '9px 0', borderBottom: '1px solid var(--ink-100)', alignItems: 'baseline' }}>
          <code style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 600, color: 'var(--brand-600)' }}>{r[0]}</code>
          <div style={{ minWidth: 0 }}>
            <code style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-700)', wordBreak: 'break-word' }}>{r[1]}</code>
            {r[2] && <div style={{ fontSize: 11.5, color: 'var(--ink-500)', marginTop: 2, lineHeight: 1.5 }}>{r[2]}</div>}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------- color math ---------- */
const hex2rgb = h => { const s = h.replace('#', ''); const n = parseInt(s.length === 3 ? s.split('').map(c => c + c).join('') : s, 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
const lum = h => { const c = hex2rgb(h).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const ratio = (a, b) => { const l1 = lum(a), l2 = lum(b); return ((Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)); };
const readable = h => (lum(h) > 0.45 ? '#171613' : '#FFFFFF');

const PALETTE = {
  Brand: [['--brand-050', '#FDF2EE'], ['--brand-100', '#FAE4DB'], ['--brand-300', '#FBAA8A'], ['--brand-400', '#FE8B5B'], ['--brand-500', '#F0641E'], ['--brand-600', '#B64300'], ['--brand-700', '#A03900'], ['--blue-100', '#E3E9F1'], ['--blue-400', '#8AA5C6'], ['--blue-500', '#678AB4']],
  Ink: [['--ink-050', '#F8F7F5'], ['--ink-100', '#F0EEEB'], ['--ink-200', '#E3DFDA'], ['--ink-300', '#C8C2B9'], ['--ink-400', '#908778'], ['--ink-500', '#635D53'], ['--ink-600', '#45413A'], ['--ink-700', '#423929'], ['--ink-800', '#2C2313'], ['--ink-900', '#171613']],
  Accent: [['--accent-coral', '#F2A08C'], ['--accent-green', '#9CC4A6'], ['--accent-orange', '#E8C547'], ['--accent-purple', '#9A8F7E'], ['--accent-teal', '#D9D2C0'], ['--accent-coral-soft', '#F8E8E3'], ['--accent-green-soft', '#E8F2EA'], ['--accent-orange-soft', '#F8F2DD'], ['--accent-purple-soft', '#EFEAE3'], ['--accent-teal-soft', '#F2EFE8']],
  Semantic: [['--success', '#3F8855'], ['--warning', '#D7B431'], ['--danger', '#D5493C'], ['--info', '#678AB4'], ['--success-soft', '#E3F4E6'], ['--warning-soft', '#FBF4DC'], ['--danger-soft', '#FBE5E1'], ['--info-soft', '#E3E9F1']],
  Navy: [['--navy-700', '#35322C'], ['--navy-800', '#26241F'], ['--navy-900', '#171613'], ['--white', '#FFFFFF']],
};
const ALL_COLORS = Object.values(PALETTE).flat();

// A swatch shows the value its token has in the theme that is showing.
const liveHex = (name, fallback) => { const v = tok(name, fallback); return /^#[0-9a-f]{6}$/i.test(v) ? v.toUpperCase() : fallback; };

function Swatch({ name, hex: lightHex }) {
  const [hov, setHov] = React.useState(false);
  React.useContext(ThemeCtx);
  const hex = liveHex(name, lightHex);
  const onWhite = ratio(hex, '#FFFFFF'), onInk = ratio(hex, '#171613');
  return (
    <div onClick={() => fireCopy(name)} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} title={'Click to copy ' + name}
      style={{ cursor: 'pointer', borderRadius: 'min(12px, var(--radius-max))', overflow: 'hidden', border: '1px solid var(--border-subtle)', background: 'var(--surface-card)', boxShadow: hov ? 'var(--shadow-md)' : 'var(--shadow-xs)', transform: hov ? 'translateY(-2px)' : 'none', transition: 'all var(--dur-fast) var(--ease-out)' }}>
      <div style={{ height: 56, background: hex, display: 'grid', placeItems: 'center', color: readable(hex), fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 600 }}>
        <span style={{ opacity: hov ? 1 : 0, transition: 'opacity var(--dur-fast)' }}>{onWhite >= 4.5 ? 'AA on white' : onInk >= 4.5 ? 'AA on ink-900' : 'decorative'}</span>
      </div>
      <div style={{ padding: '7px 9px 8px' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 600, color: 'var(--ink-700)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{name.replace('--', '')}</div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, color: 'var(--text-muted)' }}>{hex}</div>
      </div>
    </div>
  );
}

function ContrastLab() {
  const [fg, setFg] = React.useState('#45413A');
  const [bg, setBg] = React.useState('#FFFFFF');
  React.useContext(ThemeCtx);
  const colors = ALL_COLORS.map(([n, h]) => [n, liveHex(n, h)]);
  const r = ratio(fg, bg);
  const grade = (min) => r >= min;
  const chip = (ok, l) => <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 11, fontWeight: 700, padding: '3px 9px', borderRadius: 'var(--radius-pill)', background: ok ? 'var(--success-soft)' : 'var(--danger-soft)', color: ok ? 'var(--success-text)' : 'var(--danger-text)' }}>{ok ? '✓' : '✕'} {l}</span>;
  const picker = (val, set, label) => (
    <div>
      <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--ink-500)', marginBottom: 6 }}>{label}</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
        {colors.map(([n, h]) => (
          <button key={label + n} onClick={() => set(h)} title={n} style={{ width: 18, height: 18, borderRadius: 'min(5px, var(--radius-max))', background: h, cursor: 'pointer', border: val === h ? '2px solid var(--brand-600)' : '1px solid var(--border-default)', padding: 0, outline: val === h ? '2px solid var(--brand-100)' : 'none' }}></button>
        ))}
      </div>
    </div>
  );
  return (
    <Panel pad={18}>
      <Grid cols="1.1fr 1fr" gap={20}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>{picker(fg, setFg, 'Text color')}{picker(bg, setBg, 'Background')}</div>
        <div>
          <div style={{ background: bg, borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)', padding: '18px 20px', minHeight: 96 }}>
            <div style={{ color: fg, fontSize: 20, fontWeight: 800, letterSpacing: '-0.02em' }}>$24.8K</div>
            <div style={{ color: fg, fontSize: 13, lineHeight: 1.55, marginTop: 4 }}>Body copy at 13px. Numbers are the hero.</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginTop: 12 }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 20, fontWeight: 600, color: 'var(--ink-900)' }}>{r.toFixed(2)}:1</span>
            {chip(grade(4.5), 'AA body')}{chip(grade(3), 'AA large')}{chip(grade(7), 'AAA')}
          </div>
        </div>
      </Grid>
    </Panel>
  );
}

/* ---------- dark theme: read from the stylesheet, so the table cannot drift from the tokens ---------- */
function themeRows() {
  const light = {}, dark = {};
  for (const sheet of document.styleSheets) {
    let rules; try { rules = sheet.cssRules; } catch (e) { continue; }
    for (const r of rules) {
      const into = r.selectorText === ':root' ? light : r.selectorText === '[data-theme="dark"]' ? dark : null;
      if (!into || !r.style) continue;
      for (const p of r.style) if (p.startsWith('--')) into[p] = r.style.getPropertyValue(p).trim();
    }
  }
  return Object.keys(dark).filter(n => light[n] !== dark[n]).map(n => [n, light[n] || '', dark[n]]);
}
function DarkTheme() {
  const theme = React.useContext(ThemeCtx);
  const rows = React.useMemo(themeRows, []);
  const paint = v => /^#|^rgba?\(|gradient\(/.test(v);
  const cell = (v, bg) => (
    <span style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
      <span style={{ width: 18, height: 18, borderRadius: 'min(5px, var(--radius-max))', flexShrink: 0, overflow: 'hidden', border: '1px solid var(--border-default)', background: paint(v) ? bg : 'transparent' }}>{paint(v) && <span style={{ display: 'block', width: '100%', height: '100%', background: v }}></span>}</span>
      <code style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--ink-600)', wordBreak: 'break-word' }}>{v}</code>
    </span>
  );
  return (
    <React.Fragment>
      <Grid cols="1fr 1fr" gap={12} style={{ marginBottom: 12 }}>
        <Panel pad={16}>
          <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink-900)', marginBottom: 6 }}>How to switch</div>
          <div style={{ fontSize: 12.5, lineHeight: 1.6, color: 'var(--ink-600)', marginBottom: 10, textWrap: 'pretty' }}>Set <Tok>data-theme="dark"</Tok> on <Tok tone="dim">html</Tok>, or on any wrapper to make only that region dark. No component takes a theme prop: they read the tokens. This page is showing the <strong style={{ color: 'var(--ink-900)' }}>{theme}</strong> theme; the switch is at the top of the sidebar.</div>
          <Code>{'<html data-theme="dark">\n\n// follow the system setting\nconst dark = matchMedia(\'(prefers-color-scheme: dark)\').matches;\ndocument.documentElement.dataset.theme = dark ? \'dark\' : \'light\';'}</Code>
        </Panel>
        <Panel pad={16}>
          <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink-900)', marginBottom: 6 }}>What changes, what stays</div>
          <ul style={{ margin: 0, paddingLeft: 16, fontSize: 12.5, lineHeight: 1.7, color: 'var(--ink-600)' }}>
            <li>The ink scale flips. <code style={{ fontFamily: 'var(--font-mono)', fontSize: 11 }}>--ink-900</code> is still the strongest text, <code style={{ fontFamily: 'var(--font-mono)', fontSize: 11 }}>--ink-050</code> the faintest fill.</li>
            <li>Page, card, raised, sunken, control and glass surfaces go dark. Shadows go near-black and stronger.</li>
            <li>Soft fills become deep tints; status text and brand text become light tints.</li>
            <li>Fills stay: brand-500, the accents, the status fills, the gradients and every <code style={{ fontFamily: 'var(--font-mono)', fontSize: 11 }}>--text-on-*</code> color.</li>
            <li>Navy cards stay exactly as they are. On a dark page they are the brightest surface.</li>
            <li>Text on an accent or warning fill uses <code style={{ fontFamily: 'var(--font-mono)', fontSize: 11 }}>--ink-fixed</code>, which never flips.</li>
          </ul>
        </Panel>
      </Grid>
      <div style={{ ...panel, padding: '4px 20px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '190px 1fr 1fr', gap: 14, padding: '9px 0', borderBottom: '1px solid var(--ink-100)', fontSize: 10, fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)' }}><span>{rows.length} tokens change</span><span>Light</span><span>Dark</span></div>
        {rows.map(([n, l, d]) => (
          <div key={n} style={{ display: 'grid', gridTemplateColumns: '190px 1fr 1fr', gap: 14, padding: '7px 0', borderBottom: '1px solid var(--ink-100)', alignItems: 'center' }}>
            <code style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 600, color: 'var(--brand-600)', cursor: 'pointer' }} onClick={() => fireCopy(n)} title="Click to copy">{n}</code>
            {cell(l, '#FFFFFF')}{cell(d, '#171613')}
          </div>
        ))}
      </div>
    </React.Fragment>
  );
}

function RefColor() {
  const grads = [
    ['--grad-brand', '135° · #F0641E → #F0641E 55% → #F0641E', 'primary buttons, sidebar active pill, icon tiles'],
    ['--grad-header', '90° · #171613 → #171613', 'topbar, page headers'],
    ['--grad-coral', '150° · #F2A08C → #F2A08C 60% → #F2A08C', 'icon tiles, avatar fallbacks'],
    ['--grad-green', '150° · #9CC4A6 → #9CC4A6', 'icon tiles, success moments'],
    ['--grad-orange', '150° · #E8C547 → #E8C547', 'icon tiles'],
    ['--grad-purple', '150° · #9A8F7E → #9A8F7E', 'icon tiles'],
    ['--grad-navy', '165° · #171613 → #171613', 'dark data cards'],
    ['--grad-page', '180° · #F3EFE6 → #F3EFE6 40% → #F3EFE6', 'optional page background; flat fallback is --surface-page'],
  ];
  const aliases = [
    ['--text-heading', 'var(--ink-900)', 'headings, KPI numbers'], ['--text-body', 'var(--ink-600)', 'body copy'], ['--text-muted', 'var(--ink-500)', 'captions, overlines'], ['--text-on-brand', 'var(--ink-fixed)', 'text on brand fills'], ['--text-on-coral', 'var(--ink-fixed)', 'text and icons on coral fills'], ['--text-on-green', 'var(--ink-fixed)', 'text and icons on green fills'], ['--text-on-orange', 'var(--ink-fixed)', 'text and icons on orange fills'], ['--text-on-purple', 'var(--ink-fixed)', 'text and icons on purple fills'], ['--text-on-danger', '#FFFFFF', 'text on danger buttons'], ['--text-on-inverse', '#FFFFFF', 'text on --surface-inverse'], ['--ink-fixed', '#171613', 'ink-900 that stays dark in the dark theme: text on a coral, green, orange or warning fill, and on a white chip'], ['--success-text', '#2E7846', 'success text on light surfaces'], ['--warning-text', '#866D00', 'warning text on light surfaces'], ['--danger-text', '#C1362B', 'danger and error text on light surfaces'], ['--info-text', '#436792', 'info text on light surfaces'],
    ['--surface-page', '#F3EFE6', 'flat page fallback'], ['--surface-card', '#FBF9F4', 'light cards'], ['--surface-raised', '#FBF9F4', 'popovers, menus'], ['--surface-sunken', 'var(--ink-050)', 'wells, table headers'], ['--surface-control', '#FBF9F4', 'text fields, selects, checkboxes, radios and the off switch'], ['--surface-inverse', 'var(--ink-900)', 'the tooltip: the opposite of the page'], ['--surface-glass', 'rgba(255,255,255,0.65)', 'glass chrome'], ['--glass-rgb', '255,255,255', 'the glass tint as r,g,b, for rgba(var(--glass-rgb), 0.72)'], ['--surface-dark', 'var(--navy-900)', 'dark data cards'],
    ['--border-subtle', '#171613', 'card hairlines'], ['--border-default', '#171613', 'dividers, button outlines'], ['--border-control', 'var(--ink-900)', 'input, checkbox, radio and switch outlines'], ['--border-glass', 'rgba(255,255,255,0.55)', 'glass edges'],
    ['--navy-line', 'rgba(255,255,255,0.12)', 'lines on dark'], ['--navy-text', 'rgba(255,255,255,0.92)', 'primary text on dark'], ['--navy-text-dim', 'rgba(255,255,255,0.55)', 'secondary text on navy-900 and navy-800'], ['--navy-text-muted', 'rgba(255,255,255,0.7)', 'v2 · small text on nested navy surfaces'],
    ['--surface-dark-raised', 'var(--navy-800)', 'v2 · rows, lanes and the detail panel inside a dark card'], ['--surface-dark-tile', 'var(--navy-700)', 'v2 · tiles and board cards inside a raised dark panel'], ['--border-control-dark', 'rgba(255,255,255,0.45)', 'v2 · input and select outlines on navy'], ['--track-light', 'var(--ink-100)', 'v2 · SegmentBar track on light'], ['--track-dark', 'rgba(255,255,255,0.14)', 'v2 · SegmentBar track on navy'],
    ['--focus-ring', '0 0 0 2px #FFFFFF, 0 0 0 4px var(--brand-600)', 'focus state, every control'],
  ];
  return (
    <Section id="color" eyebrow="Foundations" title="Color" keywords="palette swatch hex token brand ink accent semantic navy gradient contrast wcag dark theme light mode data-theme"
      rules="signal orange brand core blending to a slate blue. Neutrals are warm and paper-tinted — never pure gray, never pure black. Accents appear only as icon-tile fills, chart series, avatar fallbacks and soft-badge tints, never as page or card backgrounds. Click any swatch to copy its token.">
      {Object.entries(PALETTE).map(([group, items]) => (
        <React.Fragment key={group}>
          <Sub note={{ Brand: 'signal orange core blending to a slate blue; gradients, when used, run 135–150°', Ink: 'the only grays allowed — paper-tinted', Accent: 'each strong accent has a -soft tint for badges and alerts', Semantic: 'status only, never decorative', Navy: 'the dark data-card world; navy-800 and navy-700 are the two raised tones inside a card' }[group]}>{group}</Sub>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(104px, 1fr))', gap: 10 }}>
            {items.map(([n, h]) => <Swatch key={n} name={n} hex={h} />)}
          </div>
        </React.Fragment>
      ))}
      <Sub note="v2 · inside a navy card, depth comes from tone: at most three levels, no shadow, no third card style">Nested navy surfaces</Sub>
      <Grid cols="1.15fr 1fr" gap={16} style={{ alignItems: 'start' }}>
        <div style={{ background: 'var(--navy-900)', borderRadius: 'var(--radius-card)', padding: 16, fontSize: 12, lineHeight: 1.5, color: 'var(--navy-text)', boxShadow: 'var(--shadow-md)' }}>
          <div style={{ padding: '2px 6px 12px' }}><strong>1 · Card</strong> · navy-900 <span style={{ color: 'var(--navy-text-dim)' }}>· --navy-text-dim is allowed here</span></div>
          <div style={{ background: 'var(--surface-dark-raised)', borderRadius: 'var(--radius-lg)', padding: 14 }}>
            <div style={{ padding: '0 4px 10px' }}><strong>2 · Row, lane, detail panel</strong> · --surface-dark-raised <span style={{ color: 'var(--navy-text-muted)' }}>· small text takes --navy-text-muted</span></div>
            <div style={{ background: 'var(--surface-dark-tile)', borderRadius: 'var(--radius-md)', padding: 12 }}><strong>3 · Tile, board card</strong> · --surface-dark-tile <span style={{ color: 'var(--navy-text-muted)' }}>· --navy-text-muted only</span></div>
          </div>
        </div>
        <div>
          <div style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--text-muted)', margin: '0 0 8px 2px' }}>Contrast on navy-900 · navy-800 · navy-700</div>
          <SpecList cols="170px 1fr" rows={[
            ['--navy-text', '15.32 · 13.27 · 11.10', '92% white. Primary text on every navy tone.'],
            ['--navy-text-muted', '9.21 · 8.26 · 7.16', '70% white. Small text on the two raised tones.'],
            ['--navy-text-dim', '6.13 · 5.65 · 5.06', '55% white. Reaches 5.06:1 on navy-700 in this palette; the rule still keeps it to navy-900 and navy-800.'],
            ['--border-control-dark', '4.51 · 4.32 · 3.91', '45% white. Control outline on navy; needs 3:1 and passes on all three.'],
          ]} />
        </div>
      </Grid>
      <Sub note="v2 · brand only: stripes mean share or progress, never a status">Stripes &amp; hatch</Sub>
      <Grid cols="1fr 1fr 1fr" gap={12}>
        <Panel pad={16}>
          <SegmentBar label="Week 1" value="$9.4K" percent={75} />
          <div style={{ marginTop: 8, display: 'flex', gap: 6, flexWrap: 'wrap' }}><Tok>--stripe-brand</Tok><Tok tone="dim">--track-light</Tok></div>
          <div style={{ fontSize: 11.5, color: 'var(--ink-500)', marginTop: 6, lineHeight: 1.5 }}>SegmentBar fill on light surfaces.</div>
        </Panel>
        <div style={{ background: 'var(--navy-900)', borderRadius: 'var(--radius-lg)', padding: 16 }}>
          <SegmentBar dark label="Week 1" value="$9.4K" percent={75} />
          <div style={{ marginTop: 8, fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 600, color: '#fff' }}>--stripe-brand-dark · --track-dark</div>
          <div style={{ fontSize: 11.5, color: 'var(--navy-text-dim)', marginTop: 6, lineHeight: 1.5 }}>SegmentBar fill on navy.</div>
        </div>
        <div style={{ background: 'var(--surface-dark-raised)', borderRadius: 'var(--radius-lg)', padding: 16 }}>
          <Tile empty label="Add item" icon={Ic.plus(14)} style={{ minHeight: 44 }} />
          <div style={{ marginTop: 10, fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 600, color: '#fff' }}>--hatch-dark · --border-control-dark</div>
          <div style={{ fontSize: 11.5, color: 'var(--navy-text-muted)', marginTop: 6, lineHeight: 1.5 }}>Hatch with a dashed outline marks an empty slot.</div>
        </div>
      </Grid>
      <Sub note="identity, not decoration: optional, at most one gradient surface per region">Gradients</Sub>
      <Grid cols="1fr 1fr" gap={10}>
        {grads.map(([name, css, use]) => (
          <div key={name} onClick={() => fireCopy(name)} title="Click to copy" style={{ ...panel, display: 'flex', alignItems: 'center', gap: 12, padding: 8, cursor: 'pointer', boxShadow: 'var(--shadow-xs)' }}>
            <div style={{ width: 88, height: 52, borderRadius: 'min(10px, var(--radius-max))', background: `var(${name})`, flexShrink: 0, border: name === '--grad-page' ? '1px solid var(--border-subtle)' : 'none' }}></div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-800)', fontWeight: 600 }}>{name}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)', margin: '2px 0' }}>{css}</div>
              <div style={{ fontSize: 11, color: 'var(--ink-500)' }}>{use}</div>
            </div>
          </div>
        ))}
      </Grid>
      <Sub note="always prefer an alias over a raw value in new work · values shown are the light theme">Semantic aliases</Sub>
      <SpecList rows={aliases} />
      <Sub note="one attribute; the components do not change">Dark theme</Sub>
      <DarkTheme />
      <Sub note="live — pick a foreground and background from the palette">Contrast checker</Sub>
      <ContrastLab />
      <Grid cols="1fr 1fr" gap={12} style={{ marginTop: 16 }}>
        <Rule good title="Accent as an icon tile">Coral, green, orange and purple belong inside a 44px icon chip, a chart series, or a soft badge tint.</Rule>
        <Rule title="Accent as a surface">Never fill a card, page or panel with an accent. The only large color fields are brand-500 (chrome) and navy (data cards).</Rule>
        <Rule good title="Stripes for share or progress">A striped brand fill says how much of something. Say what 100% means in the label or the heading above.</Rule>
        <Rule title="A red or green striped bar">Stripes are brand only. Status goes on a Badge beside the bar, never into the fill.</Rule>
      </Grid>
    </Section>
  );
}

/* ---------- typography ---------- */
function TypeLab() {
  const [size, setSize] = React.useState(40);
  const [weight, setWeight] = React.useState(800);
  const [track, setTrack] = React.useState(-2);
  const [text, setText] = React.useState('$24.8K revenue this month');
  const [mono, setMono] = React.useState(false);
  const css = `font-family: var(--font-${mono ? 'mono' : 'sans'});\nfont-size: ${size}px;\nfont-weight: ${weight};\nletter-spacing: ${(track / 100).toFixed(2)}em;\nfont-variant-numeric: tabular-nums;`;
  return (
    <Panel pad={0}>
      <div style={{ padding: '26px 22px', borderBottom: '1px solid var(--ink-100)', minHeight: 110, display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
        <div contentEditable suppressContentEditableWarning onInput={e => setText(e.currentTarget.textContent)} spellCheck="false"
          style={{ fontFamily: mono ? 'var(--font-mono)' : 'var(--font-sans)', fontSize: size, fontWeight: weight, letterSpacing: (track / 100) + 'em', color: 'var(--ink-900)', lineHeight: 1.2, outline: 'none', width: '100%', fontVariantNumeric: 'tabular-nums' }}>{text}</div>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', padding: '11px 18px', background: 'var(--ink-050)' }}>
        <Range label="size" value={size} min={11} max={72} onChange={setSize} unit="px" />
        <Seg label="weight" value={weight} options={[400, 500, 600, 700, 800].map(w => ({ value: w, label: String(w) }))} onChange={setWeight} />
        <Range label="tracking" value={track} min={-4} max={10} onChange={setTrack} unit="/100em" />
        <Toggle label="mono" value={mono} onChange={setMono} />
        <span style={{ marginLeft: 'auto', fontSize: 11, color: 'var(--text-muted)' }}>the specimen is editable</span>
      </div>
      <div style={{ padding: 14 }}><Code label="CSS">{css}</Code></div>
    </Panel>
  );
}

function RefType() {
  const scale = [
    ['KPI number', { fontSize: 40, fontWeight: 800, letterSpacing: '-0.02em', fontVariantNumeric: 'tabular-nums', color: 'var(--ink-900)' }, '$24.8K', '28–44px · 800 · −0.02em · tabular-nums', 'KPI panels, stat cards, hero metrics'],
    ['Number + unit', { fontSize: 32, fontWeight: 800, letterSpacing: '-0.02em', fontVariantNumeric: 'tabular-nums', color: 'var(--ink-900)' }, <React.Fragment><span style={{ fontSize: '0.58em', fontWeight: 500, letterSpacing: 0, color: 'var(--text-muted)', marginRight: 3 }}>$</span>24.8K<span style={{ fontSize: '0.58em', fontWeight: 500, letterSpacing: 0, color: 'var(--text-muted)', marginLeft: 7 }}>this month</span></React.Fragment>, 'v2 · unit at 58% of the number · 500 · --text-muted', 'the $ before a number, or a short word after it'],
    ['Page title', { fontSize: 26, fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--ink-900)' }, 'Revenue Analytics', '26px --text-2xl · 800 · −0.02em', 'exactly one per page'],
    ['Section title', { fontSize: 20, fontWeight: 700, letterSpacing: '-0.01em', color: 'var(--ink-900)' }, 'This Month', '20px --text-xl · 700', 'page regions'],
    ['Card title', { fontSize: 14, fontWeight: 700, color: 'var(--ink-900)' }, 'Recent Orders', '14px --text-md · 700', 'every card header'],
    ['Body', { fontSize: 14, fontWeight: 400, lineHeight: 1.55, color: 'var(--ink-600)' }, 'Your card expires this month. Update billing to avoid interruption.', '13–14px · 400–500 · 1.55', 'paragraphs, helper text'],
    ['Label', { fontSize: 12.5, fontWeight: 600, color: 'var(--ink-700)' }, 'Email address', '12–13px · 600', 'form labels, table headers, nav'],
    ['Overline', { fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)' }, 'Design system reference', '11px --text-2xs · 700 · +0.08em · caps', 'eyebrows, group labels'],
    ['Mono meta', { fontSize: 12.5, fontFamily: 'var(--font-mono)', color: 'var(--ink-500)' }, '#1234 · $299.00 · 1,248', 'JetBrains Mono · 400/600', 'IDs, amounts, counts, code'],
    ['Date in a row', { fontSize: 13, fontWeight: 600, fontVariantNumeric: 'tabular-nums', color: 'var(--ink-800)' }, '20 Nov 2026 · in 1 day', 'v2 · Plus Jakarta Sans · tabular-nums', 'dates in rows and cards, never mono'],
  ];
  const weights = [[400, 'Regular', 'body copy'], [500, 'Medium', 'dense body, table cells'], [600, 'Semibold', 'labels, nav, buttons'], [700, 'Bold', 'card + section titles'], [800, 'ExtraBold', 'KPI numbers, page titles, wordmark']];
  return (
    <Section id="type" eyebrow="Foundations" title="Typography" keywords="font typeface plus jakarta sans jetbrains mono scale weight tracking leading specimen"
      rules="Plus Jakarta Sans (400/500/600/700/800) carries everything; JetBrains Mono (400/600) carries IDs, amounts, counts and code. Dates in rows and cards stay in Plus Jakarta Sans with tabular-nums. Minimum size 11px. Negative tracking only on 700–800 headings; never letterspace lowercase body text.">
      <Grid cols="1fr 1fr" gap={16}>
        <Panel pad={0} style={{ overflow: 'hidden' }}>
          <div style={{ padding: '20px 22px 16px' }}>
            <div style={{ fontSize: 44, fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--ink-900)', lineHeight: 1 }}>Aa</div>
            <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--ink-800)', marginTop: 10 }}>Plus Jakarta Sans</div>
            <div style={{ fontSize: 12, color: 'var(--ink-500)', marginTop: 2 }}>Geometric humanist sans · 400 500 600 700 800</div>
            <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 8, letterSpacing: '0.02em' }}>ABCDEFGHIJKLMNOPQRSTUVWXYZ<br />abcdefghijklmnopqrstuvwxyz 0123456789</div>
          </div>
          <div style={{ padding: '10px 18px', background: 'var(--ink-050)' }}><Tok>--font-sans</Tok></div>
        </Panel>
        <Panel pad={0} style={{ overflow: 'hidden' }}>
          <div style={{ padding: '20px 22px 16px' }}>
            <div style={{ fontSize: 44, fontWeight: 600, fontFamily: 'var(--font-mono)', color: 'var(--ink-900)', lineHeight: 1 }}>01</div>
            <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--ink-800)', marginTop: 10 }}>JetBrains Mono</div>
            <div style={{ fontSize: 12, color: 'var(--ink-500)', marginTop: 2 }}>Fixed width · 400 600 · tabular by nature</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)', marginTop: 8 }}>#1234 $299.00 1,248<br />0O1lI · +12.5% · 99.98%</div>
          </div>
          <div style={{ padding: '10px 18px', background: 'var(--ink-050)' }}><Tok>--font-mono</Tok></div>
        </Panel>
      </Grid>
      <Sub note="every role in the system, with the spec to reproduce it">Type scale &amp; roles</Sub>
      <Panel pad={0}>
        <div style={{ padding: '4px 22px' }}>
          {scale.map(([role, sty, sample, spec, use]) => (
            <div key={role} style={{ display: 'grid', gridTemplateColumns: '108px 1fr 240px', gap: 18, alignItems: 'center', padding: '13px 0', borderBottom: '1px solid var(--ink-100)' }}>
              <span style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>{role}</span>
              <span style={{ ...sty, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{sample}</span>
              <span>
                <span style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--ink-500)' }}>{spec}</span>
                <span style={{ display: 'block', fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{use}</span>
              </span>
            </div>
          ))}
        </div>
      </Panel>
      <Sub>Size tokens</Sub>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {[['--text-2xs', 11], ['--text-xs', 12], ['--text-sm', 13], ['--text-md', 14], ['--text-lg', 16], ['--text-xl', 20], ['--text-2xl', 26], ['--text-3xl', 34], ['--text-4xl', 44]].map(([t, v]) => (
          <span key={t} onClick={() => fireCopy(t)} title="Click to copy" style={{ ...panel, cursor: 'pointer', display: 'inline-flex', alignItems: 'baseline', gap: 7, padding: '6px 12px', borderRadius: 'var(--radius-pill)', boxShadow: 'none' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 600, color: 'var(--brand-600)' }}>{t.replace('--text-', '')}</span>
            <span style={{ fontSize: Math.min(v, 22), fontWeight: 700, color: 'var(--ink-800)', lineHeight: 1 }}>{v}</span>
          </span>
        ))}
      </div>
      <Sub>Weights</Sub>
      <Panel pad={0}>
        <div style={{ padding: '4px 22px' }}>
          {weights.map(([w, n, u]) => (
            <div key={w} style={{ display: 'grid', gridTemplateColumns: '150px 120px 1fr', gap: 14, alignItems: 'baseline', padding: '10px 0', borderBottom: '1px solid var(--ink-100)' }}>
              <span style={{ fontSize: 17, fontWeight: w, color: 'var(--ink-900)', letterSpacing: w >= 700 ? '-0.02em' : 0 }}>Revenue {w}</span>
              <code style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--brand-600)', fontWeight: 600 }}>{n.toLowerCase()}</code>
              <span style={{ fontSize: 12, color: 'var(--ink-500)' }}>{u}</span>
            </div>
          ))}
        </div>
      </Panel>
      <Sub note="drag the controls; the CSS updates live">Type lab</Sub>
      <TypeLab />
    </Section>
  );
}

/* ---------- space, radius, elevation, glass ---------- */
function RadiusLab() {
  const [r, setR] = React.useState(24);
  const tokens = [['xs', 6], ['sm', 10], ['md', 14], ['lg', 18], ['xl', 24], ['2xl', 32], ['pill', 999]];
  const near = tokens.reduce((a, b) => (Math.abs(b[1] - r) < Math.abs(a[1] - r) ? b : a));
  return (
    <Panel pad={18}>
      <div style={{ display: 'flex', gap: 22, alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ width: 150, height: 104, borderRadius: r, background: 'var(--brand-500)', display: 'grid', placeItems: 'center', color: 'var(--text-on-brand)', fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 600, transition: 'border-radius var(--dur-fast) var(--ease-out)' }}>{r}px</div>
        <div style={{ flex: 1, minWidth: 240 }}>
          <Range label="radius" value={r} min={0} max={48} onChange={setR} unit="px" />
          <div style={{ fontSize: 12, color: 'var(--ink-500)', marginTop: 10 }}>Nearest token: <Tok>{'--radius-' + near[0]}</Tok> <span style={{ color: 'var(--text-muted)' }}>({near[1] === 999 ? 'pill' : near[1] + 'px'})</span></div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 10 }}>
            {tokens.map(([n, v]) => <button key={n} onClick={() => setR(v === 999 ? 48 : v)} style={{ ...panel, boxShadow: 'none', cursor: 'pointer', fontFamily: 'var(--font-mono)', fontSize: 10.5, fontWeight: 600, color: 'var(--ink-600)', padding: '4px 10px', borderRadius: 'var(--radius-pill)' }}>{n}</button>)}
          </div>
          <div style={{ fontSize: 11.5, color: 'var(--ink-500)', marginTop: 10, lineHeight: 1.9 }}>v2 names by role: <Tok>--radius-card</Tok> = xl · <Tok>--radius-row</Tok> = sm · <Tok>--radius-notch</Tok> = lg</div>
        </div>
      </div>
    </Panel>
  );
}

function GlassLab() {
  const [blur, setBlur] = React.useState(20);
  const [tint, setTint] = React.useState(62);
  return (
    <Panel pad={0} style={{ overflow: 'hidden' }}>
      <div style={{ position: 'relative', overflow: 'hidden', background: 'var(--brand-500)', padding: 26, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, alignItems: 'center' }}>
        <span style={{ position: 'absolute', left: 12, top: -34, width: 108, height: 108, borderRadius: 'var(--radius-round)', background: 'var(--accent-coral)' }}></span>
        <span style={{ position: 'absolute', left: '27%', bottom: -40, width: 104, height: 104, borderRadius: 'var(--radius-round)', background: 'var(--accent-green)' }}></span>
        <div style={{ position: 'relative', borderRadius: 'min(16px, var(--radius-max))', background: `rgba(255,255,255,${tint / 100})`, backdropFilter: `blur(${blur}px)`, WebkitBackdropFilter: `blur(${blur}px)`, border: '1px solid var(--border-glass)', boxShadow: 'var(--shadow-inner-glass), var(--shadow-md)', padding: '18px 20px' }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink-800)' }}>Frosted glass panel</div>
          <div style={{ fontSize: 12, color: 'var(--ink-800)', marginTop: 4, lineHeight: 1.55 }}>Chrome only — top bars, sidebars, docks, overlays. Never a data card.</div>
        </div>
        <Code>{`background: rgba(255,255,255,${(tint / 100).toFixed(2)});\nbackdrop-filter: blur(${blur}px);\nborder: 1px solid var(--border-glass);\nbox-shadow: var(--shadow-inner-glass), var(--shadow-md);`}</Code>
      </div>
      <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center', padding: '11px 18px', background: 'var(--ink-050)' }}>
        <Range label="blur" value={blur} min={0} max={40} onChange={setBlur} unit="px" />
        <Range label="tint" value={tint} min={20} max={90} onChange={setTint} unit="%" />
        <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>spec range: blur 16–24px · tint 55–72%</span>
      </div>
    </Panel>
  );
}

function RefSpace() {
  const spaces = [['--space-1', 4], ['--space-2', 8], ['--space-3', 12], ['--space-4', 16], ['--space-5', 20], ['--space-6', 24], ['--space-8', 32], ['--space-10', 40], ['--space-12', 48], ['--space-16', 64]];
  const shadows = [['--shadow-xs', 'hairline lift', '0 1px 2px rgba(51,37,9,.06)'], ['--shadow-sm', 'inputs, chips', '0 2px 8px rgba(51,37,9,.08)'], ['--shadow-md', 'resting card', '0 8px 24px rgba(51,37,9,.10)'], ['--shadow-lg', 'hover, overlays', '0 16px 48px rgba(51,37,9,.14)'], ['--shadow-glow-brand', 'hero CTA', '0 8px 24px rgba(240,100,30,.35)'], ['--shadow-glow-coral', 'accent glow', '0 8px 24px rgba(242,160,140,.35)'], ['--shadow-glow-green', 'accent glow', '0 8px 24px rgba(156,196,166,.35)']];
  return (
    <Section id="space" eyebrow="Foundations" title="Space, Radius &amp; Elevation" keywords="spacing grid padding gutter radius corner shadow elevation glass blur frosted"
      rules="A 4px base grid governs everything. Card padding 20–22px, card gutters 16–18px, page padding 24–28px. Radii are generous: cards and panels are 24px in v2 (18px in v1), and each level in is one step smaller. Shadows are soft, wide and ink-tinted — max one glowing element per region.">
      <Sub note="bars drawn at 4× for legibility">Spacing scale</Sub>
      <Panel>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {spaces.map(([n, v]) => (
            <div key={n} onClick={() => fireCopy(n)} title="Click to copy" style={{ display: 'grid', gridTemplateColumns: '112px 44px 1fr', gap: 10, alignItems: 'center', cursor: 'pointer' }}>
              <code style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--brand-600)', fontWeight: 600 }}>{n}</code>
              <code style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--text-muted)' }}>{v}px</code>
              <span style={{ display: 'block', height: 14, width: v * 4, maxWidth: '100%', borderRadius: 'min(4px, var(--radius-max))', background: 'var(--brand-500)', opacity: 0.85 }}></span>
            </div>
          ))}
        </div>
      </Panel>
      <Sub note="drag to find the nearest token">Radius</Sub>
      <RadiusLab />
      <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 14 }}>
        {[['xs', 6, 'tags, badges'], ['sm', 10, 'buttons, inputs, list rows'], ['md', 14, 'tiles'], ['lg', 18, 'raised panels, lanes, the notch'], ['xl', 24, 'cards, panels, modals'], ['2xl', 32, 'hero panels'], ['pill', 999, 'pills, dock']].map(([n, v, use]) => (
          <div key={n} style={{ textAlign: 'center' }}>
            <div style={{ width: 90, height: 62, borderRadius: v, background: 'var(--surface-card)', border: '1.5px solid var(--brand-300)', boxShadow: 'var(--shadow-xs)', display: 'grid', placeItems: 'center', fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--brand-600)', fontWeight: 600 }}>{v === 999 ? 'pill' : v + 'px'}</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--ink-500)', marginTop: 5 }}>{n}</div>
            <div style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>{use}</div>
          </div>
        ))}
      </div>
      <Sub note="v2 · each level in is one step smaller">Radius by level</Sub>
      <Grid cols="1.15fr 1fr" gap={16} style={{ alignItems: 'start' }}>
        <div style={{ background: 'var(--navy-900)', borderRadius: 'var(--radius-card)', padding: 14, fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--navy-text-muted)', boxShadow: 'var(--shadow-md)' }}>
          <div style={{ padding: '2px 6px 10px', color: '#fff' }}>card · 24px · --radius-card</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.1fr', gap: 12, alignItems: 'start' }}>
            <div>
              {['list row · 10px · --radius-row', 'list row · 10px', 'list row · 10px'].map((t, i) => (
                <div key={i} style={{ minHeight: 'var(--row-h)', marginTop: i ? 'var(--row-gap)' : 0, borderRadius: 'var(--radius-row)', background: 'var(--surface-dark-raised)', display: 'flex', alignItems: 'center', padding: '0 10px', boxSizing: 'border-box' }}>{t}</div>
              ))}
            </div>
            <div style={{ background: 'var(--surface-dark-raised)', borderRadius: 'var(--radius-lg)', padding: 12 }}>
              <div style={{ padding: '0 2px 8px' }}>raised panel or lane · 18px</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                <div style={{ background: 'var(--surface-dark-tile)', borderRadius: 'var(--radius-md)', padding: '14px 10px' }}>tile · 14px</div>
                <div style={{ background: 'var(--surface-dark-tile)', borderRadius: 'min(12px, var(--radius-max))', padding: '14px 10px' }}>board card · 12px</div>
              </div>
            </div>
          </div>
        </div>
        <SpecList cols="150px 1fr" rows={[
          ['--radius-card', '24px · var(--radius-xl)', 'Cards and panels. Was 18px in v1; a v1 page picks this up for free.'],
          ['--radius-row', '10px · var(--radius-sm)', 'Compact list rows.'],
          ['--radius-notch', '18px · var(--radius-lg)', 'The notched tab cutout. Raised panels and lanes are 18px too.'],
        ]} />
      </Grid>
      <Sub note="v2 · --row-h 40px + --row-gap 4px, so about 44px a row">Row density</Sub>
      <Grid cols="1.15fr 1fr" gap={16} style={{ alignItems: 'start' }}>
        <div style={{ background: 'var(--navy-900)', borderRadius: 'var(--radius-card)', padding: 16, boxShadow: 'var(--shadow-md)' }}>
          <ListRow header columns="92px 76px" title="Order"><span>Status</span><span style={{ textAlign: 'right' }}>Amount</span></ListRow>
          <ListRow columns="92px 76px" leading={<Avatar name="Maya Chen" size={28} color="coral" />} title={<span style={{ fontFamily: 'var(--font-mono)' }}>#1234</span>} subtitle="Maya Chen · 22 May 2026">
            <span><Badge status="success">Completed</Badge></span><span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, textAlign: 'right' }}>$299.00</span>
          </ListRow>
          <ListRow columns="92px 76px" title="One line, no subtitle: exactly 40px">
            <span><Badge status="warning">Pending</Badge></span><span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, textAlign: 'right' }}>$99.00</span>
          </ListRow>
          <ListRow columns="92px 76px" title="A long title wraps to a second line and the row grows to fit it; the text is never shrunk to hold 40px" subtitle="Two-line title">
            <span><Badge status="danger">Failed</Badge></span><span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, textAlign: 'right' }}>$58.00</span>
          </ListRow>
        </div>
        <Rows rows={[
          ['--row-h', '40px', 'Minimum height of a list row.'],
          ['--row-gap', '4px', 'Gap between rows, so about 44px a row.'],
          ['leading', '26–28px', 'IconTiles and avatars at the start of a row.'],
          ['controls', '30px', 'Inside rows and board cards: Select compact, IconButton size="sm". Keep 6px between targets.'],
          ['two-line title', 'grows the row', 'Never shrink the text to hold the height.'],
        ]} />
      </Grid>
      <Sub note="hover a tile to see it lift from --shadow-md to --shadow-lg. Raised navy surfaces inside a card take no shadow: the tone change is the elevation">Elevation</Sub>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: 18, padding: '6px 0' }}>
        {shadows.map(([n, use, val]) => (
          <div key={n} onClick={() => fireCopy(n)} title="Click to copy" style={{ cursor: 'pointer' }}>
            <div className="bb-lift" style={{ height: 72, borderRadius: 'min(14px, var(--radius-max))', background: n.includes('glow') ? `var(--${{ brand: 'brand-500', coral: 'accent-coral', green: 'accent-green' }[n.split('-').pop()]})` : '#fff', boxShadow: `var(${n})`, border: n.includes('glow') ? 'none' : '1px solid var(--border-subtle)' }}></div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--brand-600)', fontWeight: 600, marginTop: 9 }}>{n}</div>
            <div style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>{use}</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, color: 'var(--text-muted)', marginTop: 1 }}>{val}</div>
          </div>
        ))}
      </div>
      <Sub note="the one material effect in the system — reserved for chrome">Glass</Sub>
      <GlassLab />
    </Section>
  );
}

/* ---------- layout ---------- */
function RefLayout() {
  const [overlay, setOverlay] = React.useState(true);
  const [hot, setHot] = React.useState(null);
  const specs = {
    sidebar: ['Sidebar', '260px fixed · glass 65% + blur 20px · active route = solid brand-500 pill (gradient + glow optional) · labels 13px/600'],
    topbar: ['Topbar', '72px · solid brand-500 (--grad-header optional) · wordmark left, glass SearchInput center, IconButtons + Avatar right'],
    head: ['1 · Head', 'Page title 26px/800 with one muted line under it. Actions on the right; one primary.'],
    kpi: ['2 · Top grid: KpiPanel', 'About 1.7fr. 2–4 numbers that describe the same thing, 28–44px/800, with an optional footer of SegmentBars under a hairline.'],
    side: ['2 · Top grid: supporting panel', '1fr, 18px from the KpiPanel. A TabColumns card, or a dark Card of horizontal bars when the labels are long.'],
    filter: ['3 · Filter row', 'A 15px/700 label, then 10px-radius controls 42px high. Skip it if the page has no filters.'],
    notch: ['4 · NotchedCard', 'The page’s main list, table or board on navy; one per page region. Tabs in the notch are the filters or views that used to sit above the table. Inside: a header ListRow, 40px data ListRows, and either a DetailPanel beside them (list about 56%) or full-width rows.'],
    foot: ['5 · Foot of the card', 'A dim count line on the left (“Showing 12 of 89”), a dark Button on the right.'],
    dock: ['Dock', 'Floating glass pill, centered, 24px from bottom · solid tiles, spring hover · mobile + quick actions only'],
  };
  const zone = (k, style, children, key) => (
    <div key={key || k} onMouseEnter={() => setHot(k)} onMouseLeave={() => setHot(null)} style={{ ...style, outline: hot === k ? '2px solid var(--brand-500)' : 'none', outlineOffset: -2, cursor: 'default', transition: 'outline-color var(--dur-fast)' }}>{children}</div>
  );
  const lab = { fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--ink-500)' };
  const cell = { background: 'var(--brand-050)', border: '1px dashed var(--brand-300)', borderRadius: 'min(5px, var(--radius-max))', display: 'grid', placeItems: 'center' };
  return (
    <Section id="layout" eyebrow="Foundations" title="Layout &amp; Page Anatomy" keywords="grid columns sidebar topbar dock shell responsive breakpoint gutter"
      rules="App shell: a 260px glass sidebar, a 72px brand topbar (solid brand-500 by default), and content on a 12-column grid with 18px gutters and 24–28px page padding. Content maxes out at 1280px. The shell is unchanged in v2. Inside it, a v2 page runs head, top grid, filter row, NotchedCard, foot; not every page needs every step. Hover a region for its spec.">
      <div style={{ display: 'flex', gap: 10, marginBottom: 12 }}><Toggle label="grid overlay" value={overlay} onChange={setOverlay} /></div>
      <div style={{ borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-default)', overflow: 'hidden', display: 'flex', height: 390, background: 'var(--surface-card)', boxShadow: 'var(--shadow-sm)' }}>
        {zone('sidebar', { width: 136, flexShrink: 0, background: 'rgba(var(--glass-rgb),0.7)', borderRight: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 14, gap: 8 }, <React.Fragment>
          <span style={lab}>Sidebar</span><span style={lab}>260px · glass</span>
          <span style={{ width: '78%', height: 18, borderRadius: 'var(--radius-pill)', background: 'var(--brand-500)', marginTop: 8 }}></span>
          <span style={{ width: '78%', height: 18, borderRadius: 'var(--radius-pill)', background: 'var(--ink-050)' }}></span>
          <span style={{ width: '78%', height: 18, borderRadius: 'var(--radius-pill)', background: 'var(--ink-050)' }}></span>
          <span style={{ ...lab, marginTop: 4 }}>active = brand pill</span>
        </React.Fragment>)}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
          {zone('topbar', { height: 40, background: 'var(--fill-header)', display: 'grid', placeItems: 'center' }, <span style={{ ...lab, color: '#fff' }}>Topbar · 72px · header fill</span>)}
          <div style={{ flex: 1, padding: 12, background: 'var(--surface-page)', display: 'flex', flexDirection: 'column', gap: 8, minHeight: 0, position: 'relative' }}>
            {overlay && <div style={{ position: 'absolute', inset: '12px', display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 8, pointerEvents: 'none', opacity: 0.5 }}>{Array.from({ length: 12 }).map((_, i) => <div key={i} style={{ background: 'rgba(240,100,30,0.07)', borderLeft: '1px solid rgba(240,100,30,0.18)', borderRight: '1px solid rgba(240,100,30,0.18)' }}></div>)}</div>}
            {zone('head', { display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative', padding: '1px 2px' }, <React.Fragment><span style={lab}>1 · head: title 26px/800 + one muted line</span><span style={lab}>actions · one primary</span></React.Fragment>)}
            <div style={{ display: 'grid', gridTemplateColumns: '1.7fr 1fr', gap: 8, height: 62, position: 'relative' }}>
              {zone('kpi', { ...cell, borderRadius: 'min(10px, var(--radius-max))' }, <span style={lab}>2 · KpiPanel · 1.7fr</span>)}
              {zone('side', { ...cell, borderRadius: 'min(10px, var(--radius-max))' }, <span style={lab}>supporting panel · 1fr</span>)}
            </div>
            {zone('filter', { ...cell, height: 20, position: 'relative' }, <span style={lab}>3 · filter row · 42px controls</span>)}
            {zone('notch', { position: 'relative', flex: 1, minHeight: 0, borderRadius: 'min(10px, var(--radius-max))', background: 'var(--navy-900)', padding: '22px 8px 8px', display: 'grid', gridTemplateColumns: '56fr 44fr', gap: 8 }, <React.Fragment>
              <span style={{ ...lab, position: 'absolute', top: 0, left: '34%', padding: '2px 8px 4px', borderRadius: '0 0 min(8px, var(--radius-max)) min(8px, var(--radius-max))', background: 'var(--surface-page)' }}>notch tabs</span>
              <span style={{ ...lab, position: 'absolute', top: 5, left: 10, color: 'rgba(255,255,255,0.7)' }}>4 · NotchedCard</span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 3, minHeight: 0 }}>
                {[0, 1, 2].map(i => <div key={i} style={{ flex: 1, borderRadius: 'min(5px, var(--radius-max))', background: i === 1 ? 'var(--brand-500)' : 'var(--navy-800)', display: 'flex', alignItems: 'center', paddingLeft: 8 }}><span style={{ ...lab, color: 'rgba(255,255,255,0.75)' }}>{i === 1 ? 'ListRow · selected' : 'ListRow · 40px'}</span></div>)}
              </div>
              <div style={{ borderRadius: 'min(8px, var(--radius-max))', background: 'var(--navy-800)', display: 'grid', placeItems: 'center' }}><span style={{ ...lab, color: 'rgba(255,255,255,0.75)' }}>DetailPanel</span></div>
            </React.Fragment>)}
            {zone('foot', { display: 'flex', justifyContent: 'space-between', position: 'relative', padding: '1px 2px' }, <React.Fragment><span style={lab}>5 · foot: “Showing 12 of 89”</span><span style={lab}>dark Button</span></React.Fragment>)}
            {zone('dock', { alignSelf: 'center', borderRadius: 'var(--radius-pill)', background: 'rgba(var(--glass-rgb),0.75)', border: '1px solid var(--border-glass)', boxShadow: 'var(--shadow-md)', padding: '4px 16px', position: 'relative' }, <span style={lab}>floating glass dock</span>)}
          </div>
        </div>
      </div>
      <Panel pad={14} style={{ marginTop: 12, minHeight: 62 }}>
        {hot
          ? <div><div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--ink-900)' }}>{specs[hot][0]}</div><div style={{ fontSize: 12.5, color: 'var(--ink-600)', marginTop: 3, lineHeight: 1.6 }}>{specs[hot][1]}</div></div>
          : <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>Hover a region of the shell to read its spec.</div>}
      </Panel>
      <Sub>Grid constants</Sub>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {['sidebar 260px', 'topbar 72px', '12 columns', 'gutter 18px', 'page padding 24–28px', 'card padding 20–22px', 'content max 1280px', 'top grid 1.7fr / 1fr', 'filter controls 42px', 'list about 56% beside the detail panel', 'row 40px + 4px gap', 'board lane 240px', 'dock 24px from bottom'].map(t => (
          <span key={t} style={{ ...panel, boxShadow: 'none', borderRadius: 'var(--radius-pill)', padding: '5px 12px', fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--ink-600)' }}>{t}</span>
        ))}
      </div>
      <Sub note="the shell collapses before the grid does">Responsive behaviour</Sub>
      <Grid cols="repeat(auto-fit, minmax(220px, 1fr))" gap={12}>
        {[['≥ 1280px', 'Full shell. Top grid of KpiPanel (1.7fr) and supporting panel (1fr); the list sits beside its DetailPanel.'], ['1024–1279px', 'Sidebar stays. The supporting panel stacks under the KpiPanel; the DetailPanel stacks under the list.'], ['768–1023px', 'Sidebar collapses to 72px icon rail. Grid becomes 6 columns; cards span 3 or 6.'], ['< 768px', 'Sidebar off-canvas, Dock appears at bottom. Single column, page padding 16px; tables and board lanes scroll horizontally.']].map(([bp, d]) => (
          <Panel key={bp} pad={14}>
            <code style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 600, color: 'var(--brand-600)' }}>{bp}</code>
            <div style={{ fontSize: 12, color: 'var(--ink-600)', marginTop: 5, lineHeight: 1.55, textWrap: 'pretty' }}>{d}</div>
          </Panel>
        ))}
      </Grid>
    </Section>
  );
}

/* ---------- icons ---------- */
function RefIcons() {
  const [q, setQ] = React.useState('');
  const [size, setSize] = React.useState(20);
  const keys = Object.keys(Ic).filter(k => k.includes(q.toLowerCase()));
  return (
    <Section id="icons" eyebrow="Foundations" title="Iconography" keywords="icon svg lucide stroke line set glyph"
      rules="Lucide-style line icons: 1.75–2px stroke, round caps and joins, on a 24px grid. 16px inline, 20px in nav, 24px+ inside icon tiles. Icons inherit currentColor; inside an IconTile they take its --text-on-* color. No emoji, no filled icon fonts, no unicode glyphs. Click an icon to copy its call.">
      <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 12, flexWrap: 'wrap' }}>
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="Filter icons…" style={{ ...panel, boxShadow: 'none', border: '1px solid var(--border-control)', padding: '7px 13px', borderRadius: 'var(--radius-pill)', fontFamily: 'var(--font-sans)', fontSize: 12, color: 'var(--ink-800)', outline: 'none', width: 180 }} />
        <Seg label="size" value={size} options={[16, 20, 24, 32].map(s => ({ value: s, label: String(s) }))} onChange={setSize} />
        <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{keys.length} icons · stand-in set in <code style={{ fontFamily: 'var(--font-mono)' }}>ui_kits/icons.js</code></span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(92px, 1fr))', gap: 8 }}>
        {keys.map(k => (
          <div key={k} onClick={() => fireCopy(`Ic.${k}(${size})`)} title={`Click to copy Ic.${k}(${size})`} className="bb-lift"
            style={{ ...panel, boxShadow: 'var(--shadow-xs)', cursor: 'pointer', padding: '14px 6px 10px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, color: 'var(--ink-700)', minHeight: 86, justifyContent: 'center' }}>
            {Ic[k](size)}
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, color: 'var(--text-muted)' }}>{k}</span>
          </div>
        ))}
      </div>
      <Grid cols="1fr 1fr" gap={12} style={{ marginTop: 16 }}>
        <Rule good title="Line icons at the three sizes">16px beside text, 20px in nav rows, 24px+ inside an IconTile, where the icon takes the tile’s --text-on-* color.</Rule>
        <Rule title="Emoji or filled glyph icons">The inspiration uses bespoke 3D icons; the substitution is a line set, not emoji. Playfulness comes from IconTile color.</Rule>
      </Grid>
    </Section>
  );
}

Object.assign(window, { BBFoundations: { RefColor, RefType, RefSpace, RefLayout, RefIcons }, bbColorRatio: ratio });
})();
