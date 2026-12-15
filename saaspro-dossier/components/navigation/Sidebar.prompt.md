App sidebar; brand pill = active route. Design rule: solid `--brand-500` by default; gradient pill only when the design calls for it (wrap the region in `data-gradients`).

\`\`\`jsx
<Sidebar items={[{label:'Overview',icon:<HomeIcon/>},{label:'Orders',icon:<BoxIcon/>,badge:4}]} active="Overview" />
\`\`\`
