Grouped KPI panel. v2 replaces a row of separate StatCards with one panel; put SegmentBars in the footer.

```jsx
<KpiPanel items={[
  { label: 'Total Revenue', unit: '$', value: '24.8K', delta: 12.5 },
  { label: 'Orders', value: '312', delta: 8.2 },
  { label: 'No proposal date', value: '49', sub: 'Of 89 in view', tone: 'warning' },
]}>
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
    <SegmentBar label="Week 1" value="$9.4K" percent={75} />
  </div>
</KpiPanel>
```
