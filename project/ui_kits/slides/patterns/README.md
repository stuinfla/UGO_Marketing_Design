# Slide patterns

Eighteen tested 1920×1080 slides for the Slides type. Each is written in exactly the markup the Slides type accepts, with token hex values and only the four deck typefaces, and fits the slide with its placeholder text. Every slide is on Beige; colour comes as blocks with dark text. **Copy the pattern that matches the slide's point, replace the `[BRACKETS]`, keep the structure and the sizes.**

| File | Use for | Limits |
|---|---|---|
| `01-cover` | The opening slide: the image cropped into the profile silhouette on Beige | Title up to six words; subject in the middle of the image |
| `01b-cover-photo` | An alternative cover: Beige with a framed photo on the right | Title up to six words |
| `02-section-divider` | Starting a new part: Beige with one large colour disc | A number, a title, one line |
| `03-statement` | One sentence that matters | Up to 18 words |
| `04-three-cards` | Options, pillars, agenda | Three cards, up to 25 words each; one card (the recommended or most important) takes the lead colour, the others stay Beige |
| `05-image-panel` | A full-bleed image with a short message on a Beige panel | Title up to 8 words, up to 30 words of text |
| `06-split` | A short message beside an image | Up to 40 words |
| `07-big-numbers` | Proof in one to three figures | Every figure sourced |
| `08-table` | Comparing things | At most 6 rows and 4 columns, up to 8 words a cell |
| `09-mockup-chat` | Showing a real prompt and answer or a screen | Prompt up to 35 words, answer up to 45 |
| `10-process` | How it works | Three to five steps, up to 15 words each |
| `11-quote` | A pull quote in one large colour block on Beige | Up to 25 words |
| `12-bar-chart` | Real numbers compared, or growth over time | Two to six bars in Dark Teal (dark), one highlighted in the lead colour; percentages or counts; write every value; source line |
| `13-close` | The ask, with the tagline in four MD IO lines | One sentence, three next steps, contact line |
| `14-stat-silhouette` | **The U-GO statistic:** one number inside a watercolour profile | One number, a label of up to 10 words, a finding of up to 14 words, a source |
| `15-photo-silhouette` | A message beside an image cropped into the profile | Title up to 8 words, up to 30 words |
| `16-banded-silhouette` | Two or three figures in a series, as colour bands inside the profile | Up to three bands, short figures |
| `17-color-block-type` | Type-only statements and social posts: words on solid colour blocks | Two to four short lines; one colour |

**If your text is longer than the limit, cut the text; never shrink the type below 32px for body or 24px for labels, and never let a box grow past the bottom.** Remove a card or a row before shrinking anything.

An italic turn in a Simula line is its own paragraph in the `Simula Italic` face, directly under the first (see `03-statement`); sizes and fonts go on blocks, never on spans. Spacing comes from `gap` and empty `flex:1` spacers, never margins. Source and note lines sit at the bottom of the flow, never positioned over the content. Silhouette photos and colour bands are images made with `tools/silhouette.py`. For an image, put its address where the pattern says `[GENERATED IMAGE]`, and keep the "Illustrative image" label.

Every deck uses a silhouette pattern at least once (the cover counts). Profile files are in `assets/profiles/`; copy the ones a pattern names. Content sits in the middle of the space below the title: do not push it to the top.

Text on any colour block is that colour's dark partner (README section 1C). Cards are Beige with a hairline, never White.

**Logo:** on the covers it sits centred at the top, 416px wide (about 1/6 of the slide diagonal); on the close and colour-block slides, bottom right, 300px wide. Never smaller than 280px wide on a slide. Use `UGO_Logo_horizontal.png` as it is.

**Typefaces:** MD IO (Black), Simula (Book), Simula Italic, and David ExtraLight as the deck's David. No letter spacing anywhere. The tagline is never followed by a full stop.

`gallery.html` (one level up) shows all eighteen.
