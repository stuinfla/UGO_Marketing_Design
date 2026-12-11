Long-form text with document typography, for reports, proposals, letters and articles. Put ordinary headings, paragraphs, lists and links inside it.

```jsx
<Prose>
  <h2>What the programme does</h2>
  <p className="ugo-standfirst">A Simula standfirst opens the section.</p>
  <p>Body copy…</p>
  <ul><li>Short, parallel items</li></ul>
</Prose>
```

`columns={2}` flows long text into two columns when there is room. Use it inside a `Section`. Figures, callouts and tables placed inside it are kept whole across page breaks.
