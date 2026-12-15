// SaaS Pro Dossier Brand Book — Part 3a: Components (forms + display)
(function(){
const { NS, Ic, Section, Sub, Panel, panel, Entry, Seg, Toggle, Range, Grid, Rule, Code } = window.BB;
const { Button, IconButton, Input, Textarea, Select, Checkbox, Radio, Switch, Slider, FileUpload, SearchInput,
  Card, GlassPanel, IconTile, StatCard, Badge, Pill, Avatar, Tooltip, Table, EmptyState, Sparkline,
  KpiPanel, NotchedCard, ListRow, DetailPanel, Tile, AvatarStack, BoardLane, BoardCard, SegmentBar, RaisedPanel, Stat } = NS;

const row = { display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' };

/* ================= FORMS ================= */
function ButtonEntry() {
  const [variant, setVariant] = React.useState('primary');
  const [size, setSize] = React.useState('md');
  const [glow, setGlow] = React.useState(true);
  const [icon, setIcon] = React.useState(true);
  const [dis, setDis] = React.useState(false);
  return (
    <Entry name="Button" file="components/forms/Button.jsx" wide
      summary="The action primitive. One primary per view; glow is reserved for the single hero CTA. Height 38px (sm 32, lg 44), radius 10px, leading icons 15–16px. On navy (v2), dark is the outline button and outline (white) is the strongest button allowed inside a navy card."
      keywords="button cta action primary secondary outline ghost dark navy danger success"
      controls={<React.Fragment>
        <Seg label="variant" value={variant} options={['primary', 'secondary', 'outline', 'ghost', 'dark', 'danger', 'success']} onChange={setVariant} />
        <Seg label="size" value={size} options={['sm', 'md', 'lg']} onChange={setSize} />
        <Toggle label="glow" value={glow} onChange={setGlow} />
        <Toggle label="icon" value={icon} onChange={setIcon} />
        <Toggle label="disabled" value={dis} onChange={setDis} />
      </React.Fragment>}
      code={`<Button variant="${variant}" size="${size}"${glow ? ' glow' : ''}${icon ? ' icon={Ic.plus(15)}' : ''}${dis ? ' disabled' : ''}>\n  New Report\n</Button>`}
      props={[['variant', "'primary' | 'secondary' | 'outline' | 'ghost' | 'dark' | 'danger' | 'success'", "'primary'", 'dark is the outline button for navy cards'], ['size', "'sm' | 'md' | 'lg'", "'md'"], ['icon', 'React.ReactNode', '—', 'Leading icon, 15–16px'], ['glow', 'boolean', 'false', 'Colored glow shadow under filled variants — hero CTA only'], ['disabled', 'boolean', 'false'], ['onClick', '() => void', '—']]}>
      <div style={row}>
        <span style={{ display: 'inline-flex', ...(variant === 'dark' ? { background: 'var(--navy-900)', padding: 10, borderRadius: 'min(12px, var(--radius-max))' } : {}) }}>
          <Button variant={variant} size={size} glow={glow} disabled={dis} icon={icon ? Ic.plus(15) : undefined}>New Report</Button>
        </span>
        <span style={{ width: 18 }}></span>
        {['primary', 'secondary', 'outline', 'ghost', 'danger', 'success'].map(v => <Button key={v} variant={v} size="sm">{v}</Button>)}
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'var(--navy-900)', padding: 8, borderRadius: 'min(12px, var(--radius-max))' }}>
          <Button variant="outline" size="sm">outline</Button>
          <Button variant="dark" size="sm">dark</Button>
          <span style={{ fontSize: 11, color: 'var(--navy-text-dim)', padding: '0 6px 0 2px' }}>on navy</span>
        </span>
      </div>
    </Entry>
  );
}

function IconButtonEntry() {
  const [variant, setVariant] = React.useState('outline');
  const [size, setSize] = React.useState('md');
  return (
    <Entry name="IconButton" file="components/forms/IconButton.jsx"
      summary="Square icon-only button. Always pass label — it is the accessible name. Glass variant sits on the brand topbar. Dark (v2) is the outline button on navy cards; size sm is the 30px control used inside rows and board cards."
      keywords="icon button square glass toolbar dark navy"
      controls={<React.Fragment><Seg label="variant" value={variant} options={['primary', 'outline', 'ghost', 'glass', 'dark']} onChange={setVariant} /><Seg label="size" value={size} options={['sm', 'md', 'lg']} onChange={setSize} /></React.Fragment>}
      code={`<IconButton variant="${variant}" size="${size}" label="Notifications">\n  {Ic.bell(17)}\n</IconButton>`}
      props={[['label', 'string', '—', 'Required accessible name'], ['variant', "'primary' | 'outline' | 'ghost' | 'glass' | 'dark'", "'outline'", 'glass on the brand topbar, dark on navy cards'], ['size', "'sm' | 'md' | 'lg'", "'md'"], ['disabled', 'boolean', 'false'], ['onClick', '() => void', '—']]}>
      <div style={{ ...row, ...(variant === 'glass' ? { background: 'var(--brand-500)', padding: 12, borderRadius: 'min(12px, var(--radius-max))' } : variant === 'dark' ? { background: 'var(--navy-900)', padding: 12, borderRadius: 'min(12px, var(--radius-max))' } : {}) }}>
        <IconButton variant={variant} size={size} label="Notifications">{Ic.bell(17)}</IconButton>
        <IconButton variant={variant} size={size} label="Settings">{Ic.gear(17)}</IconButton>
        <IconButton variant={variant} size={size} label="More">{Ic.dots(17)}</IconButton>
        <IconButton variant={variant} size={size} label="Download">{Ic.download(17)}</IconButton>
      </div>
    </Entry>
  );
}

function InputEntry() {
  const [error, setError] = React.useState(false);
  const [prefix, setPrefix] = React.useState(true);
  const [size, setSize] = React.useState('md');
  return (
    <Entry name="Input" file="components/forms/Input.jsx"
      summary="Label 12–13px/600 above the field. Radius 10px, 1px --border-control, white fill. Focus = --focus-ring in place of the outline. Errors switch the border to danger and add 12px danger helper text."
      keywords="input text field form label error hint prefix suffix"
      controls={<React.Fragment><Seg label="size" value={size} options={['sm', 'md']} onChange={setSize} /><Toggle label="prefix" value={prefix} onChange={setPrefix} /><Toggle label="error" value={error} onChange={setError} /></React.Fragment>}
      code={`<Input label="Email address" size="${size}"\n  placeholder="you@company.com"${prefix ? '\n  prefix={Ic.mail(14)}' : ''}${error ? '\n  error="Enter a valid work email"' : '\n  hint="We only use this for receipts"'} />`}
      props={[['label', 'string', '—'], ['hint', 'string', '—', 'Helper text below the field'], ['error', 'string', '—', 'Message + danger border'], ['prefix', 'React.ReactNode', '—', '14px icon or a character like $'], ['suffix', 'React.ReactNode', '—'], ['size', "'sm' | 'md'", "'md'"], ['placeholder', 'string', '—'], ['value / onChange', 'string / (e) => void', '—']]}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <Input label="Email address" size={size} placeholder="you@company.com" prefix={prefix ? Ic.mail(14) : undefined} error={error ? 'Enter a valid work email' : undefined} hint={error ? undefined : 'We only use this for receipts'} />
        <Input label="Amount" size={size} placeholder="0.00" prefix={prefix ? '$' : undefined} error={error ? 'Required' : undefined} />
      </div>
    </Entry>
  );
}

function SelectionEntry() {
  const [checked, setChecked] = React.useState(true);
  const [on, setOn] = React.useState(true);
  const [val, setVal] = React.useState(62);
  return (
    <Entry name="Checkbox · Radio · Switch · Slider" file="components/forms/" wide
      summary="Selection controls. Checkbox springs its check in; Switch travels on --ease-spring; Slider fills with brand-500 and shows a live readout."
      keywords="checkbox radio switch toggle slider range selection control"
      controls={<React.Fragment><Toggle label="checkbox" value={checked} onChange={setChecked} /><Toggle label="switch" value={on} onChange={setOn} /><Range label="slider" value={val} min={0} max={100} onChange={setVal} unit="%" /></React.Fragment>}
      code={`<Checkbox label="Weekly reports" checked={checked} onChange={setChecked} />\n<Radio options={['Monthly', 'Yearly']} defaultValue="Monthly" />\n<Switch label="Live updates" checked={on} onChange={setOn} />\n<Slider label="Alert threshold" value={${val}} unit="%" onChange={setVal} />`}
      props={[['Checkbox', 'label, checked, defaultChecked, disabled, onChange'], ['Radio', 'options: Array<string | {value,label}>, value, defaultValue, name, onChange'], ['Switch', 'label, checked, defaultChecked, disabled, onChange'], ['Slider', 'label, min=0, max=100, step=1, value, defaultValue, showValue=true, unit, onChange']]}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 22, alignItems: 'flex-start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <Checkbox label="Weekly reports" checked={checked} onChange={setChecked} />
          <Checkbox label="Product updates" defaultChecked />
          <Checkbox label="Unavailable" disabled />
        </div>
        <Radio options={['Monthly', 'Yearly']} defaultValue="Monthly" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <Switch label="Live updates" checked={on} onChange={setOn} />
          <Slider label="Alert threshold" value={val} unit="%" onChange={setVal} />
        </div>
      </div>
    </Entry>
  );
}

function TextareaSelectEntry() {
  return (
    <Entry name="Textarea · Select · SearchInput" file="components/forms/" wide
      summary="Textarea matches Input styling with a rows prop. Select is a native element restyled with a chevron; in v2 it takes dark on navy and compact (30px) inside rows and board cards, and needs aria-label when it has no visible label. SearchInput is a rounded rectangle like Input, not a pill; its glass variant is what sits in the brand topbar."
      keywords="textarea select dropdown search input glass dark compact navy"
      code={`<Textarea label="Notes" rows={3} placeholder="Add a note…" />\n<Select label="Date range" options={['Last 7 days','Last 30 days','Last 90 days']} />\n<Select dark options={['All statuses','Pending']} aria-label="Status" />          {/* on a navy card */}\n<Select dark compact options={['Move to Completed']} aria-label="Move order" />  {/* in a row or board card */}\n<SearchInput placeholder="Search orders, customers…" />\n<SearchInput glass placeholder="Search…" />  {/* on the brand topbar */}`}
      props={[['Textarea', 'label, hint, error, rows=3, placeholder, value, onChange'], ['Select', 'label, options, hint, error, value, onChange'], ['Select.dark', 'boolean', 'false', 'For navy cards: navy fill, white text, --border-control-dark outline'], ['Select.compact', 'boolean', 'false', '30px high, for list rows and board cards'], ["Select['aria-label']", 'string', '—', 'Name for screen readers when there is no visible label'], ['SearchInput', 'placeholder, glass, onChange']]}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, alignItems: 'flex-start' }}>
        <Textarea label="Notes" rows={3} placeholder="Add a note…" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <Select label="Date range" options={['Last 7 days', 'Last 30 days', 'Last 90 days']} />
          <SearchInput placeholder="Search orders…" />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ background: 'var(--brand-500)', borderRadius: 'min(12px, var(--radius-max))', padding: 14, display: 'flex', alignItems: 'center' }}>
            <SearchInput glass placeholder="Search…" />
          </div>
          <div style={{ background: 'var(--navy-900)', borderRadius: 'min(12px, var(--radius-max))', padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <Select dark options={['All statuses', 'Pending', 'Completed']} aria-label="Status" />
            <div style={{ display: 'flex', gap: 6, alignItems: 'center', background: 'var(--surface-dark-raised)', borderRadius: 'var(--radius-row)', padding: '5px 8px' }}>
              <Select dark compact options={['Move to Completed', 'Move to Failed']} aria-label="Move order" style={{ flex: 1, minWidth: 0 }} />
              <IconButton variant="dark" size="sm" label="Move">{Ic.arrowRight(14)}</IconButton>
            </div>
          </div>
        </div>
      </div>
    </Entry>
  );
}

function FileUploadEntry() {
  return (
    <Entry name="FileUpload" file="components/forms/FileUpload.jsx"
      summary="Dashed brand border on the dropzone; the hint line names accepted formats and the size cap. Dropped files list as IconTile + semibold name + mono size."
      keywords="file upload dropzone drag drop attachment"
      code={`<FileUpload multiple label="Upload files"\n  hint="CSV, XLSX up to 50 MB" accept=".csv,.xlsx"\n  onFiles={files => console.log(files)} />`}
      props={[['label', 'string', '—'], ['hint', 'string', '—', 'Formats + size cap'], ['accept', 'string', '—'], ['multiple', 'boolean', 'false'], ['onFiles', '(files: File[]) => void', '—']]}>
      <FileUpload multiple label="Upload files" hint="CSV, XLSX up to 50 MB" />
    </Entry>
  );
}

/* ================= DISPLAY ================= */
function CardEntry() {
  const [dark, setDark] = React.useState(false);
  const [hover, setHover] = React.useState(true);
  const [title, setTitle] = React.useState(true);
  return (
    <Entry name="Card" file="components/display/Card.jsx" wide dark={dark}
      summary="The surface primitive. Light by default; dark navy for any chart, table, list or board. Radius 24px in v2 (--radius-card; 18px in v1). Two card worlds, never a third. A full dark Card never sits inside another dark Card: depth inside one comes from the raised navy tones, at most three levels."
      keywords="card surface panel container dark navy light"
      controls={<React.Fragment><Toggle label="dark" value={dark} onChange={setDark} /><Toggle label="hover lift" value={hover} onChange={setHover} /><Toggle label="title" value={title} onChange={setTitle} /></React.Fragment>}
      code={`<Card${title ? ' title="Recent Orders"' : ''}${dark ? ' dark' : ''}${hover ? ' hover' : ''}\n  action={<Button variant="ghost" size="sm">View all</Button>}>\n  …\n</Card>`}
      props={[['title', 'string', '—'], ['action', 'React.ReactNode', '—', 'Rendered top-right: menu, select, link'], ['dark', 'boolean', 'false', 'Navy variant — for charts, tables, lists and boards'], ['hover', 'boolean', 'false', 'translateY(−2px) + --shadow-lg'], ['padding', 'number', '20'], ['children', 'React.ReactNode', '—']]}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <Card title={title ? 'Recent Orders' : undefined} dark={dark} hover={hover} action={<span style={{ fontSize: 11.5, color: dark ? 'var(--navy-text-dim)' : 'var(--text-muted)' }}>Last 7 days</span>}>
          <div style={{ fontSize: 13, lineHeight: 1.6, color: dark ? 'var(--navy-text-dim)' : 'var(--ink-600)' }}>Card padding is 20–22px, radius 24px (--radius-card), resting shadow --shadow-md. The header row is 14px/700 with an optional action node on the right.</div>
        </Card>
        <Card title={title ? 'Conversion' : undefined} dark={dark} hover={hover}>
          <div style={{ fontSize: 34, fontWeight: 800, letterSpacing: '-0.02em', color: dark ? 'var(--navy-text)' : 'var(--ink-900)', fontVariantNumeric: 'tabular-nums' }}>3.24%</div>
          <div style={{ marginTop: 8 }}><Sparkline data={[4, 6, 5, 8, 7, 10, 9, 12]} width={200} height={44} style={{ width: '100%' }} /></div>
        </Card>
      </div>
    </Entry>
  );
}

function GlassPanelEntry() {
  const [blur, setBlur] = React.useState(20);
  const [tint, setTint] = React.useState(0.65);
  return (
    <Entry name="GlassPanel" file="components/display/GlassPanel.jsx"
      summary="Frosted surface for chrome only — floating bars, docks, overlays. Never a data card: text on glass over moving content fails contrast."
      keywords="glass frosted blur panel chrome overlay backdrop"
      controls={<React.Fragment><Range label="blur" value={blur} min={4} max={40} onChange={setBlur} unit="px" /><Range label="tint" value={Math.round(tint * 100)} min={30} max={90} onChange={v => setTint(v / 100)} unit="%" /></React.Fragment>}
      code={`<GlassPanel blur={${blur}} tint={${tint.toFixed(2)}} radius="var(--radius-lg)">\n  Quick actions\n</GlassPanel>`}
      props={[['blur', 'number', '20', 'Backdrop blur in px — spec range 16–24'], ['tint', 'number', '0.65', 'White alpha 0–1 — spec range 0.55–0.72'], ['radius', 'string', "'var(--radius-lg)'"], ['children', 'React.ReactNode', '—']]}>
      <div style={{ position: 'relative', overflow: 'hidden', background: 'var(--brand-500)', borderRadius: 'min(14px, var(--radius-max))', padding: 24, display: 'grid', placeItems: 'center' }}>
        <span style={{ position: 'absolute', left: 'calc(50% - 170px)', top: -30, width: 100, height: 100, borderRadius: 'var(--radius-round)', background: 'var(--accent-coral)' }}></span>
        <span style={{ position: 'absolute', left: 'calc(50% + 70px)', bottom: -36, width: 96, height: 96, borderRadius: 'var(--radius-round)', background: 'var(--accent-green)' }}></span>
        <GlassPanel blur={blur} tint={tint} style={{ position: 'relative' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <IconTile color="brand" size={34} radius={11}>{Ic.zap(16)}</IconTile>
            <div>
              <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--ink-800)' }}>Quick actions</div>
              <div style={{ fontSize: 11.5, color: 'var(--ink-600)' }}>Glass belongs on chrome, over color</div>
            </div>
          </div>
        </GlassPanel>
      </div>
    </Entry>
  );
}

function IconTileEntry() {
  const [size, setSize] = React.useState(44);
  const [color, setColor] = React.useState('brand');
  return (
    <Entry name="IconTile" file="components/display/IconTile.jsx" wide
      summary="A colored chip with an icon in its --text-on-* color, standing in for the 3D icons of the source imagery. Solid accent fill by default; gradient fill only when the design calls for it. Radius ≈ 32% of size. One colour family per list, or a deliberate rainbow; never random per render."
      keywords="icon tile chip gradient motif signature"
      controls={<React.Fragment><Seg label="color" value={color} options={['brand', 'coral', 'green', 'orange', 'purple', 'navy']} onChange={setColor} /><Range label="size" value={size} min={28} max={72} onChange={setSize} unit="px" /></React.Fragment>}
      code={`<IconTile color="${color}" size={${size}} radius={${Math.round(size * 0.32)}}>\n  {Ic.chart(${Math.round(size * 0.42)})}\n</IconTile>`}
      props={[['color', "'brand' | 'coral' | 'green' | 'orange' | 'purple' | 'navy'", "'brand'"], ['size', 'number', '40', 'Square size in px'], ['radius', 'number', '≈ 32% of size'], ['children', 'React.ReactNode', '—', 'Icon at ≈ 42% of size, inherits white']]}>
      <div style={row}>
        <IconTile color={color} size={size} radius={Math.round(size * 0.32)}>{Ic.chart(Math.round(size * 0.42))}</IconTile>
        <span style={{ width: 14 }}></span>
        {[['brand', 'home'], ['coral', 'cart'], ['green', 'check'], ['orange', 'zap'], ['purple', 'chart'], ['navy', 'shield']].map(([c, i]) => (
          <IconTile key={c} color={c} size={44}>{Ic[i](19)}</IconTile>
        ))}
      </div>
    </Entry>
  );
}

function StatCardEntry() {
  const [delta, setDelta] = React.useState(12.5);
  const [color, setColor] = React.useState('brand');
  const [spark, setSpark] = React.useState(true);
  return (
    <Entry name="StatCard" file="components/display/StatCard.jsx" wide
      summary="A lone KPI that carries its own sparkline or chart. Label 12px/600 above, number 28–44px/800 with −0.02em and tabular-nums, delta below with direction and comparison. Always a light card, 24px radius. In v2 a row of 3–4 of them becomes one KpiPanel."
      keywords="kpi stat metric number delta card revenue"
      controls={<React.Fragment><Range label="delta" value={delta} min={-40} max={40} step={0.5} onChange={setDelta} unit="%" /><Seg label="icon color" value={color} options={['brand', 'coral', 'green', 'orange', 'purple']} onChange={setColor} /><Toggle label="sparkline" value={spark} onChange={setSpark} /></React.Fragment>}
      code={`<StatCard label="Total Revenue" value="$24.8K"\n  delta={${delta}} deltaLabel="vs last month"\n  color="${color}" icon={Ic.dollar(18)}>${spark ? '\n  <Sparkline data={[4,6,5,8,7,10,9,12]} />' : ''}\n</StatCard>`}
      props={[['label', 'string', '—', 'Required'], ['value', 'string | number | node', '—', 'Wrap in AnimatedCounter to count up'], ['delta', 'number | string', '—', "e.g. 12.5 or '+12.5%' — sign controls color"], ['deltaLabel', 'string', "'vs last month'"], ['color', "'brand' | 'coral' | 'green' | 'orange' | 'purple'", "'brand'"], ['icon', 'React.ReactNode', '—'], ['children', 'React.ReactNode', '—', 'Footer slot — usually a Sparkline']]}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
        <StatCard label="Total Revenue" value="$24.8K" delta={delta} deltaLabel="vs last month" color={color} icon={Ic.dollar(18)}>
          {spark ? <Sparkline data={[4, 6, 5, 8, 7, 10, 9, 12]} width={200} height={38} style={{ width: '100%' }} /> : null}
        </StatCard>
        <StatCard label="Active Users" value="1,248" delta={8.2} color="green" icon={Ic.users(18)} />
        <StatCard label="Churn" value="2.1%" delta={-0.4} deltaLabel="vs last quarter" color="coral" icon={Ic.trend(18)} />
      </div>
    </Entry>
  );
}

function BadgePillEntry() {
  const [dot, setDot] = React.useState(true);
  return (
    <Entry name="Badge · Pill" file="components/display/" wide
      summary="Badge is soft background plus strong text for status: one word, though a stage name of several words is allowed in a brand Badge. It keeps the same soft light fill on navy rows. Pill is an interactive filter chip; active fills with brand-500."
      keywords="badge status pill chip filter tag label"
      controls={<Toggle label="status dot" value={dot} onChange={setDot} />}
      code={`<Badge status="success"${dot ? ' dot' : ''}>Completed</Badge>\n<Badge status="warning">Pending</Badge>\n<Badge status="danger">Failed</Badge>\n\n<Pill active onClick={…}>All</Pill>\n<Pill icon={Ic.filter(13)}>Filters</Pill>`}
      props={[['Badge.status', "'success' | 'warning' | 'danger' | 'info' | 'brand' | 'neutral'", "'neutral'"], ['Badge.dot', 'boolean', 'false', 'Leading status dot — use for live states'], ['Pill.active', 'boolean', 'false', 'Solid brand fill'], ['Pill.icon', 'React.ReactNode', '—', '13px leading icon'], ['Pill.onClick', '() => void', '—']]}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={row}>
          {[['success', 'Completed'], ['warning', 'Pending'], ['danger', 'Failed'], ['info', 'Syncing'], ['brand', 'New'], ['neutral', 'Draft']].map(([s, l]) => <Badge key={s} status={s} dot={dot}>{l}</Badge>)}
        </div>
        <div style={row}>
          <Pill active>All</Pill><Pill>Direct</Pill><Pill>Organic</Pill><Pill icon={Ic.filter(13)}>Filters</Pill>
        </div>
      </div>
    </Entry>
  );
}

function AvatarEntry() {
  const [size, setSize] = React.useState(44);
  const [ring, setRing] = React.useState(true);
  const [status, setStatus] = React.useState('online');
  return (
    <Entry name="Avatar · Tooltip" file="components/display/" wide
      summary="Initials on a solid accent fill when there is no image; status dot bottom-right; optional white + brand halo ring. Tooltip is dark, appears on hover, and names the person and role."
      keywords="avatar person user initials status tooltip hover"
      controls={<React.Fragment><Range label="size" value={size} min={24} max={72} onChange={setSize} unit="px" /><Toggle label="ring" value={ring} onChange={setRing} /><Seg label="status" value={status} options={['online', 'away', 'busy', 'offline']} onChange={setStatus} /></React.Fragment>}
      code={`<Tooltip label="John Doe · Admin" side="top">\n  <Avatar name="John Doe" size={${size}}${ring ? ' ring' : ''} status="${status}" />\n</Tooltip>`}
      props={[['Avatar.name', 'string', '—', 'Initials fallback'], ['Avatar.src', 'string', '—'], ['Avatar.size', 'number', '40'], ['Avatar.color', "'brand' | 'coral' | 'green' | 'orange' | 'purple'", 'derived from name'], ['Avatar.ring', 'boolean', 'false'], ['Avatar.status', "'online' | 'away' | 'busy' | 'offline'", '—'], ['Tooltip.label', 'string', '—', 'Required'], ['Tooltip.side', "'top' | 'bottom' | 'left' | 'right'", "'top'"]]}>
      <div style={row}>
        <Tooltip label="John Doe · Admin"><Avatar name="John Doe" size={size} ring={ring} status={status} /></Tooltip>
        <span style={{ width: 14 }}></span>
        <Avatar name="Ana Silva" color="coral" size={44} status="online" />
        <Avatar name="Wei Chen" color="green" size={44} status="away" />
        <Avatar name="Maya Patel" color="purple" size={44} status="busy" />
        <Avatar name="Tom Rees" color="orange" size={44} status="offline" />
        <span style={{ width: 14 }}></span>
        <Tooltip label="Left side" side="left"><span style={{ fontSize: 12, fontWeight: 600, color: 'var(--ink-600)', cursor: 'default' }}>hover: left</span></Tooltip>
        <Tooltip label="Bottom side" side="bottom"><span style={{ fontSize: 12, fontWeight: 600, color: 'var(--ink-600)', cursor: 'default' }}>hover: bottom</span></Tooltip>
      </div>
    </Entry>
  );
}

function TableEntry() {
  const [dark, setDark] = React.useState(true);
  const [compact, setCompact] = React.useState(false);
  const rows = [
    { id: '#1234', c: 'Ana Silva', col: 'coral', amt: '$299.00', s: 'Completed', st: 'success' },
    { id: '#1233', c: 'Wei Chen', col: 'green', amt: '$149.00', s: 'Pending', st: 'warning' },
    { id: '#1232', c: 'Maya Patel', col: 'purple', amt: '$99.00', s: 'Failed', st: 'danger' },
    { id: '#1231', c: 'Tom Rees', col: 'orange', amt: '$1,020.00', s: 'Completed', st: 'success' },
  ];
  return (
    <Entry name="Table" file="components/display/Table.jsx" wide
      summary="Tables live on a dark card. First column 600 weight; IDs and amounts in mono; statuses always a single-word Badge, right-aligned. Row hover tints the background. Still right for plain read-only data; use ListRow when rows carry tiles, controls or selection."
      keywords="table data rows columns records orders list grid"
      controls={<React.Fragment><Toggle label="dark card" value={dark} onChange={setDark} /><Toggle label="compact" value={compact} onChange={setCompact} /></React.Fragment>}
      code={`<Card title="Recent Orders" dark>\n  <Table dark${compact ? ' compact' : ''}\n    columns={[\n      { header: 'Order', key: 'id', mono: true },\n      { header: 'Customer', render: r => <Avatar name={r.c} size={26} /> },\n      { header: 'Amount', key: 'amt', mono: true, align: 'right' },\n      { header: 'Status', align: 'right', render: r => <Badge status={r.st}>{r.s}</Badge> },\n    ]}\n    rows={rows} />\n</Card>`}
      props={[['columns', 'TableColumn[]', '—', '{ header, key?, align?, mono?, render? }'], ['rows', 'any[]', '—'], ['dark', 'boolean', 'false'], ['compact', 'boolean', 'false', 'Tighter row height for dense views']]}>
      <Card title="Recent Orders" dark={dark} action={<span style={{ fontSize: 11.5, color: dark ? 'var(--navy-text-dim)' : 'var(--text-muted)' }}>Last 7 days</span>}>
        <Table dark={dark} compact={compact}
          columns={[
            { header: 'Order', key: 'id', mono: true },
            { header: 'Customer', render: r => <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}><Avatar name={r.c} size={26} color={r.col} /><span style={{ color: dark ? 'var(--navy-text)' : 'var(--ink-800)' }}>{r.c}</span></span> },
            { header: 'Amount', key: 'amt', mono: true, align: 'right' },
            { header: 'Status', align: 'right', render: r => <Badge status={r.st}>{r.s}</Badge> },
          ]}
          rows={rows} />
      </Card>
    </Entry>
  );
}

function EmptyStateEntry() {
  return (
    <Entry name="EmptyState" file="components/display/EmptyState.jsx"
      summary="The one place ambient motion is allowed: the icon tile floats on sp-float 3s. Title 15px/700, message addresses the user as “you”, one primary action maximum."
      keywords="empty state zero placeholder nothing here onboarding"
      code={`<EmptyState title="No orders yet"\n  message="You'll see new orders here as they come in."\n  icon={Ic.orders(22)}\n  action={<Button size="sm" variant="primary">Create order</Button>} />`}
      props={[['title', 'string', '—'], ['message', 'string', '—', "Speak to the user as 'you'"], ['icon', 'React.ReactNode', 'box icon'], ['action', 'React.ReactNode', '—', 'One primary action, max']]}>
      <EmptyState title="No orders yet" message="You'll see new orders here as they come in." action={<Button size="sm" variant="primary">Create order</Button>} />
    </Entry>
  );
}

/* ================= v2 (style A): KPI panel, avatar stack, list, detail, board ================= */
const monoA = { fontFamily: 'var(--font-mono)', fontVariantNumeric: 'tabular-nums' };
const dateA = { fontVariantNumeric: 'tabular-nums', fontWeight: 600, color: '#fff' };
const ORDERS_A = [
  { id: '#1234', who: 'Maya Chen', role: 'Product Lead', co: 'Brightwave', date: '22 May 2026', st: 'success', s: 'Completed', amt: '299.00', color: 'coral' },
  { id: '#1233', who: 'Luis Ortega', role: 'Founder', co: 'Fieldnote', date: '21 May 2026', st: 'success', s: 'Completed', amt: '149.00', color: 'green' },
  { id: '#1232', who: 'Priya Nair', role: 'Head of Operations', co: 'Northwind Labs', date: '20 May 2026', st: 'warning', s: 'Pending', amt: '99.00', color: 'orange' },
  { id: '#1231', who: 'Sam Whitaker', role: 'Analyst', co: 'Kestrel Data', date: '19 May 2026', st: 'success', s: 'Completed', amt: '199.00', color: 'purple' },
  { id: '#1230', who: 'Tess Albright', role: 'Engineer', co: 'Loomstack', date: '18 May 2026', st: 'danger', s: 'Failed', amt: '58.00', color: 'brand' },
];
const ITEMS_A = [['purple', 'box', '49.00', 'SaaS UI Kit'], ['orange', 'trend', '30.00', 'Analytics Plus'], ['green', 'cloud', '20.00', 'Cloud Storage']];

function KpiPanelEntry() {
  const [count, setCount] = React.useState(3);
  const [footer, setFooter] = React.useState(true);
  const [icons, setIcons] = React.useState(false);
  const [size, setSize] = React.useState(32);
  const all = [
    { label: 'Total Revenue', unit: '$', value: '24.8K', delta: 12.5, icon: Ic.dollar(15), color: 'green' },
    { label: 'Orders', value: '312', delta: 8.2, icon: Ic.orders(15) },
    { label: 'Avg. Order Value', unit: '$', value: '79.49', delta: 4, icon: Ic.trend(15), color: 'purple' },
    { label: 'Failed Payments', value: '4', suffix: 'this month', sub: '2 need a retry', tone: 'warning', icon: Ic.card(15), color: 'orange' },
  ];
  const items = all.slice(0, count).map(it => (icons ? it : { ...it, icon: undefined }));
  return (
    <Entry name="KpiPanel" file="components/display/KpiPanel.jsx" wide
      summary="v2. One panel for 2–4 numbers that describe the same thing, with an optional footer of SegmentBars under a hairline. It replaces a row of StatCards. A number may carry a small dim unit: the $ before it or a short word after it, at 58% of its size."
      keywords="kpi panel grouped stat metric number unit suffix delta v2 style a"
      controls={<React.Fragment>
        <Seg label="numbers" value={count} options={[2, 3, 4].map(n => ({ value: n, label: String(n) }))} onChange={setCount} />
        <Toggle label="footer" value={footer} onChange={setFooter} />
        <Toggle label="icons" value={icons} onChange={setIcons} />
        <Range label="valueSize" value={size} min={28} max={36} onChange={setSize} unit="px" />
      </React.Fragment>}
      code={`<KpiPanel${size !== 32 ? ' valueSize={' + size + '}' : ''} items={[\n  { label: 'Total Revenue', unit: '$', value: '24.8K', delta: 12.5 },\n  { label: 'Orders', value: '312', delta: 8.2 },\n  { label: 'Failed Payments', value: '4', suffix: 'this month', sub: '2 need a retry', tone: 'warning' },\n]}>${footer ? "\n  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 12 }}>\n    <SegmentBar label=\"Week 1\" value=\"$9.4K\" percent={75} />\n    …\n  </div>" : ''}\n</KpiPanel>`}
      props={[['items', 'KpiItem[]', '—', '{ label, value, unit?, suffix?, sub?, tone?, delta?, deltaLabel?, icon?, color? }'], ['columns', 'number', 'one per item', 'Use 2 for a 2×2 block'], ['valueSize', 'number', '32', 'Number size in px, 28 to 36'], ['dark', 'boolean', 'false'], ['padding', 'number', '22'], ['children', 'React.ReactNode', '—', 'Footer under a hairline, e.g. a grid of SegmentBars'], ['KpiItem.tone', "'success' | 'warning' | 'danger'", '—', 'Colors the helper line; pair it with wording, never color alone']]}>
      <KpiPanel items={items} valueSize={size}>
        {footer ? (
          <React.Fragment>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 14, fontSize: 12, fontWeight: 600, color: 'var(--text-muted)' }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink-900)' }}>Monthly Goal</span>
              <span><span style={{ ...monoA, color: 'var(--ink-900)' }}>$24.8K</span> of $50K · 49.6%</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 12 }}>
              <SegmentBar label="Week 1" value="$9.4K" percent={75}><AvatarStack max={4} people={[{ name: 'Maya Chen', color: 'coral' }, { name: 'Luis Ortega', color: 'green' }, { name: 'Sam Whitaker', color: 'purple' }, { name: 'John Doe' }, { name: 'Ana Kim', color: 'orange' }]} /></SegmentBar>
              <SegmentBar label="Week 2" value="$8.1K" percent={65}><AvatarStack people={[{ name: 'Priya Nair', color: 'orange' }, { name: 'Tess Albright', color: 'teal' }, { name: 'Ravi Bose', color: 'purple' }]} /></SegmentBar>
              <SegmentBar label="Week 3" value="$6.9K" percent={55}><AvatarStack people={[{ name: 'Maya Chen', color: 'coral' }, { name: 'Eli Vance', color: 'green' }]} /></SegmentBar>
              <SegmentBar label="Week 4" value="$0.4K" percent={3}><AvatarStack people={[{ name: 'Priya Nair', color: 'orange' }]} /></SegmentBar>
            </div>
          </React.Fragment>
        ) : null}
      </KpiPanel>
    </Entry>
  );
}

function AvatarStackEntry() {
  const [size, setSize] = React.useState(28);
  const [max, setMax] = React.useState(4);
  const [chips, setChips] = React.useState(false);
  const [navy, setNavy] = React.useState(false);
  const people = chips
    ? [{ name: 'North America', text: 'NAM' }, { name: 'Europe', text: 'EUR', color: 'orange' }, { name: 'Asia Pacific', text: 'APC', color: 'green' }, { name: 'Latin America', text: 'LAT', color: 'purple' }]
    : [{ name: 'Maya Chen', color: 'coral' }, { name: 'Luis Ortega', color: 'green' }, { name: 'Sam Whitaker', color: 'purple' }, { name: 'John Doe' }, { name: 'Ana Kim', color: 'orange' }, { name: 'Tess Albright', color: 'teal' }];
  const sz = chips ? Math.max(32, size) : size;
  return (
    <Entry name="AvatarStack" file="components/display/AvatarStack.jsx" wide dark={navy}
      summary="v2. Who or what is in a segment. Initials on solid accents, 28px, overlapping 4px. Text chips of 3 characters use 32px and do not overlap. The ring matches the surface behind."
      keywords="avatar stack group people initials chips segment v2"
      controls={<React.Fragment>
        <Range label="size" value={sz} min={24} max={36} onChange={setSize} unit="px" />
        <Range label="max" value={max} min={2} max={6} onChange={setMax} />
        <Toggle label="3-letter chips" value={chips} onChange={setChips} />
        <Toggle label="on navy" value={navy} onChange={setNavy} />
      </React.Fragment>}
      code={`<AvatarStack size={${sz}} max={${max}}${navy ? ' ringColor="var(--navy-900)"' : ''} people={[\n  ${chips ? "{ name: 'North America', text: 'NAM' },\n  { name: 'Europe', text: 'EUR', color: 'orange' }," : "{ name: 'Maya Chen', color: 'coral' },\n  { name: 'Luis Ortega', color: 'green' },"}\n  …\n]} />`}
      props={[['people', 'AvatarStackPerson[]', '—', '{ name, text?, src?, color? } — name is read out and shown as the tooltip'], ['size', 'number', '28', 'Use 32 for 3-character chips'], ['max', 'number', '—', 'Show this many, then a +N chip'], ['ringColor', 'string', "'#fff'", 'Match the surface behind: var(--navy-900) on navy']]}>
      <div style={row}>
        <AvatarStack size={sz} max={max} people={people} ringColor={navy ? 'var(--navy-900)' : 'var(--surface-sunken)'} />
        <span style={{ fontSize: 12, color: navy ? 'var(--navy-text-dim)' : 'var(--ink-500)' }}>{people.length} in this segment</span>
      </div>
    </Entry>
  );
}

function DataCardEntry() {
  const [inside, setInside] = React.useState('list');
  const [tab, setTab] = React.useState('All Orders');
  const [selId, setSelId] = React.useState('#1232');
  const [notchX, setNotchX] = React.useState(196);
  const totals = { 'All Orders': 16, Pending: 3, Completed: 12 };
  const rows = ORDERS_A.filter(r => tab === 'All Orders' || r.s === tab);
  const o = rows.find(r => r.id === selId) || rows[0];
  const move = <React.Fragment><Select dark compact options={['Move to Completed', 'Move to Failed']} style={{ flex: 1, minWidth: 0 }} aria-label="Move order" /><IconButton variant="dark" size="sm" label="Move">{Ic.arrowRight(14)}</IconButton></React.Fragment>;
  return (
    <Entry name="NotchedCard" file="components/display/NotchedCard.jsx" wide
      summary="v2. The navy card with a tab cutout in its top edge: the home of a page’s main list, table or board, one per page region. Tabs are filters or views, 2–4 of them, 36px high with a 10px radius; the active one is solid brand with a white count chip. The surface behind the card must be a flat color and notchBg must match it. Keep the title short so it clears the notch. Click a tab or a row."
      keywords="notched card notch tab cutout navy list table board filter view v2 style a"
      controls={<React.Fragment>
        <Seg label="inside" value={inside} options={[{ value: 'list', label: 'list + detail' }, { value: 'rows', label: 'full-width rows' }, { value: 'board', label: 'board' }]} onChange={setInside} />
        <Range label="notchX" value={notchX} min={170} max={360} step={2} onChange={setNotchX} unit="px" />
      </React.Fragment>}
      code={`<NotchedCard title="Recent Orders" notchX={${notchX}} defaultValue="All Orders"\n  notchBg="var(--surface-page)"   {/* the flat color behind the card */}\n  tabs={[{ label: 'All Orders', count: 16 }, { label: 'Pending', count: 3 }, { label: 'Completed', count: 12 }]}\n  action={<IconButton variant="dark" size="sm" label="Export orders">{Ic.download(15)}</IconButton>}>\n${inside === 'board' ? '  <div tabIndex={0} role="region" aria-label="Orders board, scrolls sideways"\n    style={{ display: \'flex\', gap: 10, overflowX: \'auto\' }}>\n    <BoardLane title="Pending" count={3}>…</BoardLane>\n  </div>' : inside === 'rows' ? '  <ListRow header columns="110px 92px 76px" title="Order">…</ListRow>\n  {orders.map(r => <ListRow key={r.id} columns="110px 92px 76px" … />)}' : '  <div style={{ display: \'grid\', gridTemplateColumns: \'56fr 44fr\', gap: 18, alignItems: \'start\' }}>\n    <div>{/* header ListRow, then data ListRows */}</div>\n    <DetailPanel overline="Order details" title="#1232">…</DetailPanel>\n  </div>'}\n  {/* foot: a dim count line, a dark Button */}\n</NotchedCard>`}
      props={[['tabs', 'Array<string | NotchedTab>', '[]', '2 to 4 filter or view tabs: { label, value?, count?, icon? }'], ['value / defaultValue', 'string', 'first tab'], ['onChange', '(value: string) => void', '—'], ['title', 'string', '—', 'Top-left, beside the notch; keep it short'], ['action', 'React.ReactNode', '—', 'Top-right'], ['notchX', 'number | string', '240', 'Where the notch starts from the left edge; keep it clear of the title'], ['notchBg', 'string', "'var(--surface-page)'", 'Must equal the flat color behind the card, or the notch shows as a patch'], ['dark', 'boolean', 'true', 'The notch is designed for the navy card'], ['padding', 'number', '18']]}>
      <NotchedCard title="Recent Orders" notchX={notchX} notchBg="var(--surface-sunken)" value={tab} onChange={setTab}
        tabs={Object.keys(totals).map(k => ({ label: k, count: totals[k] }))}
        action={<span style={{ display: 'flex', gap: 8 }}>
          <IconButton variant="dark" size="sm" label="Export orders">{Ic.download(15)}</IconButton>
          <IconButton variant="dark" size="sm" label="More actions">{Ic.dots(15)}</IconButton>
        </span>}>
        {inside === 'list' && (
          <div style={{ display: 'grid', gridTemplateColumns: '56fr 44fr', gap: 18, alignItems: 'start' }}>
            <div>
              <ListRow header columns="92px 76px" title="Order"><span>Status</span><span style={{ textAlign: 'right' }}>Amount</span></ListRow>
              {rows.map(r => (
                <ListRow key={r.id} columns="92px 76px" selected={r.id === o.id} onClick={() => setSelId(r.id)}
                  leading={<Avatar name={r.who} size={28} color={r.color} />}
                  title={<span style={monoA}>{r.id}</span>} subtitle={r.who + ' · ' + r.date}>
                  <span><Badge status={r.st}>{r.s}</Badge></span>
                  <span style={{ ...monoA, fontWeight: 600, textAlign: 'right' }}>${r.amt}</span>
                </ListRow>
              ))}
            </div>
            <DetailPanel overline="Order details" title={<span style={monoA}>{o.id}</span>}
              meta={<React.Fragment><Badge status={o.st}>{o.s}</Badge><span>{o.co} · {o.who}, {o.role}</span></React.Fragment>}
              footer={<React.Fragment>
                <span>Balance due <b style={{ ...monoA, color: '#fff', marginLeft: 6 }}>${o.amt}</b></span>
                <span style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <IconButton variant="dark" size="sm" label="Copy payment link">{Ic.link(15)}</IconButton>
                  <Button size="sm" variant="outline" icon={Ic.mail(14)}>Send reminder</Button>
                </span>
              </React.Fragment>}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 8 }}>
                {ITEMS_A.map(([col, icon, amt, name]) => (
                  <Tile key={name} label={name} icon={<IconTile color={col} size={26}>{Ic[icon](12)}</IconTile>} value={'$' + amt} mono />
                ))}
                <Tile empty label="Add item" icon={Ic.plus(14)} />
              </div>
            </DetailPanel>
          </div>
        )}
        {inside === 'rows' && (
          <div>
            <ListRow header columns="150px 110px 92px 76px" title="Order"><span>Company</span><span>Date</span><span>Status</span><span style={{ textAlign: 'right' }}>Amount</span></ListRow>
            {rows.map(r => (
              <ListRow key={r.id} columns="150px 110px 92px 76px" leading={<Avatar name={r.who} size={28} color={r.color} />}
                title={<span style={monoA}>{r.id}</span>} subtitle={r.who + ' · ' + r.role}>
                <span>{r.co}</span>
                <span style={{ fontVariantNumeric: 'tabular-nums' }}>{r.date}</span>
                <span><Badge status={r.st}>{r.s}</Badge></span>
                <span style={{ ...monoA, fontWeight: 600, textAlign: 'right' }}>${r.amt}</span>
              </ListRow>
            ))}
          </div>
        )}
        {inside === 'board' && (
          <div tabIndex={0} role="region" aria-label="Orders board, scrolls sideways" style={{ display: 'flex', alignItems: 'flex-start', gap: 10, overflowX: 'auto', paddingBottom: 12 }}>
            <BoardLane title="Pending" count={3} more={1}>
              <BoardCard title="Northwind Labs · #1232" meta={<React.Fragment><span>Due</span><span style={dateA}>20 May 2026</span><Badge status="warning" dot>in 2 days</Badge></React.Fragment>} footer={move} />
              <BoardCard title="Harbor & Pine · #1229" meta={<React.Fragment><span>Due</span><span style={dateA}>24 May 2026</span></React.Fragment>} />
            </BoardLane>
            <BoardLane title="Completed" count={12} more={10}>
              <BoardCard title="Brightwave · #1234" meta={<React.Fragment><span>Paid</span><span style={dateA}>22 May 2026</span></React.Fragment>} />
              <BoardCard title="Fieldnote · #1233" meta={<React.Fragment><span>Paid</span><span style={dateA}>21 May 2026</span></React.Fragment>} />
            </BoardLane>
            <BoardLane title="Failed" count={1}>
              <BoardCard title="Loomstack · #1230" meta={<React.Fragment><span>Declined</span><span style={dateA}>18 May 2026</span><Badge status="danger">Failed</Badge></React.Fragment>} footer={move} />
            </BoardLane>
            <BoardLane title="Refunded" count={0} emptyLabel="No refunds this month" />
          </div>
        )}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, padding: '12px 8px 2px' }}>
          <span style={{ fontSize: 12, color: 'var(--navy-text-muted)' }}>{inside === 'board' ? 'Showing 5 of 16' : 'Showing ' + rows.length + ' of ' + totals[tab]}</span>
          <Button size="sm" variant="dark">View all orders</Button>
        </div>
      </NotchedCard>
    </Entry>
  );
}

function ListRowEntry() {
  const [leading, setLeading] = React.useState(true);
  const [subtitle, setSubtitle] = React.useState(true);
  const [sel, setSel] = React.useState(1);
  const [long, setLong] = React.useState(false);
  const [light, setLight] = React.useState(false);
  const kinds = [['brand', 'file', 'Invoice sent'], ['orange', 'message', long ? 'Customer asked to change the billing contact and the delivery address before the renewal' : 'Customer replied'], ['purple', 'send', 'Reminder scheduled']];
  const list = (
    <div>
      <ListRow header dark={!light} columns="96px 84px" title="Activity"><span>Status</span><span style={{ textAlign: 'right' }}>When</span></ListRow>
      {kinds.map(([col, icon, title], i) => (
        <ListRow key={icon} dark={!light} columns="96px 84px" selected={i === sel} onClick={() => setSel(i)} title={title}
          subtitle={subtitle ? ['Order #1234 · Brightwave', 'Order #1232 · Northwind Labs', 'Order #1231 · Kestrel Data'][i] : undefined}
          leading={leading ? <IconTile color={col} size={26}>{Ic[icon](12)}</IconTile> : undefined}>
          <span><Badge status={['success', 'warning', 'brand'][i]}>{['Sent', 'Waiting', 'Follow up'][i]}</Badge></span>
          <span style={{ textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{['22 May', '20 May', '19 May'][i]}</span>
        </ListRow>
      ))}
    </div>
  );
  return (
    <Entry name="ListRow" file="components/display/ListRow.jsx" dark={!light}
      summary="v2. The compact row for lists in a card: 40px with a 4px gap. Title up to two lines, one dim subtitle line, an optional 26px leading IconTile that encodes a kind (the icon differs too, never color alone), then aligned cells. selected is solid brand and means open in the DetailPanel. Give the header row and every data row the same columns. With onClick the row is a button: Enter and Space work. A cell may hold a small Sparkline or a bare SegmentBar. In a full-width list a row can open in place: set expanded with selected and put its DetailPanel right under the row."
      keywords="list row compact dense table selected leading tile cells columns v2"
      controls={<React.Fragment>
        <Toggle label="leading tile" value={leading} onChange={setLeading} />
        <Toggle label="subtitle" value={subtitle} onChange={setSubtitle} />
        <Toggle label="two-line title" value={long} onChange={setLong} />
        <Toggle label="light (white card)" value={light} onChange={setLight} />
      </React.Fragment>}
      code={`<ListRow header columns="96px 84px" title="Activity"${light ? ' dark={false}' : ''}>\n  <span>Status</span><span>When</span>\n</ListRow>\n<ListRow columns="96px 84px" selected={open} onClick={() => setOpen(true)}${light ? ' dark={false}' : ''}\n  title="Customer replied"${subtitle ? '\n  subtitle="Order #1232 · Northwind Labs"' : ''}${leading ? '\n  leading={<IconTile color="orange" size={26}>{Ic.message(12)}</IconTile>}' : ''}>\n  <span><Badge status="warning">Waiting</Badge></span>\n  <span>20 May</span>\n</ListRow>`}
      props={[['title', 'React.ReactNode', '—', 'Up to two lines, then cut'], ['subtitle', 'React.ReactNode', '—', 'One dim line; truncates'], ['leading', 'React.ReactNode', '—', '26px IconTile or avatar'], ['columns', 'string', '—', 'Grid tracks for the cells after the title, e.g. "96px 84px". Same value on the header and every row'], ['selected', 'boolean', 'false', 'Brand fill: this row is open in the DetailPanel'], ['expanded', 'boolean', '—', 'For a row that opens in place: true while its DetailPanel shows right under it. Sets aria-expanded; pair it with selected'], ['header', 'boolean', 'false', 'Renders the overline header row'], ['dark', 'boolean', 'true', 'Navy rows, or light rows for a white card'], ['clamp', 'number', '2', 'Lines of title before it is cut'], ['onClick', '(e) => void', '—', 'Makes the row a button'], ['children', 'React.ReactNode', '—', 'One node per track in columns']]}>
      {light ? <Card>{list}</Card> : list}
    </Entry>
  );
}

function DetailPanelEntry() {
  const [cols, setCols] = React.useState(2);
  const [footer, setFooter] = React.useState(true);
  const [empty, setEmpty] = React.useState(true);
  const [bars, setBars] = React.useState(true);
  return (
    <Entry name="DetailPanel · Tile" file="components/display/" dark
      summary="v2. The selected row in full, on navy-800 beside the list. Overline, title, a Badge line, then a 2 or 4 column grid of Tiles (one fact each), then SegmentBars for dates, then a footer strip with the actions. Tile empty, hatched and dashed, is the nothing-here-yet or add slot. Make the panel sticky when the list can outgrow it."
      keywords="detail panel tile fact selected side inspector hatched empty slot v2"
      controls={<React.Fragment>
        <Seg label="tile grid" value={cols} options={[{ value: 2, label: '2' }, { value: 4, label: '4' }]} onChange={setCols} />
        <Toggle label="empty tile" value={empty} onChange={setEmpty} />
        <Toggle label="segment bars" value={bars} onChange={setBars} />
        <Toggle label="footer" value={footer} onChange={setFooter} />
      </React.Fragment>}
      code={`<DetailPanel sticky overline="Order details" title="#1232"\n  meta={<><Badge status="warning">Pending</Badge><span>Northwind Labs · Priya Nair</span></>}${footer ? '\n  footer={<><span>Balance due $99.00</span><Button size="sm" variant="outline">Send reminder</Button></>}' : ''}>\n  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(${cols}, minmax(0, 1fr))', gap: 8 }}>\n    <Tile label="SaaS UI Kit" value="$49.00" mono\n      icon={<IconTile color="purple" size={26}>{Ic.box(12)}</IconTile>} />\n    <Tile label="Payment due" icon={Ic.calendar(14)} value="20 May 2026"\n      note={<Badge status="warning" dot>in 2 days</Badge>} />${empty ? '\n    <Tile empty label="Add item" icon={Ic.plus(14)} />' : ''}\n  </div>${bars ? '\n  <SegmentBar dark date label="Payment due" value="20 May 2026" percent={73} />' : ''}\n</DetailPanel>`}
      props={[['DetailPanel.overline', 'string', '—', 'Small caps label'], ['DetailPanel.title', 'React.ReactNode', '—'], ['DetailPanel.meta', 'React.ReactNode', '—', 'A Badge and a short line under the title'], ['DetailPanel.footer', 'React.ReactNode', '—', 'Bottom strip: a note on the left, buttons on the right'], ['DetailPanel.sticky', 'boolean | number', '—', 'Stick while the list scrolls; a number is the top offset (default 84)'], ['Tile.label', 'string', '—', 'Required'], ['Tile.icon', 'React.ReactNode', '—', '14px icon, or a 26px IconTile'], ['Tile.value', 'React.ReactNode', '—'], ['Tile.note', 'React.ReactNode', '—', 'Dim line or a Badge under the value'], ['Tile.mono', 'boolean', 'false', 'JetBrains Mono for amounts and IDs'], ['Tile.empty', 'boolean', 'false', 'Hatched, dashed slot']]}>
      <DetailPanel overline="Order details" title={<span style={monoA}>#1232</span>}
        meta={<React.Fragment><Badge status="warning">Pending</Badge><span>Northwind Labs · Priya Nair, Head of Operations</span></React.Fragment>}
        footer={footer ? <React.Fragment>
          <span>Balance due <b style={{ ...monoA, color: '#fff', marginLeft: 6 }}>$99.00</b></span>
          <span style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <IconButton variant="dark" size="sm" label="Copy payment link">{Ic.link(15)}</IconButton>
            <Button size="sm" variant="outline" icon={Ic.mail(14)}>Send reminder</Button>
          </span>
        </React.Fragment> : undefined}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(' + cols + ', minmax(0, 1fr))', gap: 8 }}>
          <Tile label="SaaS UI Kit" icon={<IconTile color="purple" size={26}>{Ic.box(12)}</IconTile>} value="$49.00" mono />
          <Tile label="Analytics Plus" icon={<IconTile color="orange" size={26}>{Ic.trend(12)}</IconTile>} value="$30.00" mono />
          <Tile label="Payment due" icon={Ic.calendar(14)} value="20 May 2026" note={<Badge status="warning" dot>in 2 days</Badge>} />
          {empty ? <Tile empty label="Add item" icon={Ic.plus(14)} /> : <Tile label="Cloud Storage" icon={<IconTile color="green" size={26}>{Ic.cloud(12)}</IconTile>} value="$20.00" mono />}
        </div>
        {bars ? (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, padding: '0 6px' }}>
            <SegmentBar dark date label="Payment due" value="20 May 2026" percent={73} />
            <SegmentBar dark date label="Renewal" value="1 Jun 2026" percent={40} />
          </div>
        ) : null}
      </DetailPanel>
    </Entry>
  );
}

function RaisedPanelEntry() {
  const [holds, setHolds] = React.useState('tiles');
  const [title, setTitle] = React.useState(true);
  const body = holds === 'tiles' ? (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
      <Tile label="SaaS UI Kit" value="$7,540" mono /><Tile label="Dashboard Pro" value="$5,300" mono />
    </div>
  ) : holds === 'stat' ? (
    <Stat dark overline label="Revenue" unit="$" value="24.8K" size={36} delta={12.5} deltaLabel="vs April" inline />
  ) : (
    <div style={{ display: 'grid', gap: 12 }}>
      <SegmentBar dark label="Week 1" value="$9.4K" percent={75} /><SegmentBar dark label="Week 2" value="$8.1K" percent={65} />
    </div>
  );
  const inner = {
    tiles: '<Tile label="SaaS UI Kit" value="$7,540" mono />\n  <Tile label="Dashboard Pro" value="$5,300" mono />',
    stat: '<Stat dark overline label="Revenue" unit="$" value="24.8K" delta={12.5} inline />',
    bars: '<SegmentBar dark label="Week 1" value="$9.4K" percent={75} />\n  <SegmentBar dark label="Week 2" value="$8.1K" percent={65} />',
  }[holds];
  return (
    <Entry name="RaisedPanel" file="components/display/RaisedPanel.jsx" dark
      summary="v2. The plain raised panel inside a navy card, for a chart, a Stat, Tiles or SegmentBars that are not about a selected row (that is the DetailPanel). navy-800, 18px radius, no shadow, 12px between panels. Never nest one in another. ListRows and dark TabColumns are navy-800 themselves, so they sit straight on the card, never inside a RaisedPanel."
      keywords="raised panel navy surface container cockpit bento tiles v2"
      controls={<React.Fragment>
        <Seg label="holds" value={holds} options={[{ value: 'tiles', label: 'tiles' }, { value: 'stat', label: 'stat' }, { value: 'bars', label: 'bars' }]} onChange={setHolds} />
        <Toggle label="title and action" value={title} onChange={setTitle} />
      </React.Fragment>}
      code={'<RaisedPanel' + (title ? ' title="Top products"\n  action={<IconButton variant="dark" size="sm" label="Open products">{Ic.arrowUpRight(15)}</IconButton>}' : '') + '>\n  ' + inner + '\n</RaisedPanel>'}
      props={[['title', 'string', '—', '14px/700, top-left'], ['action', 'React.ReactNode', '—', 'Top-right, e.g. a dark IconButton'], ['padding', 'number', '16'], ['children', 'React.ReactNode', '—', 'A chart, a Stat, Tiles or SegmentBars. Never ListRows, TabColumns or another RaisedPanel']]}>
      <RaisedPanel title={title ? 'Top products' : undefined}
        action={title ? <IconButton variant="dark" size="sm" label="Open products">{Ic.arrowUpRight(15)}</IconButton> : undefined}>{body}</RaisedPanel>
    </Entry>
  );
}

function StatEntry() {
  const [dark, setDark] = React.useState(true);
  const [inline, setInline] = React.useState(true);
  const [falling, setFalling] = React.useState(false);
  const [size, setSize] = React.useState(36);
  const stat = falling
    ? <Stat dark={dark} overline label="Refund rate" value="1.8" suffix="%" size={size} delta={-0.3} good deltaLabel="vs April" inline={inline} />
    : <Stat dark={dark} overline label="Revenue" unit="$" value="24.8K" size={size} delta={12.5} deltaLabel="vs April" inline={inline} />;
  return (
    <Entry name="Stat" file="components/display/Stat.jsx" dark={dark}
      summary="v2. One number with its small dim unit, a label and a change line, without a card of its own. Use it as the headline of a RaisedPanel, a DetailPanel or a light Card. Two to four numbers about the same thing on a light surface are a KpiPanel. The arrow shows which way the number moved; good says whether that is good news, so a falling refund rate is green with a down arrow."
      keywords="stat number kpi unit delta change headline navy v2"
      controls={<React.Fragment>
        <Range label="size" value={size} min={28} max={44} onChange={setSize} unit="px" />
        <Toggle label="dark" value={dark} onChange={setDark} />
        <Toggle label="inline change" value={inline} onChange={setInline} />
        <Toggle label="a fall that is good" value={falling} onChange={setFalling} />
      </React.Fragment>}
      code={'<Stat' + (dark ? ' dark' : '') + ' overline label="' + (falling ? 'Refund rate' : 'Revenue') + '"' + (falling ? ' value="1.8" suffix="%"' : ' unit="$" value="24.8K"') + ' size={' + size + '}\n  delta={' + (falling ? '-0.3} good' : '12.5}') + ' deltaLabel="vs April"' + (inline ? ' inline' : '') + ' />'}
      props={[['value', 'string | number', '—', 'Required'], ['label', 'string', '—', 'Dim label above the number'], ['overline', 'boolean', 'false', 'Sets the label as an 11px caps overline'], ['unit', 'string', '—', 'Small dim prefix, e.g. $'], ['suffix', 'string', '—', 'Small dim text after the number'], ['delta', 'number | string', '—', 'The sign turns the arrow'], ['deltaLabel', 'string', "'vs last month'"], ['good', 'boolean', 'up is good', 'Whether the change is good news; set true for a falling churn or refund rate'], ['size', 'number', '32', 'Number size, 28 to 44'], ['dark', 'boolean', 'false', 'On navy surfaces'], ['inline', 'boolean', 'false', 'Change beside the number instead of under it']]}>
      {dark ? <RaisedPanel padding={18}>{stat}</RaisedPanel> : <Card>{stat}</Card>}
    </Entry>
  );
}

function BoardEntry() {
  const [emptyLane, setEmptyLane] = React.useState(true);
  const [ctrl, setCtrl] = React.useState(true);
  const [more, setMore] = React.useState(2);
  const move = ctrl ? <React.Fragment><Select dark compact options={['Move to Completed', 'Move to Failed']} style={{ flex: 1, minWidth: 0 }} aria-label="Move order" /><IconButton variant="dark" size="sm" label="Move">{Ic.arrowRight(14)}</IconButton></React.Fragment> : undefined;
  return (
    <Entry name="BoardLane · BoardCard" file="components/display/" dark wide
      summary="v2. A board lives inside a NotchedCard. Lanes are 240px on navy-800; cards are navy-700 with a title, one meta line and one controls row. The lane row scrolls sideways and is a focusable, labelled region, so the arrow keys scroll it. Show the count in every lane header. An empty lane shows the hatched placeholder."
      keywords="board lane card kanban column stage pipeline drag v2"
      controls={<React.Fragment>
        <Toggle label="controls row" value={ctrl} onChange={setCtrl} />
        <Toggle label="empty lane" value={emptyLane} onChange={setEmptyLane} />
        <Range label="more" value={more} min={0} max={5} onChange={setMore} />
      </React.Fragment>}
      code={`<div tabIndex={0} role="region" aria-label="Orders board, scrolls sideways"\n  style={{ display: 'flex', alignItems: 'flex-start', gap: 10, overflowX: 'auto' }}>\n  <BoardLane title="Pending" count={3}${more ? ' more={' + more + '} onMore={showMore}' : ''}>\n    <BoardCard title="Northwind Labs · #1232"\n      meta={<><span>Due</span><span>20 May 2026</span><Badge status="warning" dot>in 2 days</Badge></>}${ctrl ? '\n      footer={<><Select dark compact options={[…]} aria-label="Move order" />\n               <IconButton variant="dark" size="sm" label="Move">{Ic.arrowRight(14)}</IconButton></>}' : ''} />\n  </BoardLane>${emptyLane ? '\n  <BoardLane title="Refunded" count={0} emptyLabel="No refunds this month" />' : ''}\n</div>`}
      props={[['BoardLane.title', 'string', '—', 'Required'], ['BoardLane.count', 'number', '—', 'Show it in every lane header'], ['BoardLane.more / onMore', 'number / () => void', '—', 'Cards not shown yet: renders a “Show N more” button'], ['BoardLane.emptyLabel', 'string', "'Nothing here'", 'Text for the hatched placeholder'], ['BoardLane.width', 'number', '240'], ['BoardCard.title', 'React.ReactNode', '—', 'Required'], ['BoardCard.meta', 'React.ReactNode', '—', 'Label, date and a Badge; wraps'], ['BoardCard.footer', 'React.ReactNode', '—', 'Controls row: a compact dark Select and an IconButton']]}>
      <div tabIndex={0} role="region" aria-label="Orders board, scrolls sideways" style={{ display: 'flex', alignItems: 'flex-start', gap: 10, overflowX: 'auto', paddingBottom: 8 }}>
        <BoardLane title="Pending" count={2 + more} more={more}>
          <BoardCard title="Northwind Labs · #1232" meta={<React.Fragment><span>Due</span><span style={dateA}>20 May 2026</span><Badge status="warning" dot>in 2 days</Badge></React.Fragment>} footer={move} />
          <BoardCard title="Harbor & Pine · #1229" meta={<React.Fragment><span>Due</span><span style={dateA}>24 May 2026</span></React.Fragment>} footer={move} />
        </BoardLane>
        {emptyLane ? <BoardLane title="Refunded" count={0} emptyLabel="No refunds this month" /> : (
          <BoardLane title="Refunded" count={1}>
            <BoardCard title="Kestrel Data · #1228" meta={<React.Fragment><span>Refunded</span><span style={dateA}>17 May 2026</span></React.Fragment>} />
          </BoardLane>
        )}
        <BoardLane title="Completed" count={12} more={10}>
          <BoardCard title="Brightwave · #1234" meta={<React.Fragment><span>Paid</span><span style={dateA}>22 May 2026</span></React.Fragment>} />
          <BoardCard title="Fieldnote · #1233" meta={<React.Fragment><span>Paid</span><span style={dateA}>21 May 2026</span></React.Fragment>} />
        </BoardLane>
        <BoardLane title="Failed" count={1}>
          <BoardCard title="Loomstack · #1230" meta={<React.Fragment><span>Declined</span><span style={dateA}>18 May 2026</span><Badge status="danger">Failed</Badge></React.Fragment>} footer={move} />
        </BoardLane>
      </div>
    </Entry>
  );
}

function RefFormsDisplay() {
  return (
    <React.Fragment>
      <Section id="forms" eyebrow="Components" title="Forms &amp; Controls" keywords="button input form control field selection upload"
        rules="Eleven primitives cover every input in the product. Labels sit above fields at 12–13px/600, controls are 38px tall (32 dense, 44 touch), and every one of them shows --focus-ring on keyboard focus. Switch to the Code or Props tab on any card for the exact API.">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(430px, 1fr))', gap: 18 }}>
          <ButtonEntry /><IconButtonEntry /><InputEntry /><SelectionEntry /><TextareaSelectEntry /><FileUploadEntry />
        </div>
        <Grid cols="1fr 1fr" gap={12} style={{ marginTop: 18 }}>
          <Rule good title="One primary per view">Everything else is secondary, outline or ghost. Glow belongs to a single hero CTA.</Rule>
          <Rule title="Two primary buttons side by side">Competing calls to action flatten the hierarchy — pair primary with outline instead.</Rule>
        </Grid>
      </Section>

      <Section id="display" eyebrow="Components" title="Surfaces, Identity &amp; Data Display" keywords="card glass icontile statcard badge pill avatar tooltip table empty state"
        rules="Two card worlds, one page: white light cards and KPI panels for numbers and forms; dark navy cards for dense data (charts, tables, lists, boards). Cards and panels are 24px in v2. Numbers that describe the same thing share one KpiPanel. IconTile is the signature motif that gives lists their personality. Tables ride on a dark card."
      >
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(430px, 1fr))', gap: 18 }}>
          <CardEntry /><KpiPanelEntry /><StatCardEntry /><IconTileEntry /><BadgePillEntry /><AvatarEntry /><AvatarStackEntry /><TableEntry /><GlassPanelEntry /><EmptyStateEntry />
        </div>
        <Grid cols="1fr 1fr" gap={12} style={{ marginTop: 18 }}>
          <Rule good title="Dark card for anything dense">Charts, tables, lists and boards read better on navy. Light cards and KPI panels carry the numbers and the forms.</Rule>
          <Rule title="A third card style">No tinted cards, no accent-filled cards, no full dark Card inside a dark Card. Depth inside a navy card comes from its two raised tones.</Rule>
          <Rule good title="One panel for numbers that belong together">Revenue, orders and average order value describe the same month: one KpiPanel, one hairline, one footer.</Rule>
          <Rule title="Four StatCards in a row">That was v1. Keep StatCard for a lone KPI that carries its own sparkline or chart.</Rule>
        </Grid>
      </Section>

      <Section id="data" eyebrow="Components" title="Lists, Detail &amp; Boards" keywords="notched card list row detail panel tile board lane card navy v2 style a"
        rules="New in v2. The page’s main list, table or board lives in one navy NotchedCard. Inside it, depth comes from two raised navy tones, at most three levels: card (navy-900), then row, lane, raised panel or detail panel (navy-800), then tile or board card (navy-700). A list and the thing you picked from it share the card: click a row and it opens in the DetailPanel beside it.">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(430px, 1fr))', gap: 18, alignItems: 'start' }}>
          <DataCardEntry /><ListRowEntry /><DetailPanelEntry /><RaisedPanelEntry /><StatEntry /><BoardEntry />
        </div>
        <Grid cols="1fr 1fr" gap={12} style={{ marginTop: 18 }}>
          <Rule good title="One NotchedCard per page region">Its tabs are the filters or views that used to sit above the table. Two to four of them.</Rule>
          <Rule title="A notch over a gradient">The cutout is painted in notchBg. Over a gradient or an image it shows as a patch: set notchBg by hand or move the card to a flat band.</Rule>
          <Rule good title="Kind = color and icon together">A leading IconTile tells kinds apart by its icon as well as its color. A passed date may be dimmed only beside the date itself.</Rule>
          <Rule title="Shrinking text to hold 40px">A two-line title grows the row. Controls inside rows and board cards are 30px with at least 6px between them.</Rule>
        </Grid>
      </Section>
    </React.Fragment>
  );
}

Object.assign(window, { BBComponentsA: { RefFormsDisplay } });
})();
