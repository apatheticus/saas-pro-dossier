Compact list row. Use inside NotchedCard or a dark Card instead of Table when rows need a tile, a badge or controls. Same `columns` on the header and every row. A cell may hold a small Sparkline or a `bare` SegmentBar. In a full-width list a row can open in place: set `expanded` with `selected` and render its DetailPanel right under the row.

```jsx
<ListRow header columns="104px 108px" title="Opportunity"><span style={{ textAlign: 'right' }}>Value</span><span>Responses due</span></ListRow>
<ListRow columns="104px 108px" selected onClick={open}
  leading={<IconTile color="green" size={26}>{I.edit(12)}</IconTile>}
  title="Business and Integration Support for DOT OCDIO" subtitle="DOT Office of the Chief Digital and Information Officer">
  <span style={{ fontFamily: 'var(--font-mono)', textAlign: 'right' }}>$7,500,000</span><span>25 Nov 2026</span>
</ListRow>
```
