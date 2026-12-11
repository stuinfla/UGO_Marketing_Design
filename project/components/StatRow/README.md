Two to four big numbers with labels and sources. The default way to show figures; no silhouette needed.

```jsx
<StatRow stats={[
  { value: "98", unit: "%", label: "of U-GO scholars advance to the next grade", source: "U-GO brand package" },
  { value: "9", label: "countries" },
]} />
```

Give a `source` for every researched figure; plain counts taken from the brief (3 workshops, 12 weeks) need none. `tone` sets the rule colour per figure (lightTeal, orange, pink, cornflower, lime).

The words and numbers in this example are made up to show the layout. They are not U-GO facts: use `FACTS.md`, what the person supplied, or `[PLACEHOLDERS]`.
