The first page of a report, proposal or handout: logo, title, a Simula subtitle, a date and author line, and one image made for the subject. It ends the page when printed.

```jsx
<DocCover
  eyebrow="Annual report · 2026"
  title="Where the scholarships went"
  subtitle="Talent is universal, *opportunity is not*"
  meta="Prepared for donors · March 2026"
  logoSrc={logo}
  imageSrc={coverImage} imageAlt="What the image shows"
/>
```

The consumer provides the logo and the image. Every cover is Beige (the `tone` prop no longer gives a dark cover). Pass the standard logo.

The words and numbers in this example are made up to show the layout. They are not U-GO facts: use `FACTS.md`, what the person supplied, or `[PLACEHOLDERS]`.
