Navy data card with notched tabs. One per page region. The page behind it must be a flat color and `notchBg` must match it (default `--surface-page`).

```jsx
<NotchedCard title="89 pursuits" notchX={226} defaultValue="All"
  tabs={[{ label: 'All', count: 89 }, { label: 'At a gate', count: 26 }]}>
  <ListRow header columns="196px 300px" title="Pursuit"><span>Stage</span><span>Next key date</span></ListRow>
  <ListRow columns="196px 300px" title="Cloud Enablement Support"><Badge status="brand">Bid decision</Badge><span>20 Nov 2026</span></ListRow>
</NotchedCard>
```
