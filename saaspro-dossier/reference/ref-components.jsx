// SaaS Pro Dossier Reference Sheet — component gallery with canonical usage rules
const NSc = window['SaaSProDesignSystem_a02003'];
const { Button, IconButton, Input, Textarea, Select, Checkbox, Radio, Switch, Slider, FileUpload, SearchInput,
  Card, GlassPanel, IconTile, StatCard, Badge, Pill, Avatar, Tooltip, Table, EmptyState,
  Alert, Toast, Modal, ProgressBar, ProgressRing, Gauge, Spinner, Skeleton,
  Tabs, Breadcrumb, Pagination, Stepper, Sidebar, Topbar, Dock,
  Sparkline, LineChart, BarChart, DonutChart, AnimatedCounter, SegmentGauge, LinearGauge,
  KpiPanel, NotchedCard, ListRow, DetailPanel, Tile, AvatarStack, BoardLane, BoardCard, SegmentBar, TabColumns, RaisedPanel, Stat } = NSc;
const Ic = window.SPIcons;
const Section = window.RefSection;

/* ---- v2 (style A): the list, detail and board card ---- */
const monoNum = { fontFamily: 'var(--font-mono)', fontVariantNumeric: 'tabular-nums' };
const V2_ORDERS = [
  { id: '#1234', who: 'Maya Chen', role: 'Product Lead', co: 'Brightwave', date: '22 May 2026', st: 'success', s: 'Completed', amt: '299.00', color: 'coral' },
  { id: '#1233', who: 'Luis Ortega', role: 'Founder', co: 'Fieldnote', date: '21 May 2026', st: 'success', s: 'Completed', amt: '149.00', color: 'green' },
  { id: '#1232', who: 'Priya Nair', role: 'Head of Operations', co: 'Northwind Labs', date: '20 May 2026', st: 'warning', s: 'Pending', amt: '99.00', color: 'orange' },
  { id: '#1231', who: 'Sam Whitaker', role: 'Analyst', co: 'Kestrel Data', date: '19 May 2026', st: 'success', s: 'Completed', amt: '199.00', color: 'purple' },
  { id: '#1230', who: 'Tess Albright', role: 'Engineer', co: 'Loomstack', date: '18 May 2026', st: 'danger', s: 'Failed', amt: '58.00', color: 'brand' },
];
const V2_ITEMS = [['purple', 'box', '49.00', 'SaaS UI Kit'], ['orange', 'trend', '30.00', 'Analytics Plus'], ['green', 'cloud', '20.00', 'Cloud Storage']];

function RefDataCard() {
  const [sel, setSel] = React.useState(2);
  const [view, setView] = React.useState('List');
  const o = V2_ORDERS[sel];
  const date = { fontVariantNumeric: 'tabular-nums', fontWeight: 600, color: '#fff' };
  const move = <React.Fragment><Select dark compact options={['Move to Completed', 'Move to Failed']} style={{ flex: 1, minWidth: 0 }} aria-label="Move order" /><IconButton variant="dark" size="sm" label="Move">{Ic.arrowRight(14)}</IconButton></React.Fragment>;
  return (
    <NotchedCard title="Recent Orders" notchX={200} value={view} onChange={setView}
      tabs={[{ label: 'List', icon: Ic.list(15) }, { label: 'Board', icon: Ic.columns(15) }]}
      action={<span style={{ display: 'flex', gap: 8 }}>
        <IconButton variant="dark" size="sm" label="Export orders">{Ic.download(15)}</IconButton>
        <IconButton variant="dark" size="sm" label="More actions">{Ic.dots(15)}</IconButton>
      </span>}>
      {view === 'List' ? (
        <div style={{ display: 'grid', gridTemplateColumns: '56fr 44fr', gap: 18, alignItems: 'start' }}>
          <div>
            <ListRow header columns="92px 76px" title="Order"><span>Status</span><span style={{ textAlign: 'right' }}>Amount</span></ListRow>
            {V2_ORDERS.map((r, i) => (
              <ListRow key={r.id} columns="92px 76px" selected={i === sel} onClick={() => setSel(i)}
                leading={<Avatar name={r.who} size={28} color={r.color} />}
                title={<span style={monoNum}>{r.id}</span>} subtitle={r.who + ' · ' + r.date}>
                <span><Badge status={r.st}>{r.s}</Badge></span>
                <span style={{ ...monoNum, fontWeight: 600, textAlign: 'right' }}>${r.amt}</span>
              </ListRow>
            ))}
          </div>
          <DetailPanel overline="Order details" title={<span style={monoNum}>{o.id}</span>}
            meta={<React.Fragment><Badge status={o.st}>{o.s}</Badge><span>{o.co} · {o.who}, {o.role}</span></React.Fragment>}
            footer={<React.Fragment>
              <span>Balance due <b style={{ ...monoNum, color: '#fff', marginLeft: 6 }}>${o.amt}</b></span>
              <span style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <IconButton variant="dark" size="sm" label="Copy payment link">{Ic.link(15)}</IconButton>
                <Button size="sm" variant="outline" icon={Ic.mail(14)}>Send reminder</Button>
              </span>
            </React.Fragment>}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 8 }}>
              {V2_ITEMS.map(([col, icon, amt, name]) => (
                <Tile key={name} label={name} icon={<IconTile color={col} size={26}>{Ic[icon](12)}</IconTile>} value={'$' + amt} mono />
              ))}
              <Tile empty label="Add item" icon={Ic.plus(14)} />
            </div>
            <SegmentBar dark date label="Payment due" value={o.date} percent={73} style={{ padding: '0 6px' }} />
          </DetailPanel>
        </div>
      ) : (
        <div tabIndex={0} role="region" aria-label="Orders board, scrolls sideways" style={{ display: 'flex', alignItems: 'flex-start', gap: 10, overflowX: 'auto', paddingBottom: 12 }}>
          <BoardLane title="Pending" count={3} more={1}>
            <BoardCard title="Northwind Labs · #1232" meta={<React.Fragment><span>Due</span><span style={date}>20 May 2026</span><Badge status="warning" dot>in 2 days</Badge></React.Fragment>} footer={move} />
            <BoardCard title="Harbor & Pine · #1229" meta={<React.Fragment><span>Due</span><span style={date}>24 May 2026</span></React.Fragment>} />
          </BoardLane>
          <BoardLane title="Completed" count={12} more={10}>
            <BoardCard title="Brightwave · #1234" meta={<React.Fragment><span>Paid</span><span style={date}>22 May 2026</span></React.Fragment>} />
            <BoardCard title="Fieldnote · #1233" meta={<React.Fragment><span>Paid</span><span style={date}>21 May 2026</span></React.Fragment>} />
          </BoardLane>
          <BoardLane title="Failed" count={1}>
            <BoardCard title="Loomstack · #1230" meta={<React.Fragment><span>Declined</span><span style={date}>18 May 2026</span><Badge status="danger">Failed</Badge></React.Fragment>} footer={move} />
          </BoardLane>
          <BoardLane title="Refunded" count={0} emptyLabel="No refunds this month" />
        </div>
      )}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, padding: '12px 8px 2px' }}>
        <span style={{ fontSize: 12, color: 'var(--navy-text-muted)' }}>Showing 5 of 312</span>
        <Button size="sm" variant="dark">View all orders</Button>
      </div>
    </NotchedCard>
  );
}

function RefComponents() {
  const [modal, setModal] = React.useState(false);
  const [toastP, setToastP] = React.useState(64);
  React.useEffect(() => {
    const t = setInterval(() => setToastP(p => (p <= 0 ? 100 : p - 1)), 80);
    return () => clearInterval(t);
  }, []);
  return (
    <React.Fragment>
      <Section id="buttons" title="Buttons & Pills"
        rules="One primary per view; glow is reserved for the single hero CTA. Leading icons 15–16px. Radius 10px, height 38px (sm 32px). States: hover = brightness bump / bg tint · press = scale(0.97) @ 200ms · focus = --focus-ring · disabled = 50% opacity, no shadow. On navy (v2): dark is the outline button and outline (white) is the strongest button allowed inside a navy card. Select takes dark on navy and compact (30px) inside rows and board cards; pass aria-label when it has no visible label.">
        <Card>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
            <Button variant="primary" glow>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Danger</Button>
            <Button variant="success">Success</Button>
            <Button variant="primary" disabled>Disabled</Button>
            <IconButton label="Settings">{Ic.gear()}</IconButton>
            <IconButton label="More" variant="ghost">{Ic.dots()}</IconButton>
            <Pill active>All</Pill><Pill>Direct</Pill><Pill icon={Ic.filter(13)}>Filters</Pill>
          </div>
        </Card>
        <Card dark title="On a navy card (v2)" style={{ marginTop: 18 }}>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
            <Button variant="outline">Outline</Button>
            <Button variant="dark">Dark</Button>
            <Button variant="dark" size="sm" icon={Ic.edit(14)}>Edit</Button>
            <IconButton variant="dark" label="Export">{Ic.download()}</IconButton>
            <IconButton variant="dark" size="sm" label="More">{Ic.dots(15)}</IconButton>
            <Select dark options={['All statuses', 'Pending', 'Completed']} aria-label="Status" />
            <Select dark compact options={['Move to Completed', 'Move to Failed']} aria-label="Move order" />
          </div>
        </Card>
      </Section>

      <Section id="inputs" title="Data Input"
        rules="Labels 12–13px/600 above the field. Inputs: radius 10px, 1px --border-control, white fill; focus = --focus-ring in place of the outline. Errors: danger border + 12px danger helper text below. Prefix icons 14px ink-500 (--text-muted).">
        <Card>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 18 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <Input label="Email" placeholder="you@company.com" prefix={Ic.mail(14)} />
              <Input label="Amount" prefix="$" error="Required" />
              <Select label="Range" options={['Last 30 days', 'Last 90 days']} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <SearchInput placeholder="Search…" />
              <Textarea label="Notes" rows={3} placeholder="Add a note…" />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                <Checkbox label="Reports" defaultChecked />
                <Switch label="Live" defaultChecked />
              </div>
              <Radio options={['Monthly', 'Yearly']} defaultValue="Monthly" />
              <Slider label="Threshold" defaultValue={62} unit="%" />
            </div>
          </div>
        </Card>
      </Section>

      <Section id="upload" title="File Upload"
        rules="Dashed brand border on the dropzone; hint line names accepted formats and size cap. File rows: IconTile + semibold name + mono size.">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
          <Card><FileUpload multiple label="Upload files" hint="CSV, XLSX up to 50 MB" /></Card>
          <Card title="Storage">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <ProgressBar label="Used" value={82} color="coral" />
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <IconTile color="green" size={34} radius={10}>{Ic.cloud(15)}</IconTile>
                <span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--ink-700)', flex: 1 }}>backups-2026.zip</span>
                <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>1.2 GB</span>
              </div>
            </div>
          </Card>
        </div>
      </Section>

      <Section id="tables" title="Records & Tables"
        rules="Tables always live on dark cards. First column 600 weight; IDs and amounts in mono; statuses always a single-word Badge. Row hover = bg tint. Table is still right for plain read-only data; use ListRow (below) when rows carry tiles, controls or selection. A full dark Card never sits inside another dark Card; in v2, depth inside one comes from the raised navy tones (DESIGN.md §5).">
        <Card title="Recent Orders" dark action={<span style={{ fontSize: 11.5, color: 'var(--navy-text-dim)' }}>Last 7 days</span>}>
          <Table dark
            columns={[
              { header: 'Order', key: 'id', mono: true },
              { header: 'Customer', render: r => <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}><Avatar name={r.c} size={26} color={r.col} /><span style={{ color: 'var(--navy-text)' }}>{r.c}</span></span> },
              { header: 'Amount', key: 'amt', mono: true, align: 'right' },
              { header: 'Status', align: 'right', render: r => <Badge status={r.st}>{r.s}</Badge> },
            ]}
            rows={[
              { id: '#1234', c: 'Ana Silva', col: 'coral', amt: '$299.00', s: 'Completed', st: 'success' },
              { id: '#1233', c: 'Wei Chen', col: 'green', amt: '$149.00', s: 'Pending', st: 'warning' },
              { id: '#1232', c: 'Maya Patel', col: 'purple', amt: '$99.00', s: 'Failed', st: 'danger' },
            ]} />
        </Card>
      </Section>

      <Section id="data" title="Lists, Detail & Boards (v2)"
        rules="NotchedCard is the navy card with a tab cutout in its top edge: one per page region, for the page's main list, table or board. Its 2–4 tabs are filters or views, 36px high; the active one is solid brand. The surface behind it must be flat and notchBg must match it. ListRow is the compact row: 40px with a 4px gap, title up to two lines, one dim subtitle, an optional 26–28px leading tile or avatar, then aligned cells; give the header and every row the same columns. selected is solid brand and means open in the DetailPanel, which shows the row in full on navy-800: overline, title, a Badge line, a 2 or 4 column grid of Tiles (one fact each; Tile empty is the hatched add slot), SegmentBars for dates, then a footer strip with the actions. A board lives in the same card: BoardLanes are 240px on navy-800 with a count in every header, BoardCards are navy-700 with a title, one meta line and one controls row; the lane row scrolls sideways and is a focusable, labelled region. Click a row, or switch to Board. A RaisedPanel is the plain navy-800 panel for a chart, a Stat, Tiles or SegmentBars that are not about a selected row; ListRows and dark TabColumns never go inside one. In a full-width list a row may open in place (expanded with selected), its DetailPanel right under it. A cell may hold a small Sparkline or a bare SegmentBar.">
        <RefDataCard />
      </Section>

      <Section id="charts" title="Charts & Gauges"
        rules="Dense charts live on dark cards; gauges, rings, sparklines, SegmentBars and TabColumns may sit on light. Series colors come from the accent set: teal, coral, orange and green only reach 3:1 on navy, so on a light card use brand, blue-500, purple, success or danger. Lines draw @ --dur-hero, bars grow @ --dur-slow staggered 50ms, rings sweep 1600ms — one hero animation per screen. Axis labels 10–11px mono. v2: SegmentBar is a label, a value and a striped brand fill; lay several in a grid for a timeline or a split, say what 100% means, and never recolor it by status. Its value is mono, right for counts and amounts; pass date when the value is a date. TabColumns is for 3–7 ordered categories with short names; the number sits on top because heights are not zero-based, and one column is brand-filled. AvatarStack shows who is in a segment: 28px initials overlapping 4px, or 32px chips of 3 characters that do not overlap.">
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 18 }}>
          <Card title="Revenue Overview" dark>
            <LineChart dark data={[2000,3400,2800,4560,4000,5600,5200,6400]} labels={['May 1','May 8','May 15','May 22','May 29']} highlight={3} width={520} height={200} yFormat={v => '$' + Math.round(v/1000) + 'K'} style={{ width: '100%' }} />
          </Card>
          <Card title="Traffic Sources" dark>
            <DonutChart dark size={130} centerValue="75%" segments={[{ label: 'Direct', value: 50 }, { label: 'Organic', value: 30 }, { label: 'Referral', value: 15 }, { label: 'Social', value: 5 }]} />
          </Card>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 18, marginTop: 18 }}>
          <Card title="Weekly"><BarChart data={[12,18,9,22,30,26,34]} labels={['M','T','W','T','F','S','S']} width={210} height={110} style={{ width: '100%' }} /></Card>
          <Card title="Trend"><Sparkline data={[4,6,5,8,7,10,9,12]} width={190} height={70} style={{ width: '100%' }} /></Card>
          <Card title="Goal"><div style={{ display: 'flex', justifyContent: 'center' }}><ProgressRing value={68} label="of $50K" size={92} /></div></Card>
          <Card title="Health"><div style={{ display: 'flex', justifyContent: 'center' }}><Gauge value={87} label="Server" size={112} /></div></Card>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 2fr', gap: 18, marginTop: 18 }}>
          <Card title="CPU Load"><div style={{ display: 'flex', justifyContent: 'center' }}><SegmentGauge value={64} label="8 cores" size={118} color="var(--accent-purple)" /></div></Card>
          <Card title="Memory"><div style={{ display: 'flex', justifyContent: 'center' }}><SegmentGauge value={82} label="12.9 / 16 GB" size={118} color="var(--accent-coral)" /></div></Card>
          <Card title="Latency Budget">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, paddingTop: 6 }}>
              <LinearGauge label="API p95" value={72} />
              <LinearGauge label="Error budget" value={38} />
            </div>
          </Card>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr 1fr', gap: 18, marginTop: 18 }}>
          <Card padding={22} style={{ paddingBottom: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-muted)' }}>Revenue by Channel · TabColumns</div>
            <TabColumns style={{ marginTop: 'auto', paddingTop: 16 }} minHeight={62} maxHeight={132}
              items={[{ label: 'Direct', value: 50, display: '50%' }, { label: 'Organic', value: 30, display: '30%' }, { label: 'Referral', value: 15, display: '15%' }, { label: 'Social', value: 5, display: '5%' }]} />
          </Card>
          <Card title="Monthly Goal · SegmentBar, share of $12.5K a week">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px 14px' }}>
              <SegmentBar label="Week 1" value="$9.4K" percent={75}><AvatarStack people={[{ name: 'Maya Chen', color: 'coral' }, { name: 'Luis Ortega', color: 'green' }, { name: 'Sam Whitaker', color: 'purple' }, { name: 'John Doe' }]} max={3} /></SegmentBar>
              <SegmentBar label="Week 2" value="$8.1K" percent={65}><AvatarStack size={32} people={[{ name: 'North America', text: 'NAM' }, { name: 'Europe', text: 'EUR', color: 'orange' }, { name: 'Asia Pacific', text: 'APC', color: 'green' }]} /></SegmentBar>
              <SegmentBar label="Week 3" value="$6.9K" percent={55} note="Nearest payout 21 May" />
              <SegmentBar label="Week 4" value="$0.4K" percent={3} note="In progress" />
            </div>
          </Card>
          <Card dark title="On navy">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <SegmentBar dark date label="Payment due" value="20 May 2026" percent={73} />
              <SegmentBar dark date label="Renewal" value="1 Jun 2026" percent={40} />
              <AvatarStack ringColor="var(--navy-900)" people={[{ name: 'Maya Chen', color: 'coral' }, { name: 'Luis Ortega', color: 'green' }, { name: 'Priya Nair', color: 'orange' }]} />
            </div>
          </Card>
        </div>
      </Section>

      <Section id="kpis" title="KPIs & Counters"
        rules="v2: numbers that describe the same thing share one KpiPanel (2–4 numbers), with an optional footer of SegmentBars under a hairline. It replaces a row of StatCards. StatCard stays for a lone KPI that carries its own sparkline or chart. Both are light. Number 28–44px/800/−0.02em tabular-nums, with an optional small dim unit at 58% of its size; label 12–13px/600 muted above; delta below with direction arrow + comparison ('+12.5% vs last month'). Count-up @ --dur-hero, once per load. Stat is the bare number (unit, label, change line) for the headline of a RaisedPanel, a DetailPanel or a Card; good marks a falling number as good news.">
        <div style={{ display: 'grid', gridTemplateColumns: '1.7fr 1fr', gap: 18, alignItems: 'start' }}>
          <KpiPanel items={[
            { label: 'Total Revenue', unit: '$', value: '24.8K', delta: 12.5 },
            { label: 'Orders', value: '312', delta: 8.2 },
            { label: 'Failed Payments', value: '4', suffix: 'this month', sub: '2 need a retry', tone: 'warning' },
          ]}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 14, fontSize: 12, fontWeight: 600, color: 'var(--text-muted)' }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink-900)' }}>Monthly Goal</span>
              <span><span style={{ ...monoNum, color: 'var(--ink-900)' }}>$24.8K</span> of $50K · 49.6%</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 12 }}>
              <SegmentBar label="Week 1" value="$9.4K" percent={75} />
              <SegmentBar label="Week 2" value="$8.1K" percent={65} />
              <SegmentBar label="Week 3" value="$6.9K" percent={55} />
              <SegmentBar label="Week 4" value="$0.4K" percent={3} />
            </div>
          </KpiPanel>
          <StatCard label="Active Users" value={<AnimatedCounter value={1248} />} delta={8.2}>
            <Sparkline data={[4, 6, 5, 8, 7, 10, 9, 12]} width={200} height={38} style={{ width: '100%' }} />
          </StatCard>
        </div>
        <Card dark title="Stat in a RaisedPanel" style={{ marginTop: 18 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 12 }}>
            <RaisedPanel padding={18}>
              <Stat dark overline label="Revenue" unit="$" value="24.8K" size={36} delta={12.5} deltaLabel="vs April" inline />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 14, marginTop: 16 }}>
                <SegmentBar dark label="Week 1" value="$9.4K" percent={75} />
                <SegmentBar dark label="Week 2" value="$8.1K" percent={65} />
                <SegmentBar dark label="Week 3" value="$6.9K" percent={55} />
              </div>
            </RaisedPanel>
            <RaisedPanel title="A fall that is good" padding={18}>
              <Stat dark label="Refund rate" value="1.8" suffix="%" size={28} delta={-0.3} good deltaLabel="vs April" />
            </RaisedPanel>
          </div>
        </Card>
      </Section>

      <Section id="feedback" title="Feedback"
        rules="Alerts: soft semantic bg + strong text + status icon; dismissible where the condition can be resolved. Toasts: glass, bottom-right stack (8px gap), rise in on --ease-enter, auto-dismiss 5s with linear countdown bar. Modals: scrim rgba(23,22,19,.45) + blur(6px), radius 24px, scale in on --ease-enter. Skeletons pulse 1.2s.">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <Alert status="success" title="All systems operational" />
            <Alert status="warning" title="Payment failing">Your card expires this month.</Alert>
            <Alert status="danger" title="Sync error" onDismiss={() => {}}>Retrying in 30 seconds.</Alert>
            <Alert status="info" title="Scheduled maintenance">Sunday 2–4 AM UTC.</Alert>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-start' }}>
            <Toast status="success" title="Report exported" message="Q2-revenue.csv is ready." progress={toastP} />
            <Button variant="outline" onClick={() => setModal(true)}>Open modal</Button>
            <div style={{ display: 'flex', gap: 22, alignItems: 'center' }}>
              <Spinner /><Spinner variant="dots" /><Spinner variant="bars" color="var(--success)" />
            </div>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', width: '100%' }}>
              <Skeleton circle height={38} />
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}><Skeleton /><Skeleton width="55%" /></div>
            </div>
          </div>
        </div>
      </Section>

      <Section id="nav" title="Navigation"
        rules="Sidebar: active route = solid brand-500 pill, labels 13px/600; gradient pill + glow only when the design calls for it. Topbar: solid brand-500 by default; brand gradient only when the design calls for it. Tabs: pill variant default. Dock: floating glass, solid tiles (gradient optional), spring hover — mobile and quick actions only. Breadcrumb separators ink-300; current crumb ink-800/600.">
        <Card>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
              <Breadcrumb items={['Dashboard', 'Orders', '#1234']} />
              <Tabs tabs={['Overview', 'Orders', 'Refunds']} variant="pills" />
              <Pagination page={3} pages={12} />
            </div>
            <Stepper steps={['Account', 'Plan', 'Billing', 'Done']} current={2} />
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <Dock active="Home" items={[
                { label: 'Home', icon: Ic.home(20) }, { label: 'Stats', icon: Ic.chart(20) },
                { label: 'Products', icon: Ic.box(20) }, { label: 'Team', icon: Ic.users(20) }, { label: 'Settings', icon: Ic.gear(20) }]} />
            </div>
          </div>
        </Card>
      </Section>

      <Section id="identity" title="Identity & People"
        rules="IconTile: colored chip, icon in the tile's --text-on-* color, radius ≈ 32% of size. Solid accent fill by default; gradient fill only when the design calls for it. One color family per list or a deliberate rainbow; never random per render. Avatars: initials on a solid accent fallback (gradient optional); status dot bottom-right. Badges: soft bg + strong text, dot variant for live states.">
        <Card>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
            <IconTile color="brand" size={44}>{Ic.home(19)}</IconTile>
            <IconTile color="coral" size={44}>{Ic.cart(19)}</IconTile>
            <IconTile color="green" size={44}>{Ic.check(19)}</IconTile>
            <IconTile color="orange" size={44}>{Ic.zap(19)}</IconTile>
            <IconTile color="purple" size={44}>{Ic.chart(19)}</IconTile>
            <span style={{ width: 14 }} />
            <Tooltip label="John Doe · Admin"><Avatar name="John Doe" size={44} ring status="online" /></Tooltip>
            <Avatar name="Ana Silva" color="coral" size={44} />
            <Avatar name="Wei Chen" color="green" size={44} status="away" />
            <Avatar name="Maya Patel" color="purple" size={44} status="busy" />
            <span style={{ width: 14 }} />
            <Badge status="success" dot>Completed</Badge>
            <Badge status="warning">Pending</Badge>
            <Badge status="danger">Failed</Badge>
            <Badge status="info">Syncing</Badge>
            <Badge status="brand">New</Badge>
            <Badge status="neutral">Draft</Badge>
          </div>
        </Card>
      </Section>

      <Section id="empty" title="Empty State"
        rules="Icon tile may float (sp-float 3s — the one place ambient motion is allowed). Title 15px/700; message addresses the user as 'you'; one primary action max.">
        <Card>
          <EmptyState title="No orders yet" message="You'll see new orders here as they come in." action={<Button size="sm" variant="primary">Create order</Button>} />
        </Card>
      </Section>

      <Section id="recipe" title="Page Recipe (v2)"
        rules="Top to bottom, inside the unchanged shell (brand Topbar, glass Sidebar, optional Dock). Not every page needs every step: a settings form stays a light Card, an auth screen stays glass. The reference page is ui_kits/orders/. The other kits bend the recipe: a cockpit of RaisedPanels (dashboard), a metric list with detail (analytics), rows that open in place (customers), an index beside a light editor (settings).">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, alignItems: 'start' }}>
          <Card title="The five steps">
            {[
              ['Head', 'Page title (26px/800) with one muted line under it. Actions on the right; one primary.'],
              ['Top grid', 'A KpiPanel (about 1.7fr) beside one supporting panel (1fr): a TabColumns card, or a dark Card of horizontal bars when the labels are long. 18px gap.'],
              ['Filter row', 'A 15px/700 label, then 10px-radius controls 42px high. Skip it if the page has no filters.'],
              ['NotchedCard', 'The main list, table or board. Tabs in the notch are the filters or views that used to sit above the table. Inside: a header ListRow, data ListRows, and either a DetailPanel beside them (list about 56%) or full-width rows.'],
              ['Foot of the card', 'A dim count line on the left ("Showing 12 of 89"), a dark Button on the right.'],
            ].map(([t, d], i) => (
              <div key={t} style={{ display: 'grid', gridTemplateColumns: '22px 1fr', gap: 10, padding: '8px 0', borderBottom: i < 4 ? '1px solid var(--ink-100)' : 'none' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 600, color: 'var(--brand-600)' }}>{i + 1}</span>
                <span style={{ fontSize: 12.5, lineHeight: 1.55, color: 'var(--ink-600)' }}><strong style={{ color: 'var(--ink-800)' }}>{t}.</strong> {d}</span>
              </div>
            ))}
          </Card>
          <Card title="Moving a v1 page to v2">
            {[
              'Free: Cards and StatCards pick up the 24px radius from the token. Nothing else moves.',
              'Swap a row of 3–4 StatCards for one KpiPanel.',
              'Move the main table into a NotchedCard, and turn segmented filters or a view switch above it into the notch tabs.',
              'Turn table rows into ListRows when they carry a badge, a tile, a control or a selection. Keep Table for plain data.',
              'If rows hid detail in extra lines (sources, long notes), move it to a DetailPanel.',
              'Check the page background behind a NotchedCard is flat. A gradient page needs notchBg set by hand, or the notch moved to a flat band.',
              'Leave alone: the shell, 10px controls, 6px badges, 800-weight numbers, IconTile colors, the dock.',
            ].map((d, i) => (
              <div key={i} style={{ fontSize: 12.5, lineHeight: 1.55, color: 'var(--ink-600)', padding: '8px 0', borderBottom: i < 6 ? '1px solid var(--ink-100)' : 'none' }}>{d}</div>
            ))}
          </Card>
        </div>
      </Section>

      <Modal open={modal} title="Delete order #1234?" onClose={() => setModal(false)}
        footer={<><Button variant="outline" onClick={() => setModal(false)}>Cancel</Button><Button variant="danger" onClick={() => setModal(false)}>Delete order</Button></>}>
        This permanently removes the order and its refund history. This can't be undone.
      </Modal>
    </React.Fragment>
  );
}

Object.assign(window, { RefComponents });
