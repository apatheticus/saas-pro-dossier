// SaaS Pro Dossier Brand Book — Part 4: Brand & voice, composed patterns, accessibility, handoff, token index
(function(){
const { NS: N3, Ic: I3, Section: S3, Sub: U3, Panel: P3, panel: p3, Entry: E3, Seg: G3, Toggle: T3, Range: R3, Grid: D3, Rule: L3, Code: C3, Tok: K3, SpecList: SL3, fireCopy: cp3 } = window.BB;
const { Button: B3, Card: C, StatCard: SC, Table: TB, Badge: BG, Avatar: AV, IconTile: IT, Sparkline: SP, LineChart: LC, DonutChart: DC, AnimatedCounter: AC, Topbar: TP, Sidebar: SB, SearchInput: S_I, IconButton: I_B, Pill: PL, ProgressRing: PR, Alert: AL,
  Select: SE, KpiPanel: KP, NotchedCard: NC, ListRow: LR, DetailPanel: DP, Tile: TL, AvatarStack: AS, SegmentBar: SG, TabColumns: TC } = N3;

/* ---------- brand & voice ---------- */
function RefBrand() {
  const li = { margin: '0 0 8px', fontSize: 13, lineHeight: 1.6, color: 'var(--ink-600)' };
  const copy = [
    ['Total Revenue', 'total revenue', 'Title Case for nav items and card titles'],
    ['+12.5% vs last month', '+12.5%', 'Deltas always carry direction and a comparison'],
    ['$24.8K', '24800 dollars', 'Numbers abbreviate; they are the hero of the interface'],
    ['Completed', 'Order was completed successfully!', 'Statuses are single words in a pill'],
    ["You're all caught up", 'No data available', 'Empty states address the user as “you”'],
    ['Your card expires this month.', 'Oops! Something went wrong 😅', 'No fluff, no exclamation marks, no emoji'],
  ];
  return (
    <S3 id="brand" eyebrow="Foundations" title="Brand &amp; Voice" keywords="wordmark logo tone content copy voice writing casing numbers"
      rules="SaaS Pro is a business analytics platform: dashboards, revenue analytics, customer and order management. No logo asset exists — the wordmark is typeset, never drawn. The voice is confident, compact and product-first.">
      <D3 cols="1fr 1fr 1.3fr" gap={16}>
        <div style={{ borderRadius: 'var(--radius-lg)', background: 'var(--brand-500)', display: 'grid', placeItems: 'center', minHeight: 128 }}>
          <span style={{ fontSize: 32, fontWeight: 800, letterSpacing: '-0.02em', color: '#fff' }}>SaaS<span style={{ opacity: 0.75 }}>Pro</span></span>
        </div>
        <div style={{ ...p3, display: 'grid', placeItems: 'center', minHeight: 128 }}>
          <span style={{ fontSize: 32, fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--ink-900)' }}>SaaS<span style={{ color: 'var(--brand-500)' }}>Pro</span></span>
        </div>
        <P3 pad={18}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 9 }}>Wordmark rules</div>
          <ul style={{ margin: 0, paddingLeft: 16 }}>
            <li style={li}>Plus Jakarta Sans ExtraBold, −0.02em tracking, one word, no space</li>
            <li style={li}>White on brand-500; ink-900 on light</li>
            <li style={li}>“Pro” takes 75% opacity on the brand fill, brand-500 on light</li>
            <li style={li}>Never draw a mark, never outline, never place on an accent colour</li>
          </ul>
        </P3>
      </D3>
      <U3 note="how the product speaks">Voice</U3>
      <D3 cols="1fr 1fr" gap={16}>
        <P3 pad={18}>
          <ul style={{ margin: 0, paddingLeft: 16 }}>
            <li style={li}><strong style={{ color: 'var(--ink-800)' }}>Tone:</strong> confident, compact, product-first. No fluff, no exclamation marks, no emoji.</li>
            <li style={li}><strong style={{ color: 'var(--ink-800)' }}>Casing:</strong> Title Case for nav and card titles; Sentence case for body and helper text.</li>
            <li style={li}><strong style={{ color: 'var(--ink-800)' }}>Person:</strong> the system speaks in third person and addresses the user as “you” in empty states and confirmations.</li>
          </ul>
        </P3>
        <P3 pad={18}>
          <ul style={{ margin: 0, paddingLeft: 16 }}>
            <li style={li}><strong style={{ color: 'var(--ink-800)' }}>Numbers are the hero:</strong> large, bold, abbreviated — “$24.8K”, “1,248”.</li>
            <li style={li}><strong style={{ color: 'var(--ink-800)' }}>Deltas:</strong> direction plus comparison — “+12.5% vs last month”.</li>
            <li style={li}><strong style={{ color: 'var(--ink-800)' }}>People:</strong> name in semibold with the role below in a status-dot pill — “John Doe / ● Admin”.</li>
          </ul>
        </P3>
      </D3>
      <U3 note="left is the system voice, right is what to avoid">Copy patterns</U3>
      <P3 pad={0}>
        <div style={{ padding: '4px 20px' }}>
          {copy.map(([good, bad, note]) => (
            <div key={good} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1.1fr', gap: 14, padding: '11px 0', borderBottom: '1px solid var(--ink-100)', alignItems: 'baseline' }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink-900)' }}>{good}</span>
              <span style={{ fontSize: 13, color: 'var(--text-muted)', textDecoration: 'line-through', textDecorationColor: 'var(--danger)' }}>{bad}</span>
              <span style={{ fontSize: 11.5, color: 'var(--ink-500)', lineHeight: 1.5 }}>{note}</span>
            </div>
          ))}
        </div>
      </P3>
    </S3>
  );
}

/* ---------- composed pattern: the v2 page recipe, live ---------- */
const mono3 = { fontFamily: 'var(--font-mono)', fontVariantNumeric: 'tabular-nums' };
const ORDERS3 = [
  { id: '#1234', who: 'Maya Chen', role: 'Product Lead', co: 'Brightwave', date: '22 May 2026', st: 'success', s: 'Completed', amt: '299.00', color: 'coral' },
  { id: '#1233', who: 'Luis Ortega', role: 'Founder', co: 'Fieldnote', date: '21 May 2026', st: 'success', s: 'Completed', amt: '149.00', color: 'green' },
  { id: '#1232', who: 'Priya Nair', role: 'Head of Operations', co: 'Northwind Labs', date: '20 May 2026', st: 'warning', s: 'Pending', amt: '99.00', color: 'orange' },
  { id: '#1231', who: 'Sam Whitaker', role: 'Analyst', co: 'Kestrel Data', date: '19 May 2026', st: 'success', s: 'Completed', amt: '199.00', color: 'purple' },
  { id: '#1230', who: 'Tess Albright', role: 'Engineer', co: 'Loomstack', date: '18 May 2026', st: 'danger', s: 'Failed', amt: '58.00', color: 'brand' },
];
const ITEMS3 = [['purple', 'box', '49.00', 'SaaS UI Kit'], ['orange', 'trend', '30.00', 'Analytics Plus'], ['green', 'cloud', '20.00', 'Cloud Storage']];
const STEPS3 = [
  ['Head', 'Page title (26px/800) with one muted line under it. Actions on the right; one primary.'],
  ['Top grid', 'A KpiPanel (about 1.7fr) beside one supporting panel (1fr): a TabColumns card, or a dark Card of horizontal bars when the labels are long. 18px gap.'],
  ['Filter row', 'A 15px/700 label, then 10px-radius controls 42px high. Skip it if the page has no filters.'],
  ['NotchedCard', 'The page’s main list, table or board. Tabs in the notch are the filters or views that used to sit above the table. Inside: a header ListRow, data ListRows, and either a DetailPanel beside them (list about 56%) or full-width rows.'],
  ['Foot of the card', 'A dim count line on the left (“Showing 12 of 89”), a dark Button on the right.'],
];

function StepMark({ n, show, style }) {
  if (!show) return null;
  return <span aria-hidden="true" style={{ position: 'absolute', left: -9, top: -9, zIndex: 3, display: 'grid', placeItems: 'center', width: 18, height: 18, borderRadius: 'var(--radius-round)', background: 'var(--surface-inverse)', color: 'var(--text-on-inverse)', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 600, ...style }}>{n}</span>;
}

function OrdersPattern() {
  const [route, setRoute] = React.useState('Orders');
  const [n, setN] = React.useState(0);
  const [marks, setMarks] = React.useState(true);
  const [tab, setTab] = React.useState('All Orders');
  const [selId, setSelId] = React.useState('#1232');
  const totals = { 'All Orders': 16, Pending: 3, Completed: 12 };
  const rows = ORDERS3.filter(r => tab === 'All Orders' || r.s === tab);
  const o = rows.find(r => r.id === selId) || rows[0];
  const rel = { position: 'relative' };
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginBottom: 10 }}>
        <T3 label="step numbers" value={marks} onChange={setMarks} />
        <button onClick={() => setN(v => v + 1)} style={{ ...p3, boxShadow: 'none', cursor: 'pointer', fontFamily: 'var(--font-sans)', fontSize: 11.5, fontWeight: 600, color: 'var(--brand-600)', padding: '6px 13px', borderRadius: 'min(9px, var(--radius-max))' }}>Replay screen load</button>
      </div>
      <div key={n} style={{ border: '1px solid var(--border-default)', borderRadius: 'var(--radius-card)', overflow: 'hidden', boxShadow: 'var(--shadow-md)', background: 'var(--surface-page)' }}>
        <TP brand="SaaSPro" center={<S_I glass placeholder="Search orders, customers…" />} right={<React.Fragment><I_B variant="glass" label="Alerts">{I3.bell(17)}</I_B><I_B variant="glass" label="Settings">{I3.gear(17)}</I_B><AV name="John Doe" size={32} ring /></React.Fragment>} />
        <div style={{ display: 'flex', minHeight: 520 }}>
          <SB active={route} onSelect={setRoute} width={204}
            items={[{ label: 'Overview', icon: I3.home(19) }, { label: 'Analytics', icon: I3.chart(19) }, { label: 'Customers', icon: I3.users(19) }, { label: 'Products', icon: I3.box(19) }, { label: 'Orders', icon: I3.orders(19), badge: 4 }, { label: 'Settings', icon: I3.gear(19) }]}
            footer={<div style={{ display: 'flex', alignItems: 'center', gap: 9 }}><AV name="John Doe" size={30} /><div style={{ minWidth: 0 }}><div style={{ fontSize: 12, fontWeight: 600, color: 'var(--ink-800)' }}>John Doe</div><div style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>Admin</div></div></div>} />
          <div style={{ flex: 1, padding: 22, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div className="bb-stagger" style={{ ...rel, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 12, flexWrap: 'wrap' }}>
              <StepMark n={1} show={marks} style={{ left: -21, top: 4 }} />
              <div>
                <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--ink-900)', lineHeight: 1.15 }}>Orders</div>
                <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>312 orders in May 2026</div>
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <B3 variant="outline" icon={I3.download(15)}>Export</B3>
                <B3 icon={I3.plus(15)}>New Order</B3>
              </div>
            </div>
            <div className="bb-stagger" style={{ ...rel, display: 'grid', gridTemplateColumns: '1.7fr 1fr', gap: 18 }}>
              <StepMark n={2} show={marks} style={{ left: -21, top: 12 }} />
              <KP items={[
                { label: 'Total Revenue', unit: '$', value: '24.8K', delta: 12.5 },
                { label: 'Orders', value: '312', delta: 8.2 },
                { label: 'Avg. Order Value', unit: '$', value: '79.49', delta: 4 },
              ]}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 14, fontSize: 12, fontWeight: 600, color: 'var(--text-muted)' }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink-900)' }}>Monthly Goal</span>
                  <span><span style={{ ...mono3, color: 'var(--ink-900)' }}>$24.8K</span> of $50K · 49.6%</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 12 }}>
                  <SG label="Week 1" value="$9.4K" percent={75}><AS max={3} people={[{ name: 'Maya Chen', color: 'coral' }, { name: 'Luis Ortega', color: 'green' }, { name: 'Sam Whitaker', color: 'purple' }, { name: 'John Doe' }, { name: 'Ana Kim', color: 'orange' }]} /></SG>
                  <SG label="Week 2" value="$8.1K" percent={65}><AS people={[{ name: 'Priya Nair', color: 'orange' }, { name: 'Tess Albright', color: 'teal' }, { name: 'Ravi Bose', color: 'purple' }]} /></SG>
                  <SG label="Week 3" value="$6.9K" percent={55}><AS people={[{ name: 'Maya Chen', color: 'coral' }, { name: 'Eli Vance', color: 'green' }]} /></SG>
                  <SG label="Week 4" value="$0.4K" percent={3}><AS people={[{ name: 'Priya Nair', color: 'orange' }]} /></SG>
                </div>
              </KP>
              <C padding={22} style={{ paddingBottom: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-muted)' }}>Revenue by Channel</div>
                    <div style={{ display: 'flex', alignItems: 'baseline', marginTop: 4, fontSize: 32, fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--ink-900)', lineHeight: 1.1 }}>
                      <span style={{ fontSize: '0.58em', fontWeight: 500, letterSpacing: 0, color: 'var(--text-muted)', marginRight: 3 }}>$</span>24.8K
                    </div>
                  </div>
                  <I_B size="sm" label="Open channel report">{I3.arrowUpRight(15)}</I_B>
                </div>
                <TC key={n} style={{ marginTop: 'auto', paddingTop: 18 }} minHeight={62} maxHeight={132}
                  items={[{ label: 'Direct', value: 50, display: '50%' }, { label: 'Organic', value: 30, display: '30%' }, { label: 'Referral', value: 15, display: '15%' }, { label: 'Social', value: 5, display: '5%' }]} />
              </C>
            </div>
            <div className="bb-stagger" style={{ ...rel, display: 'flex', alignItems: 'center', gap: 10 }}>
              <StepMark n={3} show={marks} style={{ left: -21, top: 10 }} />
              <span style={{ fontSize: 15, fontWeight: 700, color: 'var(--ink-900)', marginRight: 8, whiteSpace: 'nowrap' }}>Active filters</span>
              <SE options={['All customers']} style={{ flex: 1 }} aria-label="Customer" />
              <SE options={['May 2026', 'April 2026']} style={{ flex: 1 }} aria-label="Month" />
              <S_I placeholder="Search order #" style={{ flex: 1, height: 42, boxSizing: 'border-box' }} />
            </div>
            <div className="bb-stagger" style={rel}>
              <StepMark n={4} show={marks} style={{ left: -21, top: 12 }} />
              <NC title="Recent Orders" notchX={186} value={tab} onChange={setTab}
                tabs={Object.keys(totals).map(k => ({ label: k, count: totals[k] }))}
                action={<span style={{ display: 'flex', gap: 8 }}>
                  <I_B variant="dark" size="sm" label="Export orders">{I3.download(15)}</I_B>
                  <I_B variant="dark" size="sm" label="More actions">{I3.dots(15)}</I_B>
                </span>}>
                <div style={{ display: 'grid', gridTemplateColumns: '56fr 44fr', gap: 16, alignItems: 'start' }}>
                  <div>
                    <LR header columns="88px 70px" title="Order"><span>Status</span><span style={{ textAlign: 'right' }}>Amount</span></LR>
                    {rows.map(r => (
                      <LR key={r.id} columns="88px 70px" selected={r.id === o.id} onClick={() => setSelId(r.id)}
                        leading={<AV name={r.who} size={28} color={r.color} />}
                        title={<span style={mono3}>{r.id}</span>} subtitle={r.who + ' · ' + r.date}>
                        <span><BG status={r.st}>{r.s}</BG></span>
                        <span style={{ ...mono3, fontWeight: 600, textAlign: 'right' }}>${r.amt}</span>
                      </LR>
                    ))}
                  </div>
                  <DP overline="Order details" title={<span style={mono3}>{o.id}</span>}
                    meta={<React.Fragment><BG status={o.st}>{o.s}</BG><span>{o.co} · {o.who}</span></React.Fragment>}
                    footer={<React.Fragment>
                      <span>Due <b style={{ ...mono3, color: '#fff', marginLeft: 6 }}>${o.amt}</b></span>
                      <span style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                        <I_B variant="dark" size="sm" label="Copy payment link">{I3.link(15)}</I_B>
                        <B3 size="sm" variant="outline" icon={I3.mail(14)}>Remind</B3>
                      </span>
                    </React.Fragment>}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 8 }}>
                      {ITEMS3.map(([col, icon, amt, name]) => (
                        <TL key={name} label={name} icon={<IT color={col} size={26}>{I3[icon](12)}</IT>} value={'$' + amt} mono />
                      ))}
                      <TL empty label="Add item" icon={I3.plus(14)} />
                    </div>
                  </DP>
                </div>
                <div style={{ ...rel, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, padding: '12px 8px 2px' }}>
                  <StepMark n={5} show={marks} style={{ left: -39, top: 18 }} />
                  <span style={{ fontSize: 12, color: 'var(--navy-text-muted)' }}>Showing {rows.length} of {totals[tab]}</span>
                  <B3 size="sm" variant="dark">View all orders</B3>
                </div>
              </NC>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function RefPatterns() {
  const recipes = [
    ['Dashboard', 'Topbar + Sidebar, then a KpiPanel beside a TabColumns card or a dark chart card, then the main list in a NotchedCard. A lone KPI with its own sparkline stays a StatCard. Or a cockpit (ui_kits/dashboard): one KpiPanel, then a NotchedCard filled with RaisedPanels, Tiles and a short list, its tabs switching the time range.'],
    ['Analytics detail', 'The list is the metrics (ui_kits/analytics): one ListRow per metric with its value, change and a small trend. Pick one and its chart, facts and split open in the DetailPanel. The notch tabs are the date range.'],
    ['Records list', 'The page above: filter row, then a NotchedCard whose notch tabs are the filters, ListRows inside, a DetailPanel beside them. Plain read-only data may stay a Table on a dark card with Pagination. Bulk actions appear in a GlassPanel bar when rows are selected. For wide rows skip the side panel (ui_kits/customers): full-width ListRows with a bare SegmentBar and a Sparkline, and a row opens in place.'],
    ['Board', 'The same NotchedCard with List and Board as its notch tabs. Lanes are 240px, scroll sideways, and every lane header shows its count.'],
    ['Settings', 'A narrow NotchedCard is the index of areas, each row showing its current state; the form sits beside it in a light Card with one primary Save (ui_kits/settings). A settings form stays a light Card in v2.'],
    ['Auth', 'A glass panel over flat color shapes, wordmark above, Inputs stacked, one primary Button, secondary link below. One navy panel beside the form may preview the product (ui_kits/auth). An auth screen stays glass in v2.'],
    ['Empty / first run', 'EmptyState centred in the card the content would fill, one primary CTA, floating icon tile. An empty lane or slot inside a navy card takes the hatched placeholder instead.'],
  ];
  const moves = [
    ['Free', 'Cards and StatCards pick up the 24px radius from the token. Nothing else moves.'],
    ['Swap', 'A row of 3–4 StatCards for one KpiPanel.'],
    ['Move', 'The main table into a NotchedCard, and the segmented filters or view switch above it into the notch tabs.'],
    ['Turn', 'Table rows into ListRows when they carry a badge, a tile, a control or a selection. Keep Table for plain data.'],
    ['Move', 'Detail that rows hid in extra lines (sources, long notes) into a DetailPanel.'],
    ['Check', 'The page background behind a NotchedCard is flat. A gradient page needs notchBg set by hand, or the notch moved to a flat band.'],
    ['Leave alone', 'The shell, 10px controls, 6px badges, 800-weight numbers, IconTile colors, the dock.'],
  ];
  const v1rows = ORDERS3.slice(0, 3);
  const frame = { border: '1px solid var(--border-default)', borderRadius: 'var(--radius-lg)', background: 'var(--surface-page)', padding: '18px 18px 20px', boxShadow: 'var(--shadow-sm)' };
  const tag = (t, on) => <span style={{ display: 'inline-flex', alignItems: 'center', height: 22, padding: '0 9px', borderRadius: 'min(6px, var(--radius-max))', fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 600, background: on ? 'var(--brand-500)' : 'var(--ink-100)', color: on ? 'var(--text-on-brand)' : 'var(--ink-600)' }}>{t}</span>;
  return (
    <React.Fragment>
      <S3 id="patterns" eyebrow="Patterns" title="Composition: the v2 Page Recipe" keywords="pattern screen page orders example layout recipe composition kpi panel notched card list detail v2 style a"
        rules="Everything above assembled into a real screen. This is the reference composition for v2: inside the unchanged shell (brand Topbar, glass Sidebar, optional Dock) a page runs head, top grid, filter row, NotchedCard, foot. Not every page needs every step. Click a notch tab or a row: the page is live. The same page ships as ui_kits/orders/."
      >
        <OrdersPattern />
        <U3 note="top to bottom; the numbers match the markers on the page above">The five steps</U3>
        <P3 pad={0}>
          <div style={{ padding: '4px 20px' }}>
            {STEPS3.map(([t, d], i) => (
              <div key={t} style={{ display: 'grid', gridTemplateColumns: '26px 150px 1fr', gap: 12, padding: '11px 0', borderBottom: '1px solid var(--ink-100)', alignItems: 'baseline' }}>
                <span style={{ display: 'grid', placeItems: 'center', width: 22, height: 22, borderRadius: 'var(--radius-round)', background: 'var(--surface-inverse)', color: 'var(--text-on-inverse)', fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 600 }}>{i + 1}</span>
                <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink-900)' }}>{t}</span>
                <span style={{ fontSize: 12.5, color: 'var(--ink-600)', lineHeight: 1.6, textWrap: 'pretty' }}>{d}</span>
              </div>
            ))}
          </div>
        </P3>
        <U3 note="how the recipe bends for the other page types in the product">Page recipes</U3>
        <D3 cols="1fr 1fr" gap={12}>
          {recipes.map(([n, d]) => (
            <P3 key={n} pad={16}>
              <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--ink-900)' }}>{n}</div>
              <div style={{ fontSize: 12.5, color: 'var(--ink-600)', marginTop: 4, lineHeight: 1.6, textWrap: 'pretty' }}>{d}</div>
            </P3>
          ))}
        </D3>
        <D3 cols="1fr 1fr" gap={12} style={{ marginTop: 16 }}>
          <L3 good title="Chrome, then numbers, then detail">The KpiPanel answers “how are we doing” in under a second; the supporting panel explains it; the list proves it.</L3>
          <L3 title="More than one glowing element">Glow marks the single most important action or metric in a region. Two glows mean neither is important.</L3>
          <L3 good title="Group, don’t scatter">Numbers that describe the same thing share one panel. A list and the thing you picked from it share one card.</L3>
          <L3 title="Two NotchedCards in one region">One per page region: the notch marks the page’s main list, table or board.</L3>
        </D3>
      </S3>

      <S3 id="migrate" eyebrow="Patterns" title="Moving a v1 Page to v2" keywords="migrate migration upgrade v1 v2 checklist before after statcard table notched card kpi panel"
        rules="v2 is style A, “Evolve”. The shell, colors, type, 10px controls and 6px badges are the same as v1, so a v1 page still reads as SaaS Pro and nothing breaks if it is left alone. Below: the same data on a v1 page and a v2 page, then the checklist for moving one over.">
        <div style={frame}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>{tag('v1', false)}<span style={{ fontSize: 12.5, color: 'var(--ink-600)' }}>A row of StatCards, filter pills above the table, a Table on a dark card. Still valid; the 24px radius came for free.</span></div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18 }}>
            <SC label="Total Revenue" value="$24.8K" delta={12.5} icon={I3.dollar(18)} />
            <SC label="Orders" value="312" delta={8.2} color="green" icon={I3.cart(18)} />
            <SC label="Avg. Order Value" value="$79.49" delta={4} color="purple" icon={I3.trend(18)} />
          </div>
          <div style={{ display: 'flex', gap: 8, margin: '18px 0 12px' }}><PL active>All Orders</PL><PL>Pending</PL><PL>Completed</PL></div>
          <C title="Recent Orders" dark action={<span style={{ fontSize: 11.5, color: 'var(--navy-text-dim)' }}>View all</span>}>
            <TB dark rows={v1rows.map(r => ({ ...r, amtS: '$' + r.amt }))} columns={[
              { header: 'Order', key: 'id', mono: true },
              { header: 'Customer', render: r => <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}><AV name={r.who} size={26} color={r.color} /><span style={{ color: 'var(--navy-text)' }}>{r.who}</span></span> },
              { header: 'Amount', key: 'amtS', mono: true, align: 'right' },
              { header: 'Status', align: 'right', render: r => <BG status={r.st}>{r.s}</BG> },
            ]} />
          </C>
        </div>
        <div style={{ display: 'grid', placeItems: 'center', height: 34, color: 'var(--text-muted)' }}>{I3.chevronDown(20)}</div>
        <div style={frame}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>{tag('v2', true)}<span style={{ fontSize: 12.5, color: 'var(--ink-600)' }}>One KpiPanel, the filters in the notch, ListRows in a NotchedCard. Same colors, same type, same badges.</span></div>
          <KP items={[
            { label: 'Total Revenue', unit: '$', value: '24.8K', delta: 12.5, icon: I3.dollar(15), color: 'brand' },
            { label: 'Orders', value: '312', delta: 8.2, icon: I3.cart(15), color: 'green' },
            { label: 'Avg. Order Value', unit: '$', value: '79.49', delta: 4, icon: I3.trend(15), color: 'purple' },
          ]} />
          <div style={{ height: 18 }}></div>
          <NC title="Recent Orders" notchX={186} defaultValue="All Orders" tabs={[{ label: 'All Orders', count: 16 }, { label: 'Pending', count: 3 }, { label: 'Completed', count: 12 }]}
            action={<B3 size="sm" variant="dark">View all</B3>}>
            <LR header columns="150px 96px 84px" title="Order"><span>Company</span><span>Status</span><span style={{ textAlign: 'right' }}>Amount</span></LR>
            {v1rows.map(r => (
              <LR key={r.id} columns="150px 96px 84px" leading={<AV name={r.who} size={28} color={r.color} />} title={<span style={mono3}>{r.id}</span>} subtitle={r.who + ' · ' + r.date}>
                <span>{r.co}</span>
                <span><BG status={r.st}>{r.s}</BG></span>
                <span style={{ ...mono3, fontWeight: 600, textAlign: 'right' }}>${r.amt}</span>
              </LR>
            ))}
          </NC>
        </div>
        <U3 note="in this order; stop wherever the page is good enough">The checklist</U3>
        <P3 pad={0}>
          <div style={{ padding: '4px 20px' }}>
            {moves.map(([t, d], i) => (
              <div key={i} style={{ display: 'grid', gridTemplateColumns: '110px 1fr', gap: 12, padding: '11px 0', borderBottom: '1px solid var(--ink-100)', alignItems: 'baseline' }}>
                <span>{tag(t, t === 'Free')}</span>
                <span style={{ fontSize: 12.5, color: 'var(--ink-600)', lineHeight: 1.6, textWrap: 'pretty' }}>{d}</span>
              </div>
            ))}
          </div>
        </P3>
        <D3 cols="1fr 1fr" gap={12} style={{ marginTop: 16 }}>
          <P3 pad={16}>
            <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--ink-900)' }}>What changed in v2</div>
            <div style={{ fontSize: 12.5, color: 'var(--ink-600)', marginTop: 4, lineHeight: 1.6, textWrap: 'pretty' }}>Card radius 18px to 24px. Grouped KPI panels. A navy card with notched tabs that holds compact rows, a detail panel or a board. 12 new components, 14 new tokens, 12 new icons, dark variants of Button, IconButton and Select. No new hues.</div>
          </P3>
          <P3 pad={16}>
            <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--ink-900)' }}>What stayed the same</div>
            <div style={{ fontSize: 12.5, color: 'var(--ink-600)', marginTop: 4, lineHeight: 1.6, textWrap: 'pretty' }}>The shell (brand Topbar, glass Sidebar, Dock), every color, both typefaces, 10px controls, 6px badges, 800-weight numbers, IconTile colors, motion, and every v1 component and prop.</div>
          </P3>
        </D3>
      </S3>
    </React.Fragment>
  );
}

/* ---------- accessibility ---------- */
function RefA11y() {
  const [focus, setFocus] = React.useState(true);
  const rules = [
    ['Focus', 'Every control shows --focus-ring on keyboard focus: a 2px white gap, then a 2px brand-600 ring. It reaches 3:1 on light, brand and navy surfaces. Never outline: none on its own.'],
    ['Keyboard', 'Every form control is a Tab stop. Checkbox, Radio and Switch wrap a real, invisible input, so Space toggles and the arrow keys move within a radio group. The FileUpload drop zone is a button: Enter or Space opens the file picker. A ListRow with onClick is a button (Enter and Space). Notch tabs are real buttons with role="tab" and aria-selected. A board’s lane row is a focusable, labelled region, so the arrow keys scroll it.'],
    ['Contrast', 'Body text ≥ 4.5:1; ink-600 and muted ink-500 pass on white, status text uses the --*-text tokens. On colored fills use the matching --text-on-* color (white on navy; ink-fixed on brand, green, orange, coral and purple) at ≥ 600 weight and ≥ 12px. Text typed in a field and its placeholder reach 4.5:1 too. On navy, small text on the raised tones takes --navy-text-muted (--navy-text-dim reaches 5.06:1 on navy-700 in this palette), and control outlines take --border-control-dark, 3:1 on all three navy tones.'],
    ['High contrast', 'In forced-colors mode the browser drops fills and shadows. Checkbox, Switch and Slider redraw themselves in system colours, focus rings become solid outlines, and icons on a filled tile use currentColor so they stay visible.'],
    ['Hit targets', '≥ 32px in dense UI, ≥ 44px on touch surfaces. The 30px controls inside rows and board cards are the one exception, for pointer-first desktop lists; give them at least 6px between targets. Icon-only controls always carry a label, and a Select without a visible label takes aria-label.'],
    ['Colour independence', 'Never encode meaning in colour alone — pair it with an icon, a status dot, or a word. A leading IconTile tells kinds apart by its icon as well as its colour. Dimming a passed date is allowed only beside the date itself, which still says when.'],
    ['Motion', 'Respect prefers-reduced-motion: loops off, entrances opacity-only, final states rendered immediately.'],
    ['Text on glass', 'Glass is chrome only. Text over 55–72% white with blur stays legible; over a data card it does not.'],
  ];
  return (
    <S3 id="a11y" eyebrow="Handoff" title="Accessibility" keywords="accessibility a11y wcag contrast focus keyboard high contrast forced colors reduced motion target size"
      rules="Grounded in WCAG 2.2. These eight rules are non-negotiable in every SaaS Pro surface — the design system is only accessible if the last component added still follows them.">
      <D3 cols="1fr 1fr" gap={12}>
        {rules.map(([t, d]) => (
          <P3 key={t} pad={16}>
            <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--ink-900)', marginBottom: 4 }}>{t}</div>
            <div style={{ fontSize: 12.5, lineHeight: 1.6, color: 'var(--ink-600)', textWrap: 'pretty' }}>{d}</div>
          </P3>
        ))}
      </D3>
      <U3 note="toggle to see what keyboard users rely on">Focus ring</U3>
      <P3 pad={18}>
        <div style={{ display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap' }}>
          <T3 label="show focus ring" value={focus} onChange={setFocus} />
          <span style={{ display: 'inline-flex', alignItems: 'center', height: 38, padding: '0 18px', borderRadius: 'min(10px, var(--radius-max))', background: 'var(--brand-500)', color: 'var(--text-on-brand)', fontSize: 13, fontWeight: 600, boxShadow: focus ? 'var(--focus-ring)' : 'none', transition: 'box-shadow var(--dur-instant)' }}>Primary</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', height: 38, padding: '0 14px', borderRadius: 'min(10px, var(--radius-max))', background: 'var(--surface-card)', border: '1px solid var(--border-default)', color: 'var(--ink-700)', fontSize: 13, fontWeight: 600, boxShadow: focus ? 'var(--focus-ring)' : 'none', transition: 'box-shadow var(--dur-instant)' }}>Input field</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 14px', borderRadius: 'var(--radius-pill)', background: 'var(--ink-050)', color: 'var(--ink-700)', fontSize: 13, fontWeight: 600, boxShadow: focus ? 'var(--focus-ring)' : 'none', transition: 'box-shadow var(--dur-instant)' }}>Filter pill</span>
          <K3>--focus-ring</K3>
        </div>
      </P3>
    </S3>
  );
}

/* ---------- token index ---------- */
const TOKEN_INDEX = [
  ['Color · brand', [['--brand-050', '#FDF2EE'], ['--brand-100', '#FAE4DB'], ['--brand-300', '#FBAA8A'], ['--brand-400', '#FE8B5B'], ['--brand-500', '#F0641E'], ['--brand-600', '#B64300'], ['--brand-700', '#A03900'], ['--blue-100', '#E3E9F1'], ['--blue-400', '#8AA5C6'], ['--blue-500', '#678AB4']]],
  ['Color · ink', [['--ink-050', '#F8F7F5'], ['--ink-100', '#F0EEEB'], ['--ink-200', '#E3DFDA'], ['--ink-300', '#C8C2B9'], ['--ink-400', '#908778'], ['--ink-500', '#635D53'], ['--ink-600', '#45413A'], ['--ink-700', '#423929'], ['--ink-800', '#2C2313'], ['--ink-900', '#171613'], ['--white', '#FFFFFF'], ['--ink-fixed', '#171613']]],
  ['Color · accent', [['--accent-coral', '#F2A08C'], ['--accent-coral-soft', '#F8E8E3'], ['--accent-green', '#9CC4A6'], ['--accent-green-soft', '#E8F2EA'], ['--accent-orange', '#E8C547'], ['--accent-orange-soft', '#F8F2DD'], ['--accent-purple', '#9A8F7E'], ['--accent-purple-soft', '#EFEAE3'], ['--accent-teal', '#D9D2C0'], ['--accent-teal-soft', '#F2EFE8']]],
  ['Color · semantic', [['--success', '#3F8855'], ['--success-soft', '#E3F4E6'], ['--warning', '#D7B431'], ['--warning-soft', '#FBF4DC'], ['--danger', '#D5493C'], ['--danger-soft', '#FBE5E1'], ['--info', '#678AB4'], ['--info-soft', '#E3E9F1'], ['--success-text', '#2E7846'], ['--warning-text', '#866D00'], ['--danger-text', '#C1362B'], ['--info-text', '#436792']]],
  ['Color · navy', [['--navy-900', '#171613'], ['--navy-800', '#26241F'], ['--navy-700', '#35322C'], ['--navy-line', 'rgba(255,255,255,0.12)'], ['--navy-text', 'rgba(255,255,255,0.92)'], ['--navy-text-dim', 'rgba(255,255,255,0.55)'], ['--navy-text-muted', 'rgba(255,255,255,0.7)']]],
  ['v2 · nested navy, tracks, stripes', [['--surface-dark-raised', 'var(--navy-800)'], ['--surface-dark-tile', 'var(--navy-700)'], ['--border-control-dark', 'rgba(255,255,255,0.45)'], ['--track-light', 'var(--ink-100)'], ['--track-dark', 'rgba(255,255,255,0.14)'], ['--stripe-brand', 'repeating-linear-gradient(-45deg, #D4500C 0 5px, #F0641E 5px 9px)'], ['--stripe-brand-dark', 'repeating-linear-gradient(-45deg, #D4500C 0 5px, #F0641E 5px 9px)'], ['--hatch-dark', 'repeating-linear-gradient(-45deg, rgba(255,255,255,0.06) 0 5px, transparent 5px 11px)']]],
  ['Gradients', [['--grad-brand', 'linear-gradient(135deg, #F0641E 0%, #F0641E 55%, #F0641E 100%)'], ['--grad-header', 'linear-gradient(90deg, #171613 0%, #171613 100%)'], ['--grad-coral', 'linear-gradient(150deg, #F2A08C 0%, #F2A08C 60%, #F2A08C 130%)'], ['--grad-green', 'linear-gradient(150deg, #9CC4A6 0%, #9CC4A6 100%)'], ['--grad-orange', 'linear-gradient(150deg, #E8C547 0%, #E8C547 100%)'], ['--grad-purple', 'linear-gradient(150deg, #9A8F7E 0%, #9A8F7E 100%)'], ['--grad-navy', 'linear-gradient(165deg, #171613 0%, #171613 100%)'], ['--grad-page', 'linear-gradient(180deg, #F3EFE6 0%, #F3EFE6 40%, #F3EFE6 100%)']]],
  ['Fills (flat by default)', [['--fill-brand', 'var(--brand-500)'], ['--fill-header', '#171613'], ['--fill-coral', 'var(--accent-coral)'], ['--fill-green', 'var(--accent-green)'], ['--fill-orange', 'var(--accent-orange)'], ['--fill-purple', 'var(--accent-purple)'], ['--fill-navy', 'var(--navy-900)'], ['--fill-danger', '#B3261E'], ['--glow-brand', '0 0 0 0 transparent'], ['--glow-coral', '0 0 0 0 transparent'], ['--glow-green', '0 0 0 0 transparent'], ['--glow-orange', '0 0 0 0 transparent'], ['--glow-purple', '0 0 0 0 transparent'], ['--glow-navy', '0 0 0 0 transparent'], ['--area-fill-top', '0.14'], ['--area-fill-bottom', '0.14'], ['--skeleton-fill', 'var(--ink-100)'], ['--skeleton-motion', 'sp-pulse 1.2s var(--ease-in-out) infinite']]], ['Aliases', [['--text-heading', 'var(--ink-900)'], ['--text-body', 'var(--ink-600)'], ['--text-muted', 'var(--ink-500)'], ['--text-on-brand', 'var(--ink-fixed)'], ['--text-on-coral', 'var(--ink-fixed)'], ['--text-on-green', 'var(--ink-fixed)'], ['--text-on-orange', 'var(--ink-fixed)'], ['--text-on-purple', 'var(--ink-fixed)'], ['--text-on-danger', '#FFFFFF'], ['--text-on-inverse', '#FFFFFF'], ['--surface-page', '#F3EFE6'], ['--surface-card', '#FBF9F4'], ['--surface-raised', '#FBF9F4'], ['--surface-sunken', 'var(--ink-050)'], ['--surface-control', '#FBF9F4'], ['--surface-inverse', 'var(--ink-900)'], ['--surface-glass', 'rgba(255,255,255,0.65)'], ['--glass-rgb', '255,255,255'], ['--surface-dark', 'var(--navy-900)'], ['--border-subtle', '#171613'], ['--border-default', '#171613'], ['--border-control', 'var(--ink-900)'], ['--border-glass', 'rgba(255,255,255,0.55)'], ['--focus-ring', '0 0 0 2px #FFFFFF, 0 0 0 4px var(--brand-600)']]],
  ['Typography', [['--font-sans', "'Plus Jakarta Sans', 'Segoe UI', system-ui, sans-serif"], ['--font-mono', "'JetBrains Mono', ui-monospace, 'SF Mono', monospace"], ['--text-2xs', '11px'], ['--text-xs', '12px'], ['--text-sm', '13px'], ['--text-md', '14px'], ['--text-lg', '16px'], ['--text-xl', '20px'], ['--text-2xl', '26px'], ['--text-3xl', '34px'], ['--text-4xl', '44px'], ['--weight-regular', '400'], ['--weight-medium', '500'], ['--weight-semibold', '600'], ['--weight-bold', '700'], ['--weight-extrabold', '800'], ['--leading-tight', '1.15'], ['--leading-snug', '1.35'], ['--leading-normal', '1.55'], ['--tracking-tight', '-0.02em'], ['--tracking-caps', '0.08em']]],
  ['Space & radius', [['--space-1', '4px'], ['--space-2', '8px'], ['--space-3', '12px'], ['--space-4', '16px'], ['--space-5', '20px'], ['--space-6', '24px'], ['--space-8', '32px'], ['--space-10', '40px'], ['--space-12', '48px'], ['--space-16', '64px'], ['--radius-xs', '0px'], ['--radius-sm', '0px'], ['--radius-md', '0px'], ['--radius-lg', '0px'], ['--radius-xl', '0px'], ['--radius-2xl', '0px'], ['--radius-pill', '0px'], ['--radius-card', 'var(--radius-xl)'], ['--radius-row', 'var(--radius-sm)'], ['--radius-notch', 'var(--radius-lg)'], ['--row-h', '40px'], ['--row-gap', '4px']]],
  ['Elevation', [['--shadow-xs', '0 0px 0px rgba(0,0,0,0)'], ['--shadow-sm', '0 0px 0px rgba(0,0,0,0)'], ['--shadow-md', '0 0px 0px rgba(0,0,0,0)'], ['--shadow-lg', '0 0px 0px rgba(0,0,0,0)'], ['--shadow-glow-brand', '0 0px 0px rgba(0,0,0,0)'], ['--shadow-glow-green', '0 0px 0px rgba(0,0,0,0)'], ['--shadow-glow-coral', '0 0px 0px rgba(0,0,0,0)'], ['--shadow-inner-glass', 'inset 0 1px 0 rgba(255,255,255,0.7)']]],
  ['Motion', [['--dur-instant', '200ms'], ['--dur-fast', '360ms'], ['--dur-base', '560ms'], ['--dur-slow', '900ms'], ['--dur-hero', '1600ms'], ['--ease-out', 'cubic-bezier(0.16, 1, 0.3, 1)'], ['--ease-in-out', 'cubic-bezier(0.65, 0, 0.35, 1)'], ['--ease-spring', 'cubic-bezier(0.34, 1.56, 0.64, 1)'], ['--ease-linear', 'linear'], ['--ease-draw', 'cubic-bezier(0, 0, 0.58, 1)'], ['--ease-enter', 'cubic-bezier(0, 0, 0.58, 1)']]],
];

function RefTokens() {
  const [q, setQ] = React.useState('');
  const groups = TOKEN_INDEX.map(([g, rows]) => [g, rows.filter(r => !q || (r[0] + r[1] + g).toLowerCase().includes(q.toLowerCase()))]).filter(([, r]) => r.length);
  const count = TOKEN_INDEX.reduce((a, [, r]) => a + r.length, 0);
  const isColor = v => /^#|^rgba?\(/.test(v);
  return (
    <S3 id="tokens" eyebrow="Handoff" title="Token Index" keywords="token index css variable custom property reference all values"
      rules={`Every custom property in styles.css, in one filterable table. ${count} tokens across colour, type, space, elevation and motion; 14 of them are new in v2 (filter for “v2”, “row” or “radius-”). Values are the light theme; the dark theme redefines some of them, listed under Color. Click a name to copy it.`}>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 14, flexWrap: 'wrap' }}>
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="Filter tokens…" style={{ ...p3, boxShadow: 'none', border: '1px solid var(--border-control)', padding: '8px 14px', borderRadius: 'var(--radius-pill)', fontFamily: 'var(--font-sans)', fontSize: 12.5, color: 'var(--ink-800)', outline: 'none', width: 220 }} />
        <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{groups.reduce((a, [, r]) => a + r.length, 0)} of {count} shown</span>
        <button onClick={() => cp3(TOKEN_INDEX.flatMap(([, rows]) => rows.map(r => `  ${r[0]}: ${r[1]};`)).join('\n'))}
          style={{ ...p3, boxShadow: 'none', cursor: 'pointer', fontFamily: 'var(--font-sans)', fontSize: 11.5, fontWeight: 600, color: 'var(--brand-600)', padding: '7px 14px', borderRadius: 'min(9px, var(--radius-max))', marginLeft: 'auto' }}>Copy all as CSS</button>
      </div>
      {groups.map(([g, rows]) => (
        <div key={g} style={{ marginBottom: 18 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 8 }}>{g}</div>
          <P3 pad={0}>
            <div style={{ padding: '2px 18px' }}>
              {rows.map(([n, v]) => (
                <div key={n} onClick={() => cp3(n)} title="Click to copy" style={{ display: 'grid', gridTemplateColumns: '24px 220px 1fr', gap: 12, padding: '7px 0', borderBottom: '1px solid var(--ink-100)', alignItems: 'center', cursor: 'pointer' }}>
                  <span style={{ width: 18, height: 18, borderRadius: 'min(5px, var(--radius-max))', border: '1px solid var(--border-subtle)', background: n === '--hatch-dark' ? 'var(--hatch-dark), var(--navy-800)' : isColor(v) || /gradient\(/.test(v) || /^var\(--(navy|ink|brand|accent)/.test(v) ? v : 'transparent' }}></span>
                  <code style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 600, color: 'var(--brand-600)' }}>{n}</code>
                  <code style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-600)', wordBreak: 'break-word' }}>{v}</code>
                </div>
              ))}
            </div>
          </P3>
        </div>
      ))}
    </S3>
  );
}

/* ---------- handoff ---------- */
const HTML_SNIP = '<link rel="stylesheet" href="styles.css">\n<script src="_ds_bundle.js"><\/script>\n<script src="ui_kits/icons.js"><\/script>\n\n<body style="background: var(--surface-page)">\n  <div id="root"></div>\n</body>';
const JSX_SNIP = 'const { KpiPanel, NotchedCard, ListRow, Badge, Button } = window.SaaSProDesignSystem_a02003;\nconst Ic = window.SPIcons;\n\n<KpiPanel items={[{ label: \'Total Revenue\', unit: \'$\', value: \'24.8K\', delta: 12.5 }, { label: \'Orders\', value: \'312\', delta: 8.2 }]} />\n\n<NotchedCard title="Recent Orders" tabs={[{ label: \'All Orders\', count: 16 }, { label: \'Pending\', count: 3 }]}>\n  <ListRow header columns="96px" title="Order"><span>Status</span></ListRow>\n  <ListRow columns="96px" title="#1234" subtitle="Maya Chen · 22 May 2026">\n    <span><Badge status="success">Completed</Badge></span>\n  </ListRow>\n</NotchedCard>';
function RefHandoff() {
  const files = [
    ['styles.css', 'Imports the four token files — the single stylesheet to link.'],
    ['tokens/colors.css · typography.css · spacing.css · motion.css', 'All 194 custom properties plus the ten sp-* keyframes. The v2 tokens sit in blocks marked “v2 (style A)”. The dark theme is the [data-theme="dark"] block at the end of colors.css and spacing.css.'],
    ['components/forms · display · feedback · navigation · charts', '55 React components, each with a .d.ts contract and a .prompt.md brief. Twelve are new in v2.'],
    ['_ds_bundle.js', 'Every component compiled into one script: window.SaaSProDesignSystem_a02003. Its __errors array must be empty.'],
    ['ui_kits/orders', 'The v2 reference page, built only from real components: grouped KPIs, notched navy card, list with detail.'],
    ['ui_kits/dashboard · analytics · customers · settings · auth', 'Rebuilt for v2: a cockpit of raised panels, a metric list with detail, rows that open in place, a settings index beside a light editor, and the glass sign-in with a navy preview.'],
    ['ui_kits/icons.js', 'The stand-in Lucide-style icon set, 38 icons — window.SPIcons.'],
    ['readme.md · DESIGN.md · MOTION.md', 'Foundations index, visual standard (v2: §8 page recipe, §9 moving a v1 page), motion standard.'],
  ];
  const checklist = [
    'Page background is --surface-page. Nothing else.',
    'Exactly one page title at 26px/800, one primary Button, one glowing element.',
    'Numbers that describe the same thing share one KpiPanel; a lone KPI with its own chart is a StatCard.',
    'The main list, table or board sits in one NotchedCard, and the page behind it is a flat color.',
    'Charts, tables, lists and boards on navy. No full dark Card inside a dark Card: raised tones only, three levels at most.',
    'Numbers tabular-nums; IDs, amounts and counts in --font-mono; dates in rows stay in Plus Jakarta Sans.',
    'Statuses are single-word Badges — never coloured text alone. Stripes are brand only, never a status.',
    'Every control shows --focus-ring; hit targets ≥ 32px (≥ 44px on touch; 30px only inside rows and board cards).',
    'One hero animation per screen; everything else fades up with a 40–60ms stagger.',
    'Accent colours only inside icon tiles, chart series, avatars and soft badges.',
  ];
  return (
    <S3 id="handoff" eyebrow="Handoff" title="Building With This System" keywords="handoff implementation developer setup install usage checklist files"
      rules="What a designer or an agent needs to build a new SaaS Pro surface without asking a question.">
      <D3 cols="1fr 1fr" gap={16}>
        <div>
          <U3 note="what lives where" >Repository map</U3>
          <P3 pad={0}>
            <div style={{ padding: '4px 18px' }}>
              {files.map(([f, d]) => (
                <div key={f} style={{ padding: '10px 0', borderBottom: '1px solid var(--ink-100)' }}>
                  <code style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 600, color: 'var(--brand-600)', wordBreak: 'break-word' }}>{f}</code>
                  <div style={{ fontSize: 12, color: 'var(--ink-500)', marginTop: 3, lineHeight: 1.5 }}>{d}</div>
                </div>
              ))}
            </div>
          </P3>
        </div>
        <div>
          <U3 note="paste this at the top of a new page">Starter</U3>
          <C3 label="HTML" src={HTML_SNIP}></C3>
          <div style={{ height: 12 }}></div>
          <C3 label="JSX" src={JSX_SNIP}></C3>
        </div>
      </D3>
      <U3 note="run through this before shipping a screen">Screen checklist</U3>
      <P3 pad={18}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px 22px' }}>
          {checklist.map(c => (
            <div key={c} style={{ display: 'flex', gap: 9, alignItems: 'flex-start' }}>
              <span style={{ display: 'grid', placeItems: 'center', width: 18, height: 18, borderRadius: 'min(5px, var(--radius-max))', background: 'var(--success-soft)', color: 'var(--success-text)', flexShrink: 0, marginTop: 1 }}>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
              </span>
              <span style={{ fontSize: 12.5, color: 'var(--ink-600)', lineHeight: 1.5, textWrap: 'pretty' }}>{c}</span>
            </div>
          ))}
        </div>
      </P3>
      <U3 note="known deviations from the source material">Substitutions</U3>
      <D3 cols="1fr 1fr" gap={12}>
        <P3 pad={16}>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--ink-900)' }}>Icons</div>
          <div style={{ fontSize: 12.5, color: 'var(--ink-600)', marginTop: 4, lineHeight: 1.6 }}>The source imagery uses bespoke 3D icons. This system substitutes a Lucide-style line set and recovers the playfulness through colored IconTiles.</div>
        </P3>
        <P3 pad={16}>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--ink-900)' }}>Logo</div>
          <div style={{ fontSize: 12.5, color: 'var(--ink-600)', marginTop: 4, lineHeight: 1.6 }}>No logo asset was provided, so the wordmark is typeset in Plus Jakarta Sans ExtraBold. Do not draw a mark.</div>
        </P3>
      </D3>
    </S3>
  );
}

Object.assign(window, { BBPatterns: { RefBrand, RefPatterns, RefA11y, RefTokens, RefHandoff } });
})();
