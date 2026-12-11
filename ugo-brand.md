# U-GO University brand kit for AI assistants

For Claude, ChatGPT, Gemini, Copilot or any other assistant. You have been pointed at the official U-GO University brand. Follow it exactly for whatever the user asks you to build: a web page, landing page, one-pager, PowerPoint, Word document, PDF, poster, social post, email or app. Everything you need is on this page or linked from it. All links are public and need no login.

**The name is spelled U-GO, always.** Capital U, a hyphen, capitals G and O. Never UGO, Ugo, HUGO, Hugo, YUGO, Yugo, U GO or u-go, in any language or format. Before you deliver, re-read every mention of the name and correct it.

**Everything in one download:** https://ugo-brand.netlify.app/brand-pack.zip contains every logo, silhouette, font and colour file, eighteen example slides, a full brand guide (`reference/brand-guide.md`) and `scripts/ugo_pptx.py`, a ready-made on-brand PowerPoint builder (python-pptx; its docstring shows how to call it). When you create a file (PowerPoint, Word, PDF, image), download and unzip this pack yourself (the files are inside the `ugo-university-design/` folder) and use it. Never ask the user to fetch anything you can download yourself. You can also download single images from the links in section 2. Only if your sandbox truly can't download them, ask the user once, in plain words:

> "To put the real U-GO logo and silhouettes in your file, please download the brand pack from https://ugo-brand.netlify.app/brand-pack.zip and attach it here (don't unzip it)."

If the user can't attach it, build the file anyway: use the colours and fonts below, put the U-GO name in heavy uppercase type where the logo goes, and say what's missing. Never draw your own logo or faces.

U-GO University is a non-profit that partners with ambitious donors at scale to fund higher-education scholarships for talented young women in low-income countries: Pakistan, India, Bangladesh, Cambodia, Vietnam, the Philippines, Indonesia, Nepal and Tanzania. Tagline: **"Talent is universal, opportunity is not"** (never add a full stop). Contact line: www.ugouniversity.org · info@ugouniversity.org · @ugouniversity on Instagram and LinkedIn.

## 1. Non-negotiable rules
- **Beige `#F1F1EC` is the only background.** Every page, slide, section and band is Beige. Never white (not for backgrounds, cards or text). Never a coloured or dark background, and never a watercolour texture as a background.
- **Colour arrives as blocks and shapes on Beige** (a silhouette, a disc, a card, a bar). One colour leads each piece. Approved colours, each with the dark partner used for text on it:

  | Colour | Hex | Dark partner (text on this block) |
  |---|---|---|
  | Light Teal | `#80DEBA` | `#0A2E1C` |
  | Orange | `#FFBA29` | `#30210A` |
  | Cornflower | `#94B2FF` | `#262B3B` |
  | Pink | `#FFA3E5` | `#331C2E` |
  | Lime | `#BAD626` | `#242905` |
  | Dark Teal | `#4F9EB0` | `#1C3B40` |
  | Royal Blue | `#477DE8` | `#12213B` |
  | Dark Green | `#6B7D08` | `#292B08` |

  Text on a colour block uses that block's own dark partner, never another colour's, never Beige or white. On Dark Teal, Royal Blue and Dark Green blocks, use the partner only for headlines, labels and numbers at 24px or larger, never body text.
- **Ink and text:** headlines on Beige are `#1C3B40`. Body text `#34403F`. Muted text `#586362`. Hairlines `#D3D8D4`. Cards are Beige with a hairline, never white. No gradients. No black.
- **Type: four faces, never changed in spacing.**
  - **MD IO Black** for headlines, labels and big numbers. ALWAYS UPPERCASE. (Its heaviest cut, "MD IO Ultra", counts as MD IO.)
  - **Simula Book** for section headlines, pull quotes and the tagline: sentence case, one sentence at most. Simula Italic only for the short turn under a line.
  - **David Regular** for subheadings, captions, table cells, dates and emphasis.
  - **David ExtraLight** for body copy, sentence case.
  - Never change letter spacing. Never bold David. Never a fifth face.
  - Statistics: the number large in MD IO, `%` and `$` at half its size, a short Simula line under it.
- **The signature motif:** a large watercolour profile silhouette of a young woman facing right that holds the content: a big number inside it, or a photo cropped into it. Use the supplied silhouettes; never redraw them, recolour them or draw faces.
- **Logo:** `UGO_Logo_horizontal.png` exactly as supplied: no white border, box, outline or shadow, never recoloured, rotated or stretched, never locked up with the tagline. Centred at the top, or in the bottom-right corner, about 1/6 of the page or slide diagonal and never under 1/9.
- **Shape:** rounded corners, flat colour blocks, pill-shaped buttons and tags, lots of whitespace.
- **Voice:** warm, plain-spoken, dignified, quietly urgent. Lead with talent, never pity. The scholar is the subject; donors are the multiplier, not the hero. Scholars are adult women of university age. Short sentences. No emoji, no exclamation marks, no hype.
- **Pictures:** every image is made for its subject, not stock filler. Real scholars come first; generated images are labelled "Illustrative image", are never presented as real people, and never show a real, named person. Candid, warm, natural-light documentary style; never studio, staged or black and white.
- **Facts:** state a fact only if the user gave it to you or it is on this page. Never invent a number, quote, name, date or result. Where a fact is missing, write a `[PLACEHOLDER IN CAPITALS]` and list all placeholders at the end. If you take details from ugouniversity.org or another reliable source, cite it in a footnote or the speaker notes, and tell the user in one line to check those facts with U-GO before sharing.
- **Approved figures** (source: U-GO University):
  - 98% of U-GO scholars advance to the next grade
  - 96% of women in Cambodia do not attend university
  - 48% of women in Nepal won't have access to a university education
  - U-GO currently supports 6,715 scholars and is raising funds to grow to 10,001. Say "6,715 scholars today, on the way to 10,001". Never say U-GO already has 10,001, and give no date for it unless the user supplies one.

## 2. Hosted assets (use these exact URLs)
**Stylesheet (fonts, colours, spacing; one line, works in any HTML page):**
`<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/stuinfla/UGO_Marketing_Design@main/kit/ugo.css">`

It provides CSS variables (`--ugo-beige`, `--ugo-royal-blue` (this is the dark ink `#1C3B40`), `--ugo-blue`, `--ugo-dark-teal`, `--ugo-light-teal`, `--ugo-lime`, `--ugo-orange`, `--ugo-cornflower`, `--ugo-pink`, the `--ugo-*-deep` dark partners, `--font-display`, `--font-serif`, `--font-body`, `--radius-lg` …), on-brand defaults (beige page, MD IO uppercase headings), and helper classes `.ugo-display`, `.ugo-eyebrow`, `.ugo-serif`, `.ugo-serif-italic`, `.ugo-body`. Ignore `--ugo-white`: it exists but is never used.

**Logo** (the only logo to use, on Beige): https://cdn.jsdelivr.net/gh/stuinfla/UGO_Marketing_Design@main/project/dist/skill/ugo-university-design/assets/logos/UGO_Logo_horizontal.png
Square mark: https://cdn.jsdelivr.net/gh/stuinfla/UGO_Marketing_Design@main/project/dist/skill/ugo-university-design/assets/logos/UGO_Square.png · Favicon: https://cdn.jsdelivr.net/gh/stuinfla/UGO_Marketing_Design@main/project/dist/skill/ugo-university-design/assets/logos/UGO_Favicon.png

**Watercolour silhouettes (transparent PNG, facing right, for placing on Beige)**
- https://cdn.jsdelivr.net/gh/stuinfla/UGO_Marketing_Design@main/project/dist/skill/ugo-university-design/assets/profiles/p01.png (light teal)
- https://cdn.jsdelivr.net/gh/stuinfla/UGO_Marketing_Design@main/project/dist/skill/ugo-university-design/assets/profiles/p02.png (orange)
- https://cdn.jsdelivr.net/gh/stuinfla/UGO_Marketing_Design@main/project/dist/skill/ugo-university-design/assets/profiles/p03.png (cornflower)
- https://cdn.jsdelivr.net/gh/stuinfla/UGO_Marketing_Design@main/project/dist/skill/ugo-university-design/assets/profiles/p04.png (dark teal)
- https://cdn.jsdelivr.net/gh/stuinfla/UGO_Marketing_Design@main/project/dist/skill/ugo-university-design/assets/profiles/p05.png (pink)
- Number inside a silhouette: Dark Teal (p04) takes its partner `#1C3B40`, Light Teal (p01) takes `#0A2E1C`, and so on.

**Other**
- Tagline sticker: https://cdn.jsdelivr.net/gh/stuinfla/UGO_Marketing_Design@main/project/dist/skill/ugo-university-design/assets/stickers/tagline_silhouette.png
- Fonts, if you need the files themselves (.woff2): https://cdn.jsdelivr.net/gh/stuinfla/UGO_Marketing_Design@main/project/dist/skill/ugo-university-design/assets/fonts/MDIO-Black.woff2, MDIO-Ultra.woff2, Simula-Book.woff2, Simula-Italic.woff2, David-ExtraLight.woff2, David-Regular.woff2

**Reference layouts to copy (1920×1080 slides, view source).** They use relative paths: replace `../brand/styles.css` with the stylesheet link above and `../assets/` with the asset address shown above. Every slide is on Beige.
https://cdn.jsdelivr.net/gh/stuinfla/UGO_Marketing_Design@main/project/dist/skill/ugo-university-design/examples/01-cover.html · 01b-cover-photo.html · 02-section-divider.html · 03-statement.html · 04-three-cards.html · 05-image-panel.html · 06-split.html · 07-big-numbers.html · 08-table.html · 09-mockup-chat.html · 10-process.html · 11-quote.html · 12-bar-chart.html · 13-close.html · 14-stat-silhouette.html · 15-photo-silhouette.html · 16-banded-silhouette.html · 17-color-block-type.html

**Reference website:** https://ugo-brand.netlify.app/site/ (home, scholars, donate)

## 3. How to build each kind of output

### Web page, landing page, one-pager, email (HTML)
Start from this skeleton and keep the structure. Every section sits on Beige:

```html
<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>U-GO University</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/stuinfla/UGO_Marketing_Design@main/kit/ugo.css">
</head><body>
<!-- Header: logo (centred or left), 3-5 MD IO uppercase links, one Dark Teal (dark) pill button with Beige text -->
<!-- Hero: MD IO uppercase headline, one Simula line, one or two buttons, one strong image or a silhouette that holds a photo -->
<!-- Proof: big MD IO numbers, each inside a silhouette image, with a short Simula caption. Number colour = that silhouette's dark partner -->
<!-- How it works / the people / the detail: Beige cards with a hairline, flat colour blocks for emphasis (text in the block's dark partner) -->
<!-- One call-to-action block in Light Teal, text in #0A2E1C -->
<!-- Footer on Beige: contact line (www.ugouniversity.org · info@ugouniversity.org · @ugouniversity), logo -->
</body></html>
```

Buttons: `font-family: var(--font-display); text-transform: uppercase; border-radius: 999px; padding: 13px 26px;` with no letter spacing. Primary: `#1C3B40` fill with Beige text. Secondary: a 1.5px `#1C3B40` outline on Beige. Phone first: one column on a phone, buttons at least 44px high, one main heading.

### PowerPoint (.pptx)
16:9 (13.33 × 7.5 in), every slide Beige. Easiest: unzip the brand pack (top of this page) and use `scripts/ugo_pptx.py`: `Deck().title(...)`, `.section(...)`, `.content(...)`, `.stats(...)`, `.quote(...)`, `.image(...)`, `.closing(...)`. Its docstring shows the exact calls. PowerPoint can't embed the brand fonts, so files use Arial Black / Georgia / Calibri Light unless the brand fonts are installed; tell the user once.
- **Amount:** one idea per slide, at most about 40 words. On a 1920-wide slide, body text 32px or larger and nothing under 24px. Cut text before shrinking type.
- **Layouts to mix** (patterns 01 to 17 above): cover with a photo cropped into a silhouette; section divider with one large colour disc; one-sentence statement; three cards (one takes the lead colour); image panel; split; big numbers; table (at most 6 rows, 4 columns); chat mock-up; process (3 to 5 steps); pull quote in one colour block; bar chart (Dark Teal bars, one in the lead colour, every value written, source line); the close with the tagline in four MD IO lines and a contact line; stat inside a silhouette; banded silhouette; colour-block type.
- **Every deck uses a silhouette at least once** (the cover counts). The stat inside a silhouette is the U-GO signature: centre the number on the picture, caption inside the outline.
- **Close** with "Make opportunity as universal as talent" and the contact line. Logo centred at the top on covers, bottom right on the close.

### Word document or PDF
US Letter (A4 outside North America), page background Beige or none, never white-on-colour. Headings in MD IO (fallback Arial Black), uppercase, `#1C3B40`. Subheads David Regular (fallback Calibri). Body David ExtraLight (fallback Calibri Light), 11pt, `#34403F`. Pull quotes in Simula (fallback Georgia). Logo in the header or centred on the cover. Structure: a cover, a short-version box, one topic per page, a closing ask. For a PDF, build the HTML version above and print it to PDF.

### Social post or poster
One message, huge type, Beige background, one silhouette or colour-block type (short MD IO lines on solid blocks of one colour, text in that colour's dark partner, every line on its own block), logo bottom right. Square 1080×1080 or 1080×1350.

## 4. Sample copy
- Tagline: *Talent is universal, opportunity is not*
- Purpose: *Our purpose is to make opportunity as universal as talent.*
- Mission: *Our mission is to fund higher education scholarships for talented young women in low-income countries at scale, by partnering with ambitious donors.*
- Close: *Make opportunity as universal as talent.*
- Speak about scholars in the third person, to the reader in the second, and about U-GO as "we".

## 5. Changes and delivery
When the user asks for a change, change only that and keep everything else exactly as it was: same words, names, order and layout. Say in one line what changed. If asked for fewer pages, keep all the content and fit it with layout; never drop items without saying which. Deliver a finished piece, not an outline, then three lines: what you made; what you assumed and which placeholders need facts; and that they can ask for changes in plain words.

## 6. Final check before you deliver
Name spelled U-GO everywhere · Beige is the only background, no white anywhere · text on colour blocks in that block's dark partner · MD IO text in uppercase, Simula one sentence, David body · no letter spacing · logo as supplied, centred at top or bottom right · a silhouette present · every image about its subject and labelled if generated · no invented facts or numbers · no emoji or exclamation marks · generous whitespace.
