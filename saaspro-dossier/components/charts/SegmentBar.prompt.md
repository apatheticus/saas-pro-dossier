Striped segment bar. Brand stripes only: it shows a share or progress, never a status. Say in the label what 100% means. The value is mono, which is right for counts and amounts; pass `date` when it is a date. `bare` draws only the bar, for a cell in a ListRow: put the number beside it in mono.

```jsx
<SegmentBar label="Week 1" value="$9.4K" percent={75}>
  <AvatarStack people={[{ name: 'Maya Chen', color: 'coral' }, { name: 'Luis Ortega', color: 'green' }]} />
</SegmentBar>
<SegmentBar dark date label="Proposal due" value="25 Nov 2026" percent={73} />
<SegmentBar dark bare label="Seats used" value="42 of 50" percent={84} />
```
