One printed sheet: US Letter (816×1056px) or A4, with 0.75in margins, print type sizes and a footer carrying the document title and page number. Wrap each page of a document in one; put the other components inside.

```jsx
<PaperPage footerTitle="U-GO AI Program · Donor handout" pageNumber={2}>
  <Section eyebrow="The short version" title="Twelve weeks, three parts">…</Section>
  <StatRow stats={[…]} />
</PaperPage>
```

One artboard per page, the artboard fixed to the sheet size. Content past the bottom of the page is cut off: about 880px of height is available on Letter, so move content to the next page instead of squeezing it. Paper is always Beige (the `tone` prop is kept for old pieces and renders Beige). `bleed` removes the margins so a band or image can run to the edge.

The words and numbers in this example are made up to show the layout. They are not U-GO facts: use `FACTS.md`, what the person supplied, or `[PLACEHOLDERS]`.
