Detail panel for the selected row. Only inside a dark card. Hold Tiles in a 2 or 4 column grid.

```jsx
<DetailPanel sticky overline="Opportunity" title="Business and Integration Support for DOT OCDIO"
  meta={<Badge>Entered by hand</Badge>}
  footer={<><span>Opens in the workspace</span><Button size="sm" variant="dark">Edit</Button></>}>
  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
    <Tile label="Estimated value" value="$7,500,000" mono />
    <Tile empty label="Sources" value="None cited" />
  </div>
</DetailPanel>
```
