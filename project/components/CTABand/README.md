The closing call to action: one Light Teal block on Beige, text in its dark partner `#0A2E1C`. One primary button; add a second, quieter one only when the page truly has two asks.

```jsx
<CTABand eyebrow="Take part" serifLine="Make opportunity *as universal as talent.*" body="One line.">
  <Button size="lg" variant="onColor">Donate</Button>
</CTABand>
```

Use `Button variant="onColor"` for the main button and `variant="onColorOutline"` for a second one. `title` gives an MD IO heading in place of the Simula line.

The words and numbers in this example are made up to show the layout. They are not U-GO facts: use `FACTS.md`, what the person supplied, or `[PLACEHOLDERS]`.

It renders as a Light Teal block on the Beige page with dark text. On a web page use `Button variant="onColor"` (and `onColorOutline` for a second). On paper leave out buttons and the logo, and put the contact line in the body. Children may be any content, for example a line holding a `<span class="ugo-placeholder">[EMAIL]</span>`.
