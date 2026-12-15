One number with its unit, label and change, without a card. Use it as the headline of a RaisedPanel, a DetailPanel or a light Card. Two to four numbers about the same thing on a light surface are a KpiPanel instead. The arrow shows which way the number moved; `good` says whether that is good news, so a falling refund rate reads green.

```jsx
<Stat dark overline label="Revenue" unit="$" value="24.8K" size={36} delta={12.5} deltaLabel="vs April" inline />
<Stat label="Refund rate" value="1.8" suffix="%" delta={-0.3} good />
```
