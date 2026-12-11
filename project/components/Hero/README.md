The opening of a page: a headline, one line, one or two buttons and one strong image. Stacks to a single column on a phone.

```jsx
<Hero
  eyebrow="U-GO AI PROGRAM"
  title="Build with AI, not around it"
  serifLine="Talent is universal, *opportunity is not*"
  body="A twelve-week course for university students."
  imageSrc={heroImage}
  imageAlt="What the image shows"
>
  <Button size="lg">Apply now</Button>
</Hero>
```

The consumer provides the image: generate or supply one for this page's subject and pass its address as `imageSrc`. With `imageAlt` and no `imageSrc` it shows a labelled placeholder; with neither it is text only. To crop the hero image into the brand silhouette, pass `imageShape="silhouette"` and `maskSrc` (a profile file); this is the preferred hero for most U-GO pages. `reverse` puts the image first on wide screens. `imageCaption` adds a caption under the picture: use "Illustrative image" for generated images.

The words and numbers in this example are made up to show the layout. They are not U-GO facts: use `FACTS.md`, what the person supplied, or `[PLACEHOLDERS]`.
