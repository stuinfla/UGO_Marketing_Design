# Document recipes

Tested page layouts for the Design canvas, built from `PaperPage` and the document components. Copy one, change the words, keep the structure. They fit a US Letter page exactly as written.

| File | Use for |
|---|---|
| `two-page-handout.page1.dc.html` | Page 1 of a handout: cover, the short version in three lines, and the subject's image cropped into the profile silhouette |
| `agenda.one-page.dc.html` | An agenda, schedule or itinerary on one page: about 20 rows in two columns and a notes block |
| `two-page-handout.page2.dc.html` | Page 2: three steps, two figures, and the ask in a Light Teal block |
| `letter.one-page.dc.html` | A one-page letter: thank-you, invitation, update. Logo centred at the top, Simula subject line, David ExtraLight body, signature, contact footer |
| `certificate.landscape.dc.html` | A certificate on landscape Letter (1056×816): logo top centre, MD IO title, the name in Simula, two signature lines, Light Teal frame |

The recipes import the system's components by the canvas's own rule; the addresses in square brackets are filled in when you place the logo and image files.

**Measured heights** (components at the 672px content width of a Letter page, including their spacing):

| Component | Height |
|---|---|
| `DocCover` (logo centred, eyebrow, title of two lines, subtitle, meta line; no image) | about 350px |
| `ImageFrame shape="silhouette"` with caption, in a 7/11 column (the shape sets its own height) | about 490px |
| `ImageFrame` with caption, ratio 3 / 1 | 255px |
| `ImageFrame` with caption, ratio 16 / 9 | 410px |
| `ImageFrame` with caption, ratio 3 / 2 | 480px |
| `Callout` with a title and four two-line bullets | 285px |
| `StatRow`, two or three figures with labels and sources | 150 to 190px |
| `Timeline`, three steps of two lines | 255px |
| `CTABand` with a serif line and two lines of body, no logo | 190px |
| `Section` heading (eyebrow and title) above its content | 90px |
| `Prose`, a standfirst and two three-line paragraphs | 215px |
| `DataTable`, header and five rows of three columns | 315px |
| `BarChart`, four bars with title and source | 220px |

A page holds about 880px of content. Add the heights of what you put on it; if the total is over 880, move something to the next page.

Step titles in a `Timeline` are one or two short words on paper (the columns are narrow). Anything past the bottom of a page is cut off, not shown over the footer.
