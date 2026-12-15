Header bar. Design rule: solid `--brand-500` by default; brand gradient only when the design calls for it (wrap the region in `data-gradients`).

\`\`\`jsx
<Topbar center={<SearchInput glass />} right={<><IconButton variant="glass" label="Alerts">…</IconButton><Avatar name="John Doe" size={34} /></>} />
\`\`\`
