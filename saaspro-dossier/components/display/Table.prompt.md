Data table. \`mono\` columns for IDs and amounts; \`render\` for Badge cells.

\`\`\`jsx
<Table dark columns={[{header:'Order',key:'id',mono:true},{header:'Status',render:r=><Badge status="success">{r.s}</Badge>}]} rows={data} />
\`\`\`
