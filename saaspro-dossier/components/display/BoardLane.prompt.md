Board lane. The row of lanes scrolls sideways, so make the row a focusable region with a label.

```jsx
<div tabIndex={0} role="region" aria-label="Pipeline board, scrolls sideways" style={{ display: 'flex', alignItems: 'flex-start', gap: 10, overflowX: 'auto', paddingBottom: 12 }}>
  <BoardLane title="Bid decision" count={4}>
    <BoardCard title="Cloud Enablement Support" meta={<><span>Proposal due</span><b>10 Dec 2026</b></>} />
  </BoardLane>
  <BoardLane title="Data use agreement qualification" count={0} emptyLabel="No pursuits at this gate" />
</div>
```
