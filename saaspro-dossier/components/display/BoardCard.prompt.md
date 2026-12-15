Board card. Keep to a title, one meta line and one controls row.

```jsx
<BoardCard title="FDA On-Site Records Information Management IDIQ"
  meta={<><span>Proposal due</span><b>1 Dec 2026</b><Badge status="warning" dot>in 12 days</Badge></>}
  footer={<><Select dark compact options={['Proposal submittal decision']} style={{ flex: 1, minWidth: 0 }} /><IconButton variant="dark" size="sm" label="Move">{I.arrowRight(14)}</IconButton></>} />
```
