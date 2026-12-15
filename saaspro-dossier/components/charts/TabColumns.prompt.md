Tab-column chart. Heights are not zero-based (labels need room), so always show the number. Use bars instead when labels are long or there are more than 7.

```jsx
<Card padding={22} style={{ paddingBottom: 0, overflow: 'hidden' }}>
  <TabColumns items={[{ label: 'Direct', value: 50, display: '50%' }, { label: 'Organic', value: 30, display: '30%' }]} />
</Card>
```
