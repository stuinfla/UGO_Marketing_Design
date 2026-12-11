A real table with a caption and a source line. On a phone it scrolls sideways inside its own box so the page never does.

```jsx
<DataTable
  caption="Scholars by country, 2026"
  columns={["Country", "Scholars", "Share"]}
  numeric={[1, 2]}
  rows={[["Nepal", "[N]", "[%]"], ["Tanzania", "[N]", "[%]"]]}
  source="[SOURCE]"
/>
```

Use a table when there are more than about six numbers, or when rows are compared across several columns; otherwise prefer `StatRow` or `BarChart`. The first cell of each row is its heading. Only real figures, with the source.

The words and numbers in this example are made up to show the layout. They are not U-GO facts: use `FACTS.md`, what the person supplied, or `[PLACEHOLDERS]`.
