Horizontal bars with every value written out, so the chart reads without colour and in greyscale.

```jsx
<BarChart
  title="Women who do not attend university"
  unit="%" max={100} source="U-GO brand package"
  data={[{ label: "Cambodia", value: 96, highlight: true }, { label: "Nepal", value: 48 }]}
/>
```

The title states the finding. Bars are Dark Teal (dark) `#1C3B40`; `highlight` marks one in Orange; `tone` sets a specific hue. Always give `source`. Up to about eight rows; sort by value unless the order means something.

The words and numbers in this example are made up to show the layout. They are not U-GO facts: use `FACTS.md`, what the person supplied, or `[PLACEHOLDERS]`.
