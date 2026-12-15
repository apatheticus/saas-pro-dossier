// SaaS Pro Dossier Reference Sheet — foundation sections (tokens, layout, motion, icons, voice, a11y)
const I = window.SPIcons;

function Section({ id, title, rules, children }) {
  return (
    <section id={id} className="ref-section" style={{ marginBottom: 40 }}>
      <h2 style={{ fontSize: 13, fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)', margin: '0 0 6px' }}>{title}</h2>
      {rules && <p style={{ margin: '0 0 14px', fontSize: 12.5, lineHeight: 1.6, color: 'var(--ink-500)', maxWidth: 860 }}>{rules}</p>}
      {!rules && <div style={{ height: 8 }}></div>}
      {children}
    </section>
  );
}

function SubHead({ children, note }) {
  return (
    <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, margin: '18px 0 10px' }}>
      <h3 style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--ink-800)', margin: 0 }}>{children}</h3>
      {note && <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{note}</span>}
    </div>
  );
}

// The page's theme; re-renders when the switch changes it (theme.js fires 'sp-theme').
function useTheme() {
  const read = () => (window.SPTheme ? window.SPTheme.get() : 'light');
  const [t, set] = React.useState(read);
  React.useEffect(() => {
    const f = () => set(read());
    window.addEventListener('sp-theme', f);
    return () => window.removeEventListener('sp-theme', f);
  }, []);
  return t;
}

// A token's value in the theme on screen, or the fallback when it is not a plain hex.
function liveHex(name, fallback) {
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return /^#[0-9a-f]{6}$/i.test(v) ? v.toUpperCase() : fallback;
}

function Swatch({ name, hex, border }) {
  useTheme();
  return (
    <div style={{ minWidth: 0 }}>
      <div style={{ height: 44, borderRadius: 'min(10px, var(--radius-max))', background: `var(${name})`, border: border ? '1px solid var(--border-subtle)' : 'none' }}></div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--ink-600)', marginTop: 5, whiteSpace: 'nowrap', overflow: 'hidden' }}>{name}</div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)' }}>{liveHex(name, hex)}</div>
    </div>
  );
}

function RefDark() {
  const theme = useTheme();
  const box = { background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', padding: '14px 20px', boxShadow: 'var(--shadow-sm)' };
  return (
    <div style={box}>
      <p style={{ margin: '0 0 8px', fontSize: 12.5, lineHeight: 1.6, color: 'var(--ink-600)' }}>Set <code style={{ fontFamily: 'var(--font-mono)', fontSize: 11 }}>data-theme="dark"</code> on <code style={{ fontFamily: 'var(--font-mono)', fontSize: 11 }}>html</code>, or on any wrapper to make only that region dark. No component takes a theme prop: they read the tokens. This page is showing the <strong style={{ color: 'var(--ink-900)' }}>{theme}</strong> theme; the switch is at the top right. The swatches above show the values of the theme on screen; the alias table lists the light values.</p>
      <ul style={{ margin: 0, paddingLeft: 16, fontSize: 12.5, lineHeight: 1.7, color: 'var(--ink-600)' }}>
        <li>The ink scale flips. <code style={{ fontFamily: 'var(--font-mono)', fontSize: 11 }}>--ink-900</code> is still the strongest text, <code style={{ fontFamily: 'var(--font-mono)', fontSize: 11 }}>--ink-050</code> the faintest fill.</li>
        <li>Page, card, raised, sunken, control and glass surfaces go dark. Shadows go near-black and stronger.</li>
        <li>Soft fills become deep tints; status text and brand text become light tints.</li>
        <li>Fills stay: brand-500, the accents, the status fills, the gradients and every <code style={{ fontFamily: 'var(--font-mono)', fontSize: 11 }}>--text-on-*</code> color.</li>
        <li>Navy cards stay exactly as they are. On a dark page they are the brightest surface.</li>
        <li>Text on an accent or warning fill uses <code style={{ fontFamily: 'var(--font-mono)', fontSize: 11 }}>--ink-fixed</code>, which never flips.</li>
      </ul>
    </div>
  );
}

function SwatchGrid({ items, min }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(auto-fill, minmax(${min || 92}px, 1fr))`, gap: 10 }}>
      {items.map(s => <Swatch key={s.name} {...s} />)}
    </div>
  );
}

/* ---------------- Brand & Voice ---------------- */
function RefBrand() {
  const li = { margin: '0 0 7px', fontSize: 13, lineHeight: 1.55, color: 'var(--ink-600)' };
  return (
    <Section id="brand" title="Brand & Voice"
      rules="No logo asset exists. The wordmark is typeset — never draw a mark. Product: business analytics SaaS (dashboards, revenue, customers, orders).">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1.4fr', gap: 18 }}>
        <div style={{ borderRadius: 'var(--radius-lg)', background: 'var(--brand-500)', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 110 }}>
          <span style={{ fontSize: 30, fontWeight: 800, letterSpacing: '-0.02em', color: '#fff' }}>SaaS<span style={{ opacity: 0.75 }}>Pro</span></span>
        </div>
        <div style={{ borderRadius: 'var(--radius-lg)', background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 110, boxShadow: 'var(--shadow-sm)' }}>
          <span style={{ fontSize: 30, fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--ink-900)' }}>SaaS<span style={{ color: 'var(--brand-500)' }}>Pro</span></span>
        </div>
        <div style={{ borderRadius: 'var(--radius-lg)', background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', padding: '16px 20px', boxShadow: 'var(--shadow-sm)' }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 8 }}>Wordmark rules</div>
          <ul style={{ margin: 0, paddingLeft: 16 }}>
            <li style={li}>Plus Jakarta Sans ExtraBold, −0.02em tracking</li>
            <li style={li}>White on brand-500; ink-900 on light</li>
            <li style={li}>"Pro" gets 75% opacity (on the brand fill) or brand-500 (on light)</li>
          </ul>
        </div>
      </div>
      <SubHead>Voice & content</SubHead>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
        <div style={{ borderRadius: 'var(--radius-lg)', background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', padding: '16px 20px', boxShadow: 'var(--shadow-sm)' }}>
          <ul style={{ margin: 0, paddingLeft: 16 }}>
            <li style={li}><strong style={{ color: 'var(--ink-800)' }}>Tone:</strong> confident, compact, product-first. No fluff, no exclamation marks, no emoji.</li>
            <li style={li}><strong style={{ color: 'var(--ink-800)' }}>Casing:</strong> Title Case for nav and card titles ("Total Revenue"); Sentence case for body and helper text.</li>
            <li style={li}><strong style={{ color: 'var(--ink-800)' }}>Voice:</strong> system speaks in third person; addresses the user as "you" in empty states and confirmations.</li>
          </ul>
        </div>
        <div style={{ borderRadius: 'var(--radius-lg)', background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', padding: '16px 20px', boxShadow: 'var(--shadow-sm)' }}>
          <ul style={{ margin: 0, paddingLeft: 16 }}>
            <li style={li}><strong style={{ color: 'var(--ink-800)' }}>Numbers are the hero:</strong> large, bold, abbreviated — "$24.8K", "1,248".</li>
            <li style={li}><strong style={{ color: 'var(--ink-800)' }}>Deltas:</strong> always direction + comparison — "+12.5% vs last month".</li>
            <li style={li}><strong style={{ color: 'var(--ink-800)' }}>Statuses:</strong> single words in pills — "Completed", "Pending", "Failed".</li>
          </ul>
        </div>
      </div>
    </Section>
  );
}

/* ---------------- Color ---------------- */
function RefColor() {
  const brand = [['--brand-050','#FDF2EE',1],['--brand-100','#FAE4DB',1],['--brand-300','#FBAA8A'],['--brand-400','#FE8B5B'],['--brand-500','#F0641E'],['--brand-600','#B64300'],['--brand-700','#A03900'],['--blue-100','#E3E9F1',1],['--blue-400','#8AA5C6'],['--blue-500','#678AB4']];
  const ink = [['--ink-050','#F8F7F5',1],['--ink-100','#F0EEEB',1],['--ink-200','#E3DFDA',1],['--ink-300','#C8C2B9'],['--ink-400','#908778'],['--ink-500','#635D53'],['--ink-600','#45413A'],['--ink-700','#423929'],['--ink-800','#2C2313'],['--ink-900','#171613']];
  const accents = [['--accent-coral','#F2A08C'],['--accent-green','#9CC4A6'],['--accent-orange','#E8C547'],['--accent-purple','#9A8F7E'],['--accent-teal','#D9D2C0'],['--accent-coral-soft','#F8E8E3',1],['--accent-green-soft','#E8F2EA',1],['--accent-orange-soft','#F8F2DD',1],['--accent-purple-soft','#EFEAE3',1],['--accent-teal-soft','#F2EFE8',1]];
  const semantic = [['--success','#3F8855'],['--warning','#D7B431'],['--danger','#D5493C'],['--info','#678AB4'],['--success-soft','#E3F4E6',1],['--warning-soft','#FBF4DC',1],['--danger-soft','#FBE5E1',1],['--info-soft','#E3E9F1',1]];
  const navy = [['--navy-700','#35322C'],['--navy-800','#26241F'],['--navy-900','#171613']];
  const grads = [
    ['--grad-brand','135° · #F0641E → #F0641E 55% → #F0641E','primary buttons, sidebar active pill, icon tiles'],
    ['--grad-header','90° · #171613 → #171613','topbar, page headers'],
    ['--grad-coral','150° · #F2A08C → #F2A08C 60% → #F2A08C','icon tiles, avatar fallbacks'],
    ['--grad-green','150° · #9CC4A6 → #9CC4A6','icon tiles, success moments'],
    ['--grad-orange','150° · #E8C547 → #E8C547','icon tiles'],
    ['--grad-purple','150° · #9A8F7E → #9A8F7E','icon tiles'],
    ['--grad-navy','165° · #171613 → #171613','dark data cards'],
    ['--grad-page','180° · #F3EFE6 → #F3EFE6 40% → #F3EFE6','optional page background; flat fallback is --surface-page'],
  ];
  const aliases = [
    ['--text-heading','ink-900','headings, KPI numbers'],['--text-body','ink-600','body copy'],['--text-muted', 'ink-500','captions, overlines'],['--text-on-brand','var(--ink-fixed)','text on brand fills'], ['--text-on-coral', 'ink-fixed', 'text and icons on coral fills'], ['--text-on-green', 'ink-fixed', 'text and icons on green fills'], ['--text-on-orange', 'ink-fixed', 'text and icons on orange fills'], ['--text-on-purple', 'ink-fixed', 'text and icons on purple fills'], ['--text-on-danger', '#FFFFFF', 'text on danger buttons'], ['--text-on-inverse', '#FFFFFF', 'text on the tooltip'], ['--ink-fixed', '#171613', 'ink-900 that does not flip in the dark theme'], ['--success-text', '#2E7846', 'success text on light surfaces'], ['--warning-text', '#866D00', 'warning text on light surfaces'], ['--danger-text', '#C1362B', 'danger and error text on light surfaces'], ['--info-text', '#436792', 'info text on light surfaces'],
    ['--surface-page','#F3EFE6','flat page fallback'],['--surface-card','#FBF9F4','light cards'],['--surface-sunken','ink-050','wells, table headers'],['--surface-control','#FBF9F4','text fields, selects, checkboxes'],['--surface-inverse','ink-900','the tooltip'],['--surface-glass','rgba(255,255,255,.65)','glass chrome'],['--glass-rgb','255,255,255','glass tint as r,g,b'],['--surface-dark','navy-900','dark data cards'],
    ['--border-subtle','rgba(51,37,9,.08)','card hairlines'],['--border-default', 'rgba(51,37,9,.13)', 'dividers, button outlines'], ['--border-control', 'ink-400', 'input, checkbox, radio and switch outlines'],['--navy-line','rgba(255,255,255,.12)','lines on dark'],['--navy-text','rgba(255,255,255,.92)','primary text on dark'],['--navy-text-dim','rgba(255,255,255,.55)','secondary text on navy-900 and navy-800'],['--navy-text-muted','rgba(255,255,255,.7)','v2 · small text on nested navy surfaces'],
    ['--surface-dark-raised','navy-800','v2 · rows, lanes and the detail panel inside a dark card'],['--surface-dark-tile','navy-700','v2 · tiles and board cards inside a raised dark panel'],['--border-control-dark','rgba(255,255,255,.45)','v2 · input and select outlines on navy'],['--track-light','ink-100','v2 · SegmentBar track on light'],['--track-dark','rgba(255,255,255,.14)','v2 · SegmentBar track on navy'],
    ['--focus-ring','0 0 0 2px #FFFFFF, 0 0 0 4px var(--brand-600)','focus state, all controls'],
  ];
  const navyContrast = [
    ['--navy-text', '15.32 · 13.27 · 11.10', '92% white. Primary text on every navy tone.'],
    ['--navy-text-muted', '9.21 · 8.26 · 7.16', '70% white. Small text on the two raised tones.'],
    ['--navy-text-dim', '6.13 · 5.65 · 5.06', '55% white. Reaches 5.06:1 on navy-700 in this palette; the rule still keeps it to navy-900 and navy-800.'],
    ['--border-control-dark', '4.51 · 4.32 · 3.91', '45% white. Control outline on navy; needs 3:1 and passes on all three.'],
  ];
  const stripes = [
    ['--stripe-brand', 'SegmentBar fill on light, over --track-light', false],
    ['--stripe-brand-dark', 'SegmentBar fill on navy, over --track-dark', true],
    ['--hatch-dark', 'Empty slot on navy, with a dashed --border-control-dark outline', true],
  ];
  const toItems = a => a.map(([name, hex, border]) => ({ name, hex, border }));
  return (
    <Section id="color" title="Color"
      rules="Neutrals do the reading work — never pure gray or pure black. Accents appear ONLY as icon-tile fills, chart series, avatar fallbacks, and soft-badge tints — never as page or card backgrounds. Body text ≥ 4.5:1 contrast; on colored fills use the matching --text-on-* color (white on navy; ink-fixed on brand, green, orange, coral and purple), weight ≥ 600, ≥ 12px.">
      <SubHead note="signal orange core blending to a slate blue; gradients, when used, run 135–150°">Brand</SubHead>
      <SwatchGrid items={toItems(brand)} />
      <SubHead note="warm, paper-tinted — the only grays allowed">Ink neutrals</SubHead>
      <SwatchGrid items={toItems(ink)} />
      <SubHead note="each has a -soft tint for badge/alert backgrounds">Accents</SubHead>
      <SwatchGrid items={toItems(accents)} />
      <SubHead note="status only — never decorative">Semantic</SubHead>
      <SwatchGrid items={toItems(semantic)} min={110} />
      <SubHead note="dark data-card world; text is white-alpha, lines 12% white. navy-800 and navy-700 are the two raised tones inside a card">Navy (dark surfaces)</SubHead>
      <SwatchGrid items={toItems(navy)} min={110} />
      <SubHead note="v2 · inside a navy card, depth comes from tone: at most three levels, no shadow, no third card style">Nested navy surfaces</SubHead>
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 18, alignItems: 'start' }}>
        <div style={{ background: 'var(--navy-900)', borderRadius: 'var(--radius-card)', padding: 16, fontSize: 12, lineHeight: 1.5, color: 'var(--navy-text)' }}>
          <div style={{ padding: '2px 6px 12px' }}><strong>Card</strong> · navy-900 <span style={{ color: 'var(--navy-text-dim)' }}>· --navy-text-dim is allowed here</span></div>
          <div style={{ background: 'var(--surface-dark-raised)', borderRadius: 'var(--radius-lg)', padding: 14 }}>
            <div style={{ padding: '0 4px 10px' }}><strong>Row, lane, detail panel</strong> · --surface-dark-raised <span style={{ color: 'var(--navy-text-muted)' }}>· small text takes --navy-text-muted</span></div>
            <div style={{ background: 'var(--surface-dark-tile)', borderRadius: 'var(--radius-md)', padding: 12 }}><strong>Tile, board card</strong> · --surface-dark-tile <span style={{ color: 'var(--navy-text-muted)' }}>· --navy-text-muted only</span></div>
          </div>
        </div>
        <div style={{ background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', padding: '6px 20px', boxShadow: 'var(--shadow-sm)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '150px 1fr', gap: 12, padding: '8px 0', borderBottom: '1px solid var(--ink-100)', fontSize: 11, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
            <span>Token</span><span>Contrast on navy-900 · 800 · 700</span>
          </div>
          {navyContrast.map(([t, v, u]) => (
            <div key={t} style={{ display: 'grid', gridTemplateColumns: '150px 1fr', gap: 12, padding: '7px 0', borderBottom: '1px solid var(--ink-100)', alignItems: 'baseline' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 600, color: 'var(--brand-600)' }}>{t}</span>
              <span><span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-700)' }}>{v}</span><span style={{ display: 'block', fontSize: 11.5, color: 'var(--ink-500)' }}>{u}</span></span>
            </div>
          ))}
        </div>
      </div>
      <SubHead note="v2 · brand only: stripes mean share or progress, never a status">Stripes &amp; hatch</SubHead>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
        {stripes.map(([name, use, dark]) => (
          <div key={name} style={{ background: dark ? 'var(--surface-dark-raised)' : 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'min(12px, var(--radius-max))', padding: 14, boxShadow: 'var(--shadow-xs)' }}>
            {name === '--hatch-dark'
              ? <div style={{ height: 34, borderRadius: 'min(10px, var(--radius-max))', background: 'var(--hatch-dark)', border: '1px dashed var(--border-control-dark)' }}></div>
              : <div style={{ height: 10, margin: '12px 0', borderRadius: 'var(--radius-pill)', overflow: 'hidden', background: dark ? 'var(--track-dark)' : 'var(--track-light)' }}><div style={{ width: '62%', height: '100%', borderRadius: 'var(--radius-pill)', background: `var(${name})` }}></div></div>}
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 600, marginTop: 10, color: dark ? '#fff' : 'var(--ink-800)' }}>{name}</div>
            <div style={{ fontSize: 11, marginTop: 2, color: dark ? 'var(--navy-text-muted)' : 'var(--ink-500)' }}>{use}</div>
          </div>
        ))}
      </div>
      <SubHead note="identity, not decoration: optional, at most one gradient surface per region">Gradients</SubHead>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        {grads.map(([name, css, use]) => (
          <div key={name} style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'min(12px, var(--radius-max))', padding: 8, boxShadow: 'var(--shadow-xs)' }}>
            <div style={{ width: 84, height: 48, borderRadius: 'min(10px, var(--radius-max))', background: `var(${name})`, flexShrink: 0, border: name === '--grad-page' ? '1px solid var(--border-subtle)' : 'none' }}></div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-800)', fontWeight: 600 }}>{name}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)', margin: '2px 0' }}>{css}</div>
              <div style={{ fontSize: 11, color: 'var(--ink-500)' }}>{use}</div>
            </div>
          </div>
        ))}
      </div>
      <SubHead note="always prefer aliases over raw values in new designs">Semantic aliases</SubHead>
      <div style={{ background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', padding: '6px 20px', boxShadow: 'var(--shadow-sm)' }}>
        {aliases.map(([t, v, u]) => (
          <div key={t} style={{ display: 'grid', gridTemplateColumns: '180px 200px 1fr', gap: 12, padding: '7px 0', borderBottom: '1px solid var(--ink-100)', alignItems: 'baseline' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 600, color: 'var(--brand-600)' }}>{t}</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-500)' }}>{v}</span>
            <span style={{ fontSize: 12, color: 'var(--ink-600)' }}>{u}</span>
          </div>
        ))}
      </div>
      <SubHead note="one attribute; the components do not change">Dark theme</SubHead>
      <RefDark />
    </Section>
  );
}

/* ---------------- Typography ---------------- */
function RefType() {
  const scale = [
    ['KPI number', { fontSize: 40, fontWeight: 800, letterSpacing: '-0.02em', fontVariantNumeric: 'tabular-nums', color: 'var(--ink-900)' }, '$24.8K', '28–44px · 800 · −0.02em · tabular-nums', 'KPI panels, stat cards, hero metrics'],
    ['Number + unit', { fontSize: 32, fontWeight: 800, letterSpacing: '-0.02em', fontVariantNumeric: 'tabular-nums', color: 'var(--ink-900)' }, <React.Fragment><span style={{ fontSize: '0.58em', fontWeight: 500, letterSpacing: 0, color: 'var(--text-muted)', marginRight: 3 }}>$</span>24.8K<span style={{ fontSize: '0.58em', fontWeight: 500, letterSpacing: 0, color: 'var(--text-muted)', marginLeft: 7 }}>this month</span></React.Fragment>, 'v2 · unit at 58% of the number · 500 · --text-muted', 'the $ before a number or a short word after it'],
    ['Page title', { fontSize: 26, fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--ink-900)' }, 'Revenue Analytics', '26px (--text-2xl) · 800 · −0.02em', 'one per page'],
    ['Section title', { fontSize: 20, fontWeight: 700, letterSpacing: '-0.01em', color: 'var(--ink-900)' }, 'This Month', '20px (--text-xl) · 700', 'page regions'],
    ['Card title', { fontSize: 14, fontWeight: 700, color: 'var(--ink-900)' }, 'Recent Orders', '14px (--text-md) · 700', 'every card header'],
    ['Body', { fontSize: 14, fontWeight: 400, lineHeight: 1.55, color: 'var(--ink-600)' }, 'Your card expires this month. Update billing to avoid interruption.', '13–14px · 400–500 · 1.55', 'paragraphs, helper text'],
    ['Label', { fontSize: 12.5, fontWeight: 600, color: 'var(--ink-700)' }, 'Email address', '12–13px · 600', 'form labels, table headers, nav items'],
    ['Overline', { fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)' }, 'Design System Reference', '11px (--text-2xs) · 700 · +0.08em · caps', 'eyebrows, group labels'],
    ['Mono meta', { fontSize: 12.5, fontFamily: 'var(--font-mono)', color: 'var(--ink-500)' }, '#1234 · $299.00 · 1,248', 'JetBrains Mono · 400/600', 'IDs, amounts, counts, code'],
    ['Date in a row', { fontSize: 13, fontWeight: 600, fontVariantNumeric: 'tabular-nums', color: 'var(--ink-800)' }, '20 Nov 2026 · in 1 day', 'v2 · Plus Jakarta Sans · tabular-nums', 'dates in rows and cards, never mono'],
  ];
  return (
    <Section id="type" title="Typography"
      rules="Plus Jakarta Sans (400/500/600/700/800) for everything; JetBrains Mono (400/600) for IDs, amounts, counts and code. Dates in rows and cards stay in Plus Jakarta Sans with tabular-nums. Minimum text size 11px. Never letterspace lowercase body text; negative tracking only on 700–800 weight headings.">
      <div style={{ background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', padding: '4px 22px', boxShadow: 'var(--shadow-sm)' }}>
        {scale.map(([role, sty, sample, spec, use]) => (
          <div key={role} style={{ display: 'grid', gridTemplateColumns: '110px 1fr 250px', gap: 18, alignItems: 'center', padding: '13px 0', borderBottom: '1px solid var(--ink-100)' }}>
            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>{role}</span>
            <span style={{ ...sty, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{sample}</span>
            <span>
              <span style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--ink-500)' }}>{spec}</span>
              <span style={{ display: 'block', fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{use}</span>
            </span>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 12, fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--ink-500)' }}>
        {['--text-2xs 11','--text-xs 12','--text-sm 13','--text-md 14','--text-lg 16','--text-xl 20','--text-2xl 26','--text-3xl 34','--text-4xl 44'].map(t => (
          <span key={t} style={{ background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-pill)', padding: '4px 10px' }}>{t}px</span>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- Space, radius, elevation ---------------- */
function RefSpace() {
  const spaces = [['--space-1',4],['--space-2',8],['--space-3',12],['--space-4',16],['--space-5',20],['--space-6',24],['--space-8',32],['--space-10',40],['--space-12',48],['--space-16',64]];
  const radii = [['--radius-xs',6,'tags'],['--radius-sm',10,'buttons, inputs'],['--radius-md',14,'tiles'],['--radius-lg',18,'raised panels, lanes'],['--radius-xl',24,'cards, panels, modals'],['--radius-2xl',32,'hero panels'],['--radius-pill',999,'pills, dock']];
  const v2Sizes = [
    ['--radius-card', '24px', 'cards and panels (18px in v1)'],
    ['--radius-row', '10px', 'compact list rows'],
    ['--radius-notch', '18px', 'the notched tab cutout'],
    ['--row-h', '40px', 'list row height; a two-line title grows the row'],
    ['--row-gap', '4px', 'gap between rows, so about 44px a row'],
    ['in rows', '26–28px', 'leading tiles and avatars'],
    ['in rows', '30px', 'controls: Select compact, IconButton sm'],
  ];
  const shadows = [['--shadow-xs','hairline lift'],['--shadow-sm','inputs, chips'],['--shadow-md','resting card'],['--shadow-lg','hover, overlays'],['--shadow-glow-brand','hero CTA'],['--shadow-glow-coral','accent glow'],['--shadow-glow-green','accent glow']];
  return (
    <Section id="space" title="Space, Radius & Elevation"
      rules="4px base grid. Card padding 20–22px; card gutters 16–18px (dashboard grid uses 18). Cards are 24px (--radius-card) in v2, and each level in is one step smaller. Max one glowing element per region. Cards float on soft shadows; nothing is harsh.">
      <SubHead>Spacing scale</SubHead>
      <div style={{ background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', padding: '16px 22px', boxShadow: 'var(--shadow-sm)', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {spaces.map(([n, v]) => (
          <div key={n} style={{ display: 'grid', gridTemplateColumns: '110px 44px 1fr', gap: 10, alignItems: 'center' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--ink-500)' }}>{n}</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--text-muted)' }}>{v}px</span>
            <span style={{ display: 'block', height: 14, width: v * 4, maxWidth: '100%', borderRadius: 'min(4px, var(--radius-max))', background: 'var(--brand-500)', opacity: 0.85 }}></span>
          </div>
        ))}
        <div style={{ fontSize: 10.5, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>bars shown at 4×</div>
      </div>
      <SubHead>Radii</SubHead>
      <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
        {radii.map(([n, v, use]) => (
          <div key={n} style={{ textAlign: 'center' }}>
            <div style={{ width: 88, height: 64, borderRadius: v, background: 'var(--surface-card)', border: '1.5px solid var(--brand-300)', boxShadow: 'var(--shadow-xs)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--brand-600)', fontWeight: 600 }}>{v === 999 ? 'pill' : v + 'px'}</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--ink-500)', marginTop: 5 }}>{n.replace('--radius-','')}</div>
            <div style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>{use}</div>
          </div>
        ))}
      </div>
      <SubHead note="v2 · each level in is one step smaller">Radius by level</SubHead>
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 18, alignItems: 'start' }}>
        <div style={{ background: 'var(--navy-900)', borderRadius: 'var(--radius-card)', padding: 14, fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--navy-text-muted)' }}>
          <div style={{ padding: '2px 6px 10px', color: '#fff' }}>card · 24px · --radius-card</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, alignItems: 'start' }}>
            <div>
              {['list row · 10px · --radius-row', 'list row · 10px', 'list row · 10px'].map((t, i) => (
                <div key={i} style={{ minHeight: 'var(--row-h)', marginTop: 'var(--row-gap)', borderRadius: 'var(--radius-row)', background: 'var(--surface-dark-raised)', display: 'flex', alignItems: 'center', padding: '0 10px', boxSizing: 'border-box' }}>{t}</div>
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
        <div style={{ background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', padding: '6px 20px', boxShadow: 'var(--shadow-sm)' }}>
          {v2Sizes.map(([t, v, u], i) => (
            <div key={i} style={{ display: 'grid', gridTemplateColumns: '120px 76px 1fr', gap: 10, padding: '7px 0', borderBottom: '1px solid var(--ink-100)', alignItems: 'baseline' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 600, color: 'var(--brand-600)' }}>{t}</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-500)' }}>{v}</span>
              <span style={{ fontSize: 11.5, color: 'var(--ink-600)' }}>{u}</span>
            </div>
          ))}
        </div>
      </div>
      <SubHead note="soft, wide, ink-tinted — rgba(51,37,9). Raised navy surfaces inside a card take no shadow: the tone change is the elevation">Shadows</SubHead>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))', gap: 18, padding: '10px 0 6px' }}>
        {shadows.map(([n, use]) => (
          <div key={n}>
            <div style={{ height: 68, borderRadius: 'min(14px, var(--radius-max))', background: n.includes('glow') ? `var(--${{ brand: 'brand-500', coral: 'accent-coral', green: 'accent-green' }[n.split('-').pop()]})` : 'var(--surface-card)', boxShadow: `var(${n})`, border: n.includes('glow') ? 'none' : '1px solid var(--border-subtle)' }}></div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--ink-500)', marginTop: 8 }}>{n}</div>
            <div style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>{use}</div>
          </div>
        ))}
      </div>
      <SubHead note="chrome only: top bars, sidebars, docks, overlays — never data cards">Glass recipe</SubHead>
      <div style={{ position: 'relative', overflow: 'hidden', borderRadius: 'var(--radius-lg)', background: 'var(--brand-500)', padding: 24, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, alignItems: 'center' }}>
        <span style={{ position: 'absolute', left: 12, top: -34, width: 108, height: 108, borderRadius: 'var(--radius-round)', background: 'var(--accent-coral)' }}></span>
        <span style={{ position: 'absolute', left: '27%', bottom: -40, width: 104, height: 104, borderRadius: 'var(--radius-round)', background: 'var(--accent-green)' }}></span>
        <div style={{ position: 'relative', borderRadius: 'min(16px, var(--radius-max))', background: 'rgba(var(--glass-rgb),0.62)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', border: '1px solid var(--border-glass)', boxShadow: 'var(--shadow-inner-glass), var(--shadow-md)', padding: '18px 20px', fontSize: 13, fontWeight: 600, color: 'var(--ink-800)' }}>
          Frosted glass panel
          <div style={{ fontSize: 12, fontWeight: 400, color: 'var(--ink-800)', marginTop: 4 }}>Sits over color or imagery; content behind stays visible.</div>
        </div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, lineHeight: 1.8, color: '#fff' }}>
          background: rgba(255,255,255, .55–.72)<br />
          backdrop-filter: blur(16–24px)<br />
          border: 1px solid rgba(255,255,255,.55)<br />
          box-shadow: --shadow-inner-glass + --shadow-md
        </div>
      </div>
    </Section>
  );
}

/* ---------------- Layout ---------------- */
function RefLayout() {
  const cell = { background: 'var(--brand-050)', border: '1px dashed var(--brand-300)', borderRadius: 'min(4px, var(--radius-max))' };
  const lab = { fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--ink-500)' };
  return (
    <Section id="layout" title="Layout & Page Anatomy"
      rules="App shell, unchanged in v2: 260px sidebar (glass, fixed) + 72px topbar (solid brand-500 by default; brand gradient only when the design calls for it) + content with 18px card gutters and 24–28px page padding. Content max-width 1280px. Floating pill dock for mobile / quick actions. Inside the shell a v2 page runs head, top grid, filter row, NotchedCard, foot; not every page needs every step.">
      <div style={{ borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-default)', overflow: 'hidden', display: 'flex', height: 360, background: 'var(--surface-card)', boxShadow: 'var(--shadow-sm)' }}>
        <div style={{ width: 130, flexShrink: 0, background: 'rgba(var(--glass-rgb),0.7)', borderRight: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 14, gap: 8 }}>
          <span style={lab}>Sidebar</span>
          <span style={lab}>260px · glass</span>
          <span style={{ width: '78%', height: 18, borderRadius: 'var(--radius-pill)', background: 'var(--brand-500)', marginTop: 8 }}></span>
          <span style={{ width: '78%', height: 18, borderRadius: 'var(--radius-pill)', background: 'var(--ink-050)' }}></span>
          <span style={{ width: '78%', height: 18, borderRadius: 'var(--radius-pill)', background: 'var(--ink-050)' }}></span>
          <span style={{ ...lab, marginTop: 4 }}>active = brand pill</span>
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
          <div style={{ height: 38, background: 'var(--brand-500)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ ...lab, color: '#fff' }}>Topbar · 72px · header fill</span>
          </div>
          <div style={{ flex: 1, padding: 12, background: 'var(--surface-page)', display: 'flex', flexDirection: 'column', gap: 8, minHeight: 0 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><span style={lab}>1 · head: title 26px/800 + one muted line</span><span style={lab}>actions · one primary</span></div>
            <div style={{ display: 'grid', gridTemplateColumns: '1.7fr 1fr', gap: 8, height: 62 }}>
              <div style={{ ...cell, borderRadius: 'min(10px, var(--radius-max))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><span style={lab}>2 · KpiPanel · 1.7fr</span></div>
              <div style={{ ...cell, borderRadius: 'min(10px, var(--radius-max))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><span style={lab}>supporting panel · 1fr</span></div>
            </div>
            <div style={{ ...cell, height: 20, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><span style={lab}>3 · filter row · 42px controls</span></div>
            <div style={{ position: 'relative', flex: 1, minHeight: 0, borderRadius: 'min(10px, var(--radius-max))', background: 'var(--navy-900)', padding: '22px 8px 8px', display: 'grid', gridTemplateColumns: '56fr 44fr', gap: 8 }}>
              <span style={{ position: 'absolute', top: 0, left: '34%', padding: '2px 8px 4px', borderRadius: '0 0 min(8px, var(--radius-max)) min(8px, var(--radius-max))', background: 'var(--surface-page)', ...lab }}>notch tabs</span>
              <span style={{ position: 'absolute', top: 5, left: 10, ...lab, color: 'rgba(255,255,255,0.7)' }}>4 · NotchedCard</span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 3, minHeight: 0 }}>
                {[0, 1, 2].map(i => <div key={i} style={{ flex: 1, borderRadius: 'min(5px, var(--radius-max))', background: i === 1 ? 'var(--brand-500)' : 'var(--navy-800)', display: 'flex', alignItems: 'center', paddingLeft: 8 }}><span style={{ ...lab, color: 'rgba(255,255,255,0.7)' }}>{i === 1 ? 'ListRow · selected' : 'ListRow · 40px'}</span></div>)}
              </div>
              <div style={{ borderRadius: 'min(8px, var(--radius-max))', background: 'var(--navy-800)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><span style={{ ...lab, color: 'rgba(255,255,255,0.7)' }}>DetailPanel</span></div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={lab}>5 · foot: “Showing 12 of 89”</span><span style={lab}>dark Button</span></div>
            <div style={{ alignSelf: 'center', borderRadius: 'var(--radius-pill)', background: 'rgba(var(--glass-rgb),0.75)', border: '1px solid var(--border-glass)', boxShadow: 'var(--shadow-md)', padding: '4px 16px' }}>
              <span style={lab}>floating glass dock</span>
            </div>
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 12, fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--ink-500)' }}>
        {['sidebar 260px','topbar 72px','gutter 18px','page padding 24–28px','card padding 20–22px','content max 1280px','top grid 1.7fr / 1fr','list about 56% beside the detail panel','one NotchedCard per region','row 40px + 4px gap'].map(t => (
          <span key={t} style={{ background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-pill)', padding: '4px 10px' }}>{t}</span>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- Motion ---------------- */
function RefMotion() {
  const durs = [['--dur-instant','200ms','press feedback, focus ring'],['--dur-fast','360ms','hover, tooltip, tab switch'],['--dur-base','560ms','entrances, toasts, modals'],['--dur-slow','900ms','progress bars, layout shifts'],['--dur-hero','1600ms','rings, gauges, count-ups']];
  const eases = [['--ease-out', 'cubic-bezier(.16, 1, .3, 1)', 'hover, press, state changes'],['--ease-in-out','cubic-bezier(.65, 0, .35, 1)','loops, back-and-forth'],['--ease-spring','cubic-bezier(.34, 1.56, .64, 1)','toggles, chips, docks'], ['--ease-draw', 'cubic-bezier(0, 0, .58, 1)', 'line + trend chart draws'], ['--ease-enter', 'cubic-bezier(0, 0, .58, 1)', 'all entrances: fade-up, fade-in, scale-in, toast-in']];
  const pats = [
    ['Entrance','fade-up 10px · --dur-base --ease-enter · stagger 40–60ms per sibling (sp-fade-up)'],
    ['Press / hover','press scale(0.97) @ 200ms · hover lift translateY(−2px) + shadow deepen @ 360ms'],
    ['Charts','lines draw via dash-offset @ --dur-hero --ease-draw (sp-draw) · bars grow from baseline @ --dur-slow, 50ms stagger · rings sweep 1600ms'],
    ['Counters','ease-out count-up @ --dur-hero (AnimatedCounter) — one hero animation per screen'],
    ['Loading','spinner 0.9s linear · skeleton pulse 1.2s (sp-pulse; shimmer is opt-in) · dots pulse staggered 160ms'],
    ['Toasts', 'rise in from +12px (sp-toast-in, --ease-enter) · countdown bar linear · auto-dismiss 5s'],
    ['Ambient float','sp-float 3s — empty-state icons and marketing chips only, never data'],
    ['Choreography','chrome instant → cards stagger top-left → bottom-right → the one hero animation · settle < 2.4s'],
    ['Reduced motion','disable loops & WebGL · entrances become opacity-only · charts/counters render final state'],
  ];
  return (
    <Section id="motion" title="Motion"
      rules="Fast chrome, slow data: controls respond ≤ 360ms; data viz may take up to 1.6s because it rewards watching. One hero animation per view. Springs only on small elements. Hover any easing row to preview it.">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 18 }}>
        <div style={{ background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', padding: '8px 20px', boxShadow: 'var(--shadow-sm)' }}>
          {durs.map(([t, v, u]) => (
            <div key={t} style={{ display: 'grid', gridTemplateColumns: '120px 56px 1fr', gap: 10, padding: '9px 0', borderBottom: '1px solid var(--ink-100)', alignItems: 'baseline' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 600, color: 'var(--brand-600)' }}>{t}</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-500)' }}>{v}</span>
              <span style={{ fontSize: 11.5, color: 'var(--ink-500)' }}>{u}</span>
            </div>
          ))}
        </div>
        <div style={{ background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', padding: '8px 20px', boxShadow: 'var(--shadow-sm)' }}>
          {eases.map(([t, v, u]) => (
            <div key={t} className="sp-ease-demo" style={{ display: 'grid', gridTemplateColumns: '110px 1fr 90px', gap: 10, padding: '11px 0', borderBottom: '1px solid var(--ink-100)', alignItems: 'center', cursor: 'default' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 600, color: 'var(--brand-600)' }}>{t.replace('--ease-','')}<span style={{ display: 'block', fontWeight: 400, fontSize: 9.5, color: 'var(--text-muted)' }}>{v}</span></span>
              <span style={{ fontSize: 11, color: 'var(--ink-500)' }}>{u}</span>
              <span style={{ position: 'relative', height: 16, background: 'var(--ink-050)', borderRadius: 'var(--radius-pill)' }}>
                <span className="sp-ease-dot" style={{ position: 'absolute', left: 2, top: 2, width: 12, height: 12, borderRadius: 'var(--radius-round)', background: 'var(--brand-500)', transition: `transform 600ms var(${t})` }}></span>
              </span>
            </div>
          ))}
          <div style={{ fontSize: 10.5, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', padding: '8px 0' }}>keyframes: sp-fade-up · sp-fade-in · sp-scale-in · sp-spin · sp-pulse · sp-shimmer · sp-float · sp-bar-grow · sp-draw · sp-toast-in</div>
        </div>
      </div>
      <div style={{ background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', padding: '6px 20px', boxShadow: 'var(--shadow-sm)', marginTop: 14 }}>
        {pats.map(([t, d]) => (
          <div key={t} style={{ display: 'grid', gridTemplateColumns: '130px 1fr', gap: 12, padding: '8px 0', borderBottom: '1px solid var(--ink-100)', alignItems: 'baseline' }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink-800)' }}>{t}</span>
            <span style={{ fontSize: 12, color: 'var(--ink-500)', fontFamily: 'var(--font-mono)', lineHeight: 1.6 }}>{d}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- Iconography ---------------- */
function RefIcons() {
  return (
    <Section id="icons" title="Iconography"
      rules="Lucide-style line icons: 1.75–2px stroke, round caps and joins, 24px grid. Sizes: 16px inline, 20px nav, 24px+ in icon tiles. Icons inherit currentColor; inside an IconTile they take the tile's --text-on-* color. No emoji, no filled icon fonts, no unicode glyphs.">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(88px, 1fr))', gap: 8 }}>
        {Object.keys(I).map(k => (
          <div key={k} style={{ background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'min(12px, var(--radius-max))', padding: '12px 6px 9px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 7, color: 'var(--ink-700)' }}>
            {I[k](20)}
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)' }}>{k}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- Accessibility ---------------- */
function RefA11y() {
  const rules = [
    ['Focus', 'Always visible on keyboard focus: --focus-ring (2px white gap + 2px brand-600 ring, 3:1 on light, brand and navy surfaces). Never outline: none alone.'],
    ['Keyboard', 'Every form control is a Tab stop. Checkbox, Radio and Switch wrap a real, invisible input: Space toggles, the arrow keys move within a radio group. The FileUpload drop zone is a button: Enter or Space opens the picker. A ListRow with onClick is a button (Enter and Space). Notch tabs are real buttons with role="tab" and aria-selected. A board\'s lane row is a focusable, labelled region, so the arrow keys scroll it.'],
    ['Contrast', 'Body text ≥ 4.5:1 (ink-600 and muted ink-500 pass on white, status text uses the --*-text tokens). On colored fills: the matching --text-on-* color (white on navy; ink-fixed on brand, green, orange, coral and purple), ≥ 600 weight, ≥ 12px. Text typed in a field and its placeholder reach 4.5:1 too. On navy, small text on the raised tones takes --navy-text-muted, and control outlines take --border-control-dark (3:1 on all three navy tones).'],
    ['High contrast', 'In forced-colors mode the browser drops fills and shadows. Checkbox, Switch and Slider redraw in system colors, focus rings become solid outlines, and icons on a filled tile use currentColor so they stay visible.'],
    ['Hit targets', '≥ 32px in dense UI, ≥ 44px on touch surfaces. The 30px controls inside rows and board cards are the one exception, for pointer-first desktop lists; give them at least 6px between targets.'],
    ['Color', 'Never encode meaning in color alone — pair with an icon, dot, or label. Dimming a passed date is allowed only beside the date itself, which still says when.'],
    ['Motion', 'Respect prefers-reduced-motion: loops off, entrances opacity-only, final states rendered immediately.'],
  ];
  return (
    <Section id="a11y" title="Accessibility">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        {rules.map(([t, d]) => (
          <div key={t} style={{ background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'min(14px, var(--radius-max))', padding: '14px 18px', boxShadow: 'var(--shadow-xs)' }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink-800)', marginBottom: 4 }}>{t}</div>
            <div style={{ fontSize: 12.5, lineHeight: 1.55, color: 'var(--ink-600)' }}>{d}</div>
          </div>
        ))}
      </div>
    </Section>
  );
}

function RefFoundations() {
  return (
    <React.Fragment>
      <RefBrand />
      <RefColor />
      <RefType />
      <RefSpace />
      <RefLayout />
      <RefMotion />
    </React.Fragment>
  );
}

Object.assign(window, { RefSection: Section, RefSubHead: SubHead, RefFoundations, RefIcons, RefA11y });
