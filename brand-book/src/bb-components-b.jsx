// SaaS Pro Dossier Brand Book — Part 3b: Components (feedback, navigation, charts)
(function(){
const { NS: N2, Ic: I2, Section: Sec2, Sub: Sub2, Panel: Pan2, panel: pan2, Entry: Ent, Seg: Sg, Toggle: Tg, Range: Rg, Grid: Gr2, Rule: Rl2 } = window.BB;
const { Button: Btn, Card: Crd, Badge: Bdg, Avatar: Avt, IconTile: Tile,
  Alert, Toast, Modal, ProgressBar, ProgressRing, Gauge, Spinner, Skeleton,
  Tabs, Breadcrumb, Pagination, Stepper, Sidebar, Topbar, Dock, SearchInput: SI, IconButton: IB,
  Sparkline: Spk, LineChart, BarChart, DonutChart, AnimatedCounter, SegmentGauge, LinearGauge,
  SegmentBar: SegBar, TabColumns: TabCols, AvatarStack: AvStack } = N2;

const rowB = { display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' };

/* ================= FEEDBACK ================= */
function AlertEntry() {
  const [dismiss, setDismiss] = React.useState(true);
  return (
    <Ent name="Alert" file="components/feedback/Alert.jsx"
      summary="Inline band: soft semantic background, strong text, status icon. Dismissible only where the user can actually resolve the condition."
      keywords="alert banner inline notice warning error success info"
      controls={<Tg label="dismissible" value={dismiss} onChange={setDismiss} />}
      code={`<Alert status="warning" title="Payment failing"${dismiss ? '\n  onDismiss={() => hide()}' : ''}>\n  Your card expires this month.\n</Alert>`}
      props={[['status', "'success' | 'warning' | 'danger' | 'info'", "'info'"], ['title', 'string', '—'], ['children', 'React.ReactNode', '—', 'Body line below the title'], ['onDismiss', '() => void', '—', 'Shows the close affordance']]}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <Alert status="success" title="All systems operational" onDismiss={dismiss ? () => {} : undefined} />
        <Alert status="warning" title="Payment failing" onDismiss={dismiss ? () => {} : undefined}>Your card expires this month.</Alert>
        <Alert status="danger" title="Sync error" onDismiss={dismiss ? () => {} : undefined}>Retrying in 30 seconds.</Alert>
        <Alert status="info" title="Scheduled maintenance" onDismiss={dismiss ? () => {} : undefined}>Sunday 2–4 AM UTC.</Alert>
      </div>
    </Ent>
  );
}

function ToastEntry() {
  const [p, setP] = React.useState(72);
  const [status, setStatus] = React.useState('success');
  React.useEffect(() => { const t = setInterval(() => setP(v => (v <= 0 ? 100 : v - 1)), 80); return () => clearInterval(t); }, []);
  return (
    <Ent name="Toast" file="components/feedback/Toast.jsx"
      summary="Glass card with a coloured icon tile. Stacks bottom-right with 8px gaps, rises in from +12px on --ease-enter, auto-dismisses at 5s with a linear countdown bar."
      keywords="toast notification snackbar transient message"
      controls={<Sg label="status" value={status} options={['success', 'warning', 'danger', 'info', 'brand']} onChange={setStatus} />}
      code={`<Toast status="${status}" title="Report exported"\n  message="Q2-revenue.csv is ready."\n  progress={countdown} onDismiss={() => pop()} />`}
      props={[['status', "'success' | 'warning' | 'danger' | 'info' | 'brand'", "'success'"], ['title', 'string', '—', 'Required'], ['message', 'string', '—'], ['progress', 'number', '—', '0–100 countdown bar width'], ['onDismiss', '() => void', '—']]}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'flex-start' }}>
        <Toast status={status} title="Report exported" message="Q2-revenue.csv is ready." progress={p} onDismiss={() => {}} />
        <Toast status="info" title="3 new orders" message="Since you last checked." progress={Math.max(0, p - 22)} />
      </div>
    </Ent>
  );
}

function ModalEntry() {
  const [open, setOpen] = React.useState(false);
  const [width, setWidth] = React.useState(460);
  return (
    <Ent name="Modal" file="components/feedback/Modal.jsx"
      summary="Centred dialog over a rgba(23,22,19,.45) scrim with 6px blur. Radius 24px, scales in on --ease-enter. Title states the consequence; the destructive action is the right-most button."
      keywords="modal dialog overlay confirm scrim popup"
      controls={<Rg label="width" value={width} min={360} max={720} step={20} onChange={setWidth} unit="px" />}
      code={`<Modal open={open} title="Delete order #1234?" width={${width}}\n  onClose={() => setOpen(false)}\n  footer={<>\n    <Button variant="outline" onClick={close}>Cancel</Button>\n    <Button variant="danger" onClick={del}>Delete order</Button>\n  </>}>\n  This permanently removes the order and its refund history.\n</Modal>`}
      props={[['open', 'boolean', '—', 'Required'], ['title', 'string', '—'], ['onClose', '() => void', '—', 'Scrim click + Esc'], ['footer', 'React.ReactNode', '—', 'Actions, right-aligned'], ['width', 'number', '460'], ['children', 'React.ReactNode', '—']]}>
      <div style={rowB}>
        <Btn variant="outline" onClick={() => setOpen(true)}>Open modal</Btn>
        <span style={{ fontSize: 12, color: 'var(--ink-500)' }}>Scrim blurs the page behind; Esc and scrim click both close.</span>
      </div>
      <Modal open={open} title="Delete order #1234?" width={width} onClose={() => setOpen(false)}
        footer={<React.Fragment><Btn variant="outline" onClick={() => setOpen(false)}>Cancel</Btn><Btn variant="danger" onClick={() => setOpen(false)}>Delete order</Btn></React.Fragment>}>
        This permanently removes the order and its refund history. This can't be undone.
      </Modal>
    </Ent>
  );
}

function ProgressEntry() {
  const [v, setV] = React.useState(68);
  const [color, setColor] = React.useState('brand');
  return (
    <Ent name="ProgressBar · ProgressRing" file="components/feedback/" wide
      summary="Bar for horizontal capacity and upload; ring for goal completion with the percentage in the centre. Both fill with a solid color and animate over --dur-slow / --dur-hero."
      keywords="progress bar ring loading percent completion goal"
      controls={<React.Fragment><Rg label="value" value={v} min={0} max={100} onChange={setV} unit="%" /><Sg label="color" value={color} options={['brand', 'green', 'coral', 'orange', 'purple']} onChange={setColor} /></React.Fragment>}
      code={`<ProgressBar label="Storage used" value={${v}} color="${color}" height={8} />\n<ProgressRing value={${v}} label="of $50K" size={96} stroke={9} />`}
      props={[['ProgressBar', 'value, max=100, label, showValue=true, color, height=8'], ['ProgressRing', 'value, max=100, size=96, stroke=9, color, track, label, children']]}>
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 24, alignItems: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <ProgressBar label="Storage used" value={v} color={color} />
          <ProgressBar label="Monthly quota" value={Math.min(100, v + 18)} color="green" />
          <ProgressBar label="API budget" value={Math.max(0, v - 30)} color="coral" height={6} />
        </div>
        <div style={{ display: 'flex', gap: 20, justifyContent: 'center' }}>
          <ProgressRing value={v} label="of $50K" size={96} />
          <ProgressRing value={Math.max(0, 100 - v)} label="remaining" size={96} color="var(--accent-purple)" />
        </div>
      </div>
    </Ent>
  );
}

function GaugeEntry() {
  const [v, setV] = React.useState(78);
  return (
    <Ent name="Gauge · SegmentGauge · LinearGauge" file="components/feedback + charts" wide
      summary="Three dial treatments. Gauge is a smooth 270° arc that colours itself red/amber/green by value. SegmentGauge lights ticks in a staggered sweep. LinearGauge is a horizontal band with a needle that slides to the value on mount."
      keywords="gauge dial meter arc needle zones health cpu load"
      controls={<Rg label="value" value={v} min={0} max={100} onChange={setV} unit="%" />}
      code={`<Gauge value={${v}} label="Server" size={112} />\n<SegmentGauge value={${v}} label="8 cores" size={118} color="var(--accent-purple)" />\n<LinearGauge label="API p95" value={${v}} />`}
      props={[['Gauge', 'value, max=100, size=112, stroke, label, unit, color'], ['SegmentGauge', 'value, max=100, size=118, segments=40, label, unit, color'], ['LinearGauge', 'value, max=100, label, unit, height, zones: [{to,color}]']]}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1.3fr', gap: 20, alignItems: 'center' }}>
        <div style={{ display: 'grid', placeItems: 'center' }}><Gauge value={v} label="Server health" size={118} /></div>
        <div style={{ display: 'grid', placeItems: 'center' }}><SegmentGauge value={v} label="8 cores" size={118} color="var(--accent-purple)" /></div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <LinearGauge label="API p95" value={v} />
          <LinearGauge label="Error budget" value={Math.max(0, 100 - v)} />
        </div>
      </div>
    </Ent>
  );
}

function LoadingEntry() {
  const [variant, setVariant] = React.useState('ring');
  return (
    <Ent name="Spinner · Skeleton" file="components/feedback/" wide
      summary="Spinner for actions under a second's uncertainty; Skeleton for content whose shape is known. Skeletons pulse at 1.2s and match the real layout, never a generic grey box."
      keywords="spinner loader loading skeleton shimmer placeholder busy"
      controls={<Sg label="variant" value={variant} options={['ring', 'dots', 'bars']} onChange={setVariant} />}
      code={`<Spinner variant="${variant}" size={22} color="var(--brand-500)" />\n\n<Skeleton circle height={38} />\n<Skeleton width="55%" height={12} radius={6} />`}
      props={[['Spinner', "size=22, variant: 'ring' | 'dots' | 'bars', color"], ['Skeleton', 'width, height, radius=8, circle']]}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 24, alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: 26, alignItems: 'center' }}>
          <Spinner variant={variant} />
          <Spinner variant={variant} size={30} color="var(--success)" />
          <Spinner variant={variant} size={16} color="var(--danger)" />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <Skeleton circle height={38} />
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}><Skeleton height={11} /><Skeleton width="55%" height={11} /></div>
          </div>
          <Skeleton height={54} radius={12} />
        </div>
      </div>
    </Ent>
  );
}

/* ================= NAVIGATION ================= */
function TabsEntry() {
  const [variant, setVariant] = React.useState('pills');
  return (
    <Ent name="Tabs · Breadcrumb · Pagination" file="components/navigation/" wide
      summary="Tabs default to the underline variant inside cards and the pills segmented control in toolbars. In v2, the filter or view tabs above a page’s main list move into the notch of its NotchedCard. Breadcrumb separators are ink-300 with the current crumb at ink-800/600. Pagination fills the active page with brand-500."
      keywords="tabs breadcrumb pagination segmented navigation switcher pages"
      controls={<Sg label="tabs variant" value={variant} options={['underline', 'pills']} onChange={setVariant} />}
      code={`<Tabs tabs={['Overview','Orders','Refunds']} variant="${variant}" onChange={setTab} />\n<Breadcrumb items={['Dashboard','Orders','#1234']} />\n<Pagination page={3} pages={12} onChange={setPage} />`}
      props={[['Tabs', "tabs: string[], value, defaultValue, variant: 'underline' | 'pills', onChange"], ['Breadcrumb', 'items: Array<string | {label, href}>'], ['Pagination', 'page=1, pages=1, onChange']]}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <Tabs tabs={['Overview', 'Orders', 'Refunds', 'Customers']} variant={variant} />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 14 }}>
          <Breadcrumb items={['Dashboard', 'Orders', '#1234']} />
          <Pagination page={3} pages={12} />
        </div>
      </div>
    </Ent>
  );
}

function StepperEntry() {
  const [cur, setCur] = React.useState(2);
  return (
    <Ent name="Stepper" file="components/navigation/Stepper.jsx"
      summary="Horizontal wizard. Completed steps collapse to a check, the current step is a brand-500 dot, upcoming steps stay ink-300. Used in onboarding and checkout flows."
      keywords="stepper wizard steps progress onboarding checkout flow"
      controls={<Rg label="current" value={cur} min={0} max={3} onChange={setCur} />}
      code={`<Stepper steps={['Account','Plan','Billing','Done']} current={${cur}} />`}
      props={[['steps', 'string[]', '—', 'Required'], ['current', 'number', '0', '0-based index of the active step']]}>
      <Stepper steps={['Account', 'Plan', 'Billing', 'Done']} current={cur} />
    </Ent>
  );
}

function DockEntry() {
  const [active, setActive] = React.useState('Home');
  return (
    <Ent name="Dock" file="components/navigation/Dock.jsx"
      summary="Floating glass pill of solid color tiles with spring hover. Mobile navigation and quick actions only — never the primary desktop nav."
      keywords="dock floating glass quick actions mobile nav bar"
      code={`<Dock active={active} onSelect={setActive} items={[\n  { label: 'Home', icon: Ic.home(20) },\n  { label: 'Stats', icon: Ic.chart(20) },\n  { label: 'Products', icon: Ic.box(20) },\n]} />`}
      props={[['items', 'DockItem[]', '—', '{ label, icon?, gradient? }'], ['active', 'string', '—', 'Matches an item label'], ['onSelect', '(label: string) => void', '—']]}>
      <div style={{ display: 'grid', placeItems: 'center', padding: '10px 0' }}>
        <Dock active={active} onSelect={setActive} items={[{ label: 'Home', icon: I2.home(20) }, { label: 'Stats', icon: I2.chart(20) }, { label: 'Products', icon: I2.box(20) }, { label: 'Team', icon: I2.users(20) }, { label: 'Settings', icon: I2.gear(20) }]} />
      </div>
    </Ent>
  );
}

function ShellEntry() {
  const [active, setActive] = React.useState('Dashboard');
  return (
    <Ent name="Sidebar · Topbar" file="components/navigation/" wide
      summary="The app chrome. Sidebar is 260px of glass with the active route as a solid brand-500 pill (gradient pill plus glow only when the design calls for it); Topbar is solid brand-500 by default (brand gradient only when the design calls for it) with the wordmark left, glass search centre, actions right."
      keywords="sidebar topbar navigation shell chrome app header rail"
      code={`<Topbar brand="SaaSPro"\n  center={<SearchInput glass placeholder="Search…" />}\n  right={<><IconButton variant="glass" label="Alerts">{Ic.bell(17)}</IconButton>\n         <Avatar name="John Doe" size={32} ring /></>} />\n\n<Sidebar active={active} onSelect={setActive} items={[\n  { label: 'Dashboard', icon: Ic.home(19) },\n  { label: 'Orders', icon: Ic.orders(19), badge: 12 },\n]} />`}
      props={[['Topbar', 'brand, center, right'], ['Sidebar', 'items: SidebarItem[], active, onSelect, footer, width=260'], ['SidebarItem', '{ label, icon?, badge? }']]}>
      <div style={{ border: '1px solid var(--border-subtle)', borderRadius: 'min(14px, var(--radius-max))', overflow: 'hidden', background: 'var(--surface-page)' }}>
        <Topbar brand="SaaSPro" center={<SI glass placeholder="Search orders, customers…" />} right={<React.Fragment><IB variant="glass" label="Alerts">{I2.bell(17)}</IB><Avt name="John Doe" size={32} ring /></React.Fragment>} />
        <div style={{ display: 'flex', height: 250, overflow: 'hidden' }}>
          <Sidebar active={active} onSelect={setActive} width={210}
            items={[{ label: 'Dashboard', icon: I2.home(19) }, { label: 'Analytics', icon: I2.chart(19) }, { label: 'Orders', icon: I2.orders(19), badge: 12 }, { label: 'Customers', icon: I2.users(19) }, { label: 'Settings', icon: I2.gear(19) }]} />
          <div style={{ flex: 1, padding: 18, minWidth: 0 }}>
            <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--ink-900)' }}>{active}</div>
            <div style={{ fontSize: 12.5, color: 'var(--ink-500)', marginTop: 4 }}>Pick a route — the active pill fills with brand-500.</div>
          </div>
        </div>
      </div>
    </Ent>
  );
}

/* ================= CHARTS ================= */
function LineChartEntry() {
  const [highlight, setHighlight] = React.useState(3);
  const [dark, setDark] = React.useState(true);
  return (
    <Ent name="LineChart" file="components/charts/LineChart.jsx" wide dark={dark}
      summary="Area line with a draw-in animation over --dur-hero and an optional highlighted point with a value tag. Dense charts like this one live on a dark card; axis labels are 10–11px mono."
      keywords="line chart area graph trend revenue timeseries draw"
      controls={<React.Fragment><Rg label="highlight" value={highlight} min={0} max={7} onChange={setHighlight} /><Tg label="dark" value={dark} onChange={setDark} /></React.Fragment>}
      code={`<Card title="Revenue Overview" dark>\n  <LineChart dark data={[2000,3400,2800,4560,4000,5600,5200,6400]}\n    labels={['May 1','May 8','May 15','May 22','May 29']}\n    highlight={${highlight}} width={560} height={210}\n    yFormat={v => '$' + Math.round(v/1000) + 'K'} />\n</Card>`}
      props={[['data', 'number[]', '—', 'Required'], ['labels', 'string[]', '—', 'X axis ticks'], ['width / height', 'number', '560 / 210'], ['color', 'string', 'var(--brand-500)'], ['dark', 'boolean', 'false', 'Dark-card gridlines and labels'], ['yFormat', '(v: number) => string', '—'], ['highlight', 'number', '—', 'Index to mark with a dot + value tag']]}>
      <Crd title="Revenue Overview" dark={dark} action={<span style={{ fontSize: 11.5, color: dark ? 'var(--navy-text-dim)' : 'var(--text-muted)' }}>Last 8 weeks</span>}>
        <LineChart dark={dark} data={[2000, 3400, 2800, 4560, 4000, 5600, 5200, 6400]} labels={['May 1', 'May 8', 'May 15', 'May 22', 'May 29']} highlight={highlight} width={560} height={200} yFormat={v => '$' + Math.round(v / 1000) + 'K'} style={{ width: '100%' }} />
      </Crd>
    </Ent>
  );
}

function BarDonutEntry() {
  const [rounded, setRounded] = React.useState(6);
  return (
    <Ent name="BarChart · DonutChart · Sparkline" file="components/charts/" wide
      summary="Bars grow from the baseline with a 50ms stagger and the max bar is emphasised. Donut carries a centre stat and a dot legend. Sparkline is the inline trend that lives in the footer of a StatCard."
      keywords="bar chart donut pie sparkline series legend distribution"
      controls={<Rg label="bar radius" value={rounded} min={0} max={12} onChange={setRounded} unit="px" />}
      code={`<BarChart data={[12,18,9,22,30,26,34]} labels={['M','T','W','T','F','S','S']}\n  rounded={${rounded}} highlightMax width={240} height={130} />\n\n<DonutChart dark size={140} centerValue="75%" centerLabel="Direct"\n  segments={[{label:'Direct',value:50},{label:'Organic',value:30},\n             {label:'Referral',value:15},{label:'Social',value:5}]} />\n\n<Sparkline data={[4,6,5,8,7,10,9,12]} width={200} height={44} fill />`}
      props={[['BarChart', 'data, labels, width, height, color, dark, rounded=6, highlightMax'], ['DonutChart', 'segments: {label,value,color}[], size=140, stroke, dark, centerLabel, centerValue, legend=true'], ['Sparkline', 'data, width=200, height=44, color, fill=true, animate=true']]}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
        <Crd title="Weekly Orders"><BarChart data={[12, 18, 9, 22, 30, 26, 34]} labels={['M', 'T', 'W', 'T', 'F', 'S', 'S']} rounded={rounded} highlightMax width={230} height={130} style={{ width: '100%' }} /></Crd>
        <Crd title="Traffic Sources" dark><DonutChart dark size={130} centerValue="75%" segments={[{ label: 'Direct', value: 50 }, { label: 'Organic', value: 30 }, { label: 'Referral', value: 15 }, { label: 'Social', value: 5 }]} /></Crd>
        <Crd title="Trend">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <Spk data={[4, 6, 5, 8, 7, 10, 9, 12]} width={210} height={48} style={{ width: '100%' }} />
            <Spk data={[12, 9, 11, 7, 8, 5, 6, 4]} color="var(--danger)" width={210} height={48} style={{ width: '100%' }} />
          </div>
        </Crd>
      </div>
    </Ent>
  );
}

function CounterEntry() {
  const [value, setValue] = React.useState(24.8);
  return (
    <Ent name="AnimatedCounter" file="components/charts/AnimatedCounter.jsx"
      summary="Counts up on ease-out cubic over --dur-hero. One per screen — it is the hero animation. Renders its final value immediately under prefers-reduced-motion."
      keywords="counter count up number animation kpi hero"
      controls={<Rg label="value" value={value} min={0} max={100} step={0.1} onChange={setValue} />}
      code={`<AnimatedCounter value={${value}} decimals={1} prefix="$" suffix="K" />`}
      props={[['value', 'number', '—', 'Required'], ['duration', 'number', '--dur-hero', 'Milliseconds. Defaults to the --dur-hero token'], ['prefix / suffix', 'string', '—'], ['decimals', 'number', '0']]}>
      <div style={{ display: 'flex', gap: 34, alignItems: 'baseline', flexWrap: 'wrap' }}>
        <div style={{ fontSize: 44, fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--ink-900)', fontVariantNumeric: 'tabular-nums' }}>
          <AnimatedCounter key={value} value={value} decimals={1} prefix="$" suffix="K" />
        </div>
        <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--brand-600)', fontVariantNumeric: 'tabular-nums' }}>
          <AnimatedCounter key={'b' + value} value={Math.round(value * 50)} />
        </div>
      </div>
    </Ent>
  );
}

function SegmentBarEntry() {
  const [pct, setPct] = React.useState(75);
  const [dark, setDark] = React.useState(false);
  const [who, setWho] = React.useState(true);
  const [note, setNote] = React.useState(false);
  const [dates, setDates] = React.useState(false);
  const ring = dark ? 'var(--navy-900)' : '#fff';
  const keyDates = [['Invoice sent', '12 May 2026', 100], ['Payment due', '20 May 2026', pct], ['Renewal', '1 Jun 2026', 40], ['Review', '15 Jun 2026', 10]];
  const weeks = [['Week 1', '$9.4K', pct, [{ name: 'Maya Chen', color: 'coral' }, { name: 'Luis Ortega', color: 'green' }, { name: 'Sam Whitaker', color: 'purple' }]], ['Week 2', '$8.1K', 65, [{ name: 'Priya Nair', color: 'orange' }, { name: 'Tess Albright', color: 'teal' }]], ['Week 3', '$6.9K', 55, [{ name: 'Eli Vance', color: 'green' }, { name: 'John Doe' }]], ['Week 4', '$0.4K', 3, [{ name: 'Priya Nair', color: 'orange' }]]];
  const grid = (
    <div>
      <div style={{ fontSize: 13, fontWeight: 700, color: dark ? '#fff' : 'var(--ink-900)', marginBottom: 14 }}>{dates ? 'Key Dates' : 'Monthly Goal'} <span style={{ fontWeight: 500, fontSize: 12, color: dark ? 'var(--navy-text-dim)' : 'var(--text-muted)' }}>{dates ? '· how much of the wait for each date is over' : '· share of $12.5K a week'}</span></div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 14 }}>
        {dates ? keyDates.map(([l, v, p]) => (
          <SegBar key={l} dark={dark} date label={l} value={v} percent={p} note={note ? Math.round(p) + '% of the wait' : undefined} />
        )) : weeks.map(([l, v, p, people]) => (
          <SegBar key={l} dark={dark} label={l} value={v} percent={p} note={note ? Math.round(p) + '% of target' : undefined}>
            {who ? <AvStack people={people} ringColor={ring} /> : null}
          </SegBar>
        ))}
      </div>
    </div>
  );
  return (
    <Ent name="SegmentBar" file="components/charts/SegmentBar.jsx" wide dark={dark}
      summary="v2. A label, a value and a striped brand fill. Use a grid of them for a timeline (weeks, key dates) or a split (by kind). Say what 100% means in the label or the heading above. Stripes are brand only: never recolor a bar by status, pair it with a Badge for that. The value is mono, which is right for counts and amounts; pass date when the value is a date, so it stays in Plus Jakarta Sans. On navy it takes lighter stripes on a white-alpha track. bare draws only the bar, with no label line, so it fits a ListRow cell; put its number beside it in mono."
      keywords="segment bar striped stripe progress share split timeline week v2"
      controls={<React.Fragment><Rg label="percent" value={pct} min={0} max={100} onChange={setPct} unit="%" /><Tg label="date values" value={dates} onChange={setDates} /><Tg label="dark" value={dark} onChange={setDark} /><Tg label="avatar stack" value={who} onChange={setWho} /><Tg label="note" value={note} onChange={setNote} /></React.Fragment>}
      code={dates
        ? `<SegmentBar${dark ? ' dark' : ''} date label="Payment due" value="20 May 2026" percent={${pct}}${note ? ' note="' + pct + '% of the wait"' : ''} />`
        : `<SegmentBar${dark ? ' dark' : ''} label="Week 1" value="$9.4K" percent={${pct}}${note ? ' note="' + pct + '% of target"' : ''}${who ? '>\n  <AvatarStack people={[{ name: \'Maya Chen\', color: \'coral\' }, …]}' + (dark ? ' ringColor="var(--navy-900)"' : '') + ' />\n</SegmentBar>' : ' />'}`}
      props={[['label', 'string', '—', 'Required'], ['value', 'string | number', '—', 'Text at the right: a count, an amount or a date. Mono unless date is on'], ['date', 'boolean', 'false', 'The value is a date: Plus Jakarta Sans with tabular-nums instead of mono'], ['bare', 'boolean', 'false', 'Only the bar, no label line: for a cell in a ListRow. label and value are still read out'], ['percent', 'number', '0', 'Fill, 0 to 100'], ['note', 'string', '—', 'Helper line under the bar'], ['dark', 'boolean', 'false', 'For navy cards'], ['height', 'number', '10'], ['children', 'React.ReactNode', '—', 'Shown under the bar, e.g. an AvatarStack']]}>
      {dark ? grid : <Crd>{grid}</Crd>}
    </Ent>
  );
}

function TabColumnsEntry() {
  const [n, setN] = React.useState(4);
  const [active, setActive] = React.useState('max');
  const [dark, setDark] = React.useState(false);
  const all = [['Direct', 50], ['Organic', 30], ['Referral', 15], ['Social', 5], ['Email', 22], ['Partner', 12], ['Ads', 9]];
  const items = all.slice(0, n).map(([label, value]) => ({ label, value, display: value + '%' }));
  const chart = <TabCols dark={dark} active={active === 'max' ? 'max' : active === 'none' ? 'none' : 0} items={items} minHeight={62} maxHeight={150} style={{ paddingTop: 16 }} />;
  return (
    <Ent name="TabColumns" file="components/charts/TabColumns.jsx" wide dark={dark}
      summary="v2. Chunky rounded-top columns for 3–7 ordered categories with short names. The number sits on top of each column because heights are not zero-based. One column is brand-filled, the largest by default. Long names or more than 7 categories: use horizontal bars in a dark card instead."
      keywords="tab columns chart bars categories stage channel share v2"
      controls={<React.Fragment><Rg label="columns" value={n} min={3} max={7} onChange={setN} /><Sg label="active" value={active} options={['max', 'first', 'none']} onChange={setActive} /><Tg label="dark" value={dark} onChange={setDark} /></React.Fragment>}
      code={`<Card padding={22} style={{ paddingBottom: 0, overflow: 'hidden' }}>\n  <TabColumns${dark ? ' dark' : ''} active=${active === 'max' ? '"max"' : active === 'none' ? '"none"' : '{0}'} minHeight={62} maxHeight={150}\n    items={[\n      { label: 'Direct', value: 50, display: '50%' },\n      { label: 'Organic', value: 30, display: '30%' },\n      …\n    ]} />\n</Card>`}
      props={[['items', 'TabColumnItem[]', '—', '{ label, value, display?, href? } — 3 to 7 of them'], ['active', "number | 'max' | 'none'", "'max'", 'Index of the brand-filled column'], ['minHeight / maxHeight', 'number', '96 / 166', 'Column height at 0 and at the largest value'], ['dark', 'boolean', 'false'], ['onSelect', '(item, index) => void', '—', 'Makes the columns buttons']]}>
      {dark ? <div style={{ padding: '0 4px' }}><div style={{ fontSize: 13, fontWeight: 600, color: 'var(--navy-text-dim)' }}>Revenue by Channel</div>{chart}</div> : (
        <Crd padding={22} style={{ paddingBottom: 0, overflow: 'hidden' }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-muted)' }}>Revenue by Channel</div>
          <div style={{ display: 'flex', alignItems: 'baseline', marginTop: 4, fontSize: 32, fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--ink-900)', lineHeight: 1.1 }}>
            <span style={{ fontSize: '0.58em', fontWeight: 500, letterSpacing: 0, color: 'var(--text-muted)', marginRight: 3 }}>$</span>24.8K
          </div>
          {chart}
        </Crd>
      )}
    </Ent>
  );
}

function RefFeedbackNavCharts() {
  return (
    <React.Fragment>
      <Sec2 id="feedback" eyebrow="Components" title="Feedback &amp; Status" keywords="alert toast modal progress gauge spinner skeleton loading feedback"
        rules="Say what happened, then what to do about it. Alerts persist inline, toasts are transient and stack bottom-right, modals interrupt only for consequences. Loading state always matches the shape of the content it replaces.">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(430px, 1fr))', gap: 18 }}>
          <AlertEntry /><ToastEntry /><ModalEntry /><ProgressEntry /><GaugeEntry /><LoadingEntry />
        </div>
        <Gr2 cols="1fr 1fr" gap={12} style={{ marginTop: 18 }}>
          <Rl2 good title="Skeletons that match the layout">An avatar circle plus two text lines tells the user what is coming. Pulse at 1.2s.</Rl2>
          <Rl2 title="A modal for information">Modals interrupt. If nothing is being confirmed or destroyed, use an Alert or a Toast.</Rl2>
        </Gr2>
      </Sec2>

      <Sec2 id="nav" eyebrow="Components" title="Navigation" keywords="tabs breadcrumb pagination stepper sidebar topbar dock wayfinding"
        rules="One active state per navigation surface, and it is always the brand color: solid brand-500 by default, the brand gradient only when the design calls for it. The sidebar owns the route, tabs own the view within a route, and breadcrumbs own the path back.">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(430px, 1fr))', gap: 18 }}>
          <ShellEntry /><TabsEntry /><StepperEntry /><DockEntry />
        </div>
      </Sec2>

      <Sec2 id="charts" eyebrow="Components" title="Charts &amp; Data Visualisation" keywords="chart graph line bar donut sparkline gauge counter analytics data viz"
        rules="The product is analytics, so charts are first-class. Series colours come from the accent set, axis labels are 10–11px mono, and dense charts sit on a dark navy card; gauges, rings, sparklines, SegmentBars and TabColumns may sit on light. Teal, coral, orange and green only reach 3:1 on navy, so on a light card use brand, blue-500, purple, success or danger. Lines draw over --dur-hero, bars grow over --dur-slow with a 50ms stagger, rings sweep over 1600ms — but only one of them per screen.">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(430px, 1fr))', gap: 18 }}>
          <LineChartEntry /><BarDonutEntry /><SegmentBarEntry /><TabColumnsEntry /><CounterEntry />
        </div>
        <Gr2 cols="1fr 1fr" gap={12} style={{ marginTop: 18 }}>
          <Rl2 good title="One hero animation per screen">If the KPI counts up, the chart renders drawn. If the chart draws, the KPI is static.</Rl2>
          <Rl2 title="Rainbow series without meaning">Accent colours identify series consistently across a screen — the same category keeps the same colour everywhere.</Rl2>
          <Rl2 good title="TabColumns for a few ordered categories">Three to seven short names, the number on top of each column, one column in brand.</Rl2>
          <Rl2 title="A SegmentBar recoloured by status">Stripes are brand only and mean share or progress. Put the status in a Badge beside it.</Rl2>
        </Gr2>
      </Sec2>
    </React.Fragment>
  );
}

Object.assign(window, { BBComponentsB: { RefFeedbackNavCharts } });
})();
