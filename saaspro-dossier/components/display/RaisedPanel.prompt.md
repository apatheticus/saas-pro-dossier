The plain raised panel inside a navy card (NotchedCard or dark Card). Use it for a chart, a Stat, Tiles or SegmentBars that are not about a selected row; for the selected row use DetailPanel. Never nest one in another. ListRows and dark TabColumns are navy-800 too, so they sit straight on the card, not in a RaisedPanel.

```jsx
<RaisedPanel title="Top products">
  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
    <Tile label="SaaS UI Kit" value="$7,540" mono />
    <Tile label="Dashboard Pro" value="$5,300" mono />
  </div>
</RaisedPanel>
```
