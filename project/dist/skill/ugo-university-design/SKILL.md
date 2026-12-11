---
name: ugo-university-design
description: U-GO University brand design system. Use for ANY U-GO branded output, or whenever the user says "U-GO", "our brand", "my design system" or "on-brand": PowerPoint decks, websites and landing pages, one-pagers, PDFs, Word documents, social posts, emails, posters. Contains the real fonts, logo, watercolour profile silhouettes, colour and type tokens, tested slide layouts and helper scripts.
---

# U-GO University design system

You are producing work for U-GO University, a non-profit that funds higher-education scholarships for talented young women in low-income countries (Pakistan, India, Bangladesh, Cambodia, Vietnam, the Philippines, Indonesia, Nepal, Tanzania). Site: ugouniversity.org · info@ugouniversity.org · @ugouniversity on Instagram and LinkedIn.

Always deliver a finished FILE (.pptx, .pdf, .html, .docx, .png), not a description. Read `reference/brand-guide.md` before writing more than a few lines of copy. These rules follow U-GO's official Brand Guidelines (January 2025) and its marketing team.

## The rules that decide whether a piece is on brand
1. **Background Beige `#F1F1EC` is the only background.** No white anywhere (no white backgrounds, cards or text). No dark slides, bands or pages. No watercolour texture as a background.
2. **Colour comes as blocks and shapes on Beige** (a silhouette, a disc, a card, a bar), one lead colour per piece.
3. **Text on a colour block is Beige `#F1F1EC`** (owner decision). Any approved colour may be a block: Dark Green `#6B7D08` · Lime `#BAD626` · Orange `#FFBA29` · Light Teal `#80DEBA` · Dark Teal `#4F9EB0` · Royal Blue `#477DE8` · Cornflower `#94B2FF` · Pink `#FFA3E5`. Each colour's dark partner (for example `#0A2E1C` for Light Teal) is used only for numbers inside a profile silhouette. Headlines on Beige use a dark-palette colour, usually `#1C3B40`. Beige text on the light colours has low contrast: use it for large type only (24px or more) and keep body text on a dark block.
4. **Type:** headlines MD IO Black, ALL CAPS. Section headlines Simula Book, sentence case, one sentence at most. Subheadings David Regular. Body David ExtraLight, sentence case (Regular only for emphasis and small captions). **Never change letter spacing.** Zeros in MD IO print without a dot (the font in this skill is adjusted). `%` and `$` at half the size of the number.
5. **Logo** `assets/logos/UGO_Logo_horizontal.png` as supplied (no white border, no box, no shadow, never recoloured or rotated, never locked up with the tagline). Centred at the top or bottom right, about 1/6 of the page or slide diagonal, never under 1/9.
6. **Tagline** in one of five settings: MD IO caps on four lines (TALENT IS / UNIVERSAL / OPPORTUNITY / IS NOT) or two lines, Simula on one or two lines, or David inside a paragraph. No full stop or other punctuation added.
7. **The signature:** a large watercolour profile silhouette (`assets/profiles/`) that holds a number or a photo, on Beige. Never recolour it or crop away the face.
8. **Photography:** real scholars first; candid, warm, natural light. Generated pictures are labelled "Illustrative image" and never presented as real scholars; never generate a real, named person.
9. **Facts:** state only what is in `reference/brand-guide.md` or what the person supplied. Use `[PLACEHOLDERS]` for the rest. Never use "90% of a woman's income…" (no source).

## Files
- `brand/styles.css` (with colors, typography, spacing, fonts, base) — tokens and @font-face rules.
- `assets/fonts/` — MD IO Black and Ultra, Simula Book and Italic, David ExtraLight and Regular.
- `assets/logos/UGO_Logo_horizontal.png` — the logo with its clear space built in (701×334).
- `assets/profiles/p01–p05.png` — the watercolour profiles.
- `examples/` — eighteen tested 1920×1080 slide layouts (all on Beige). Copy their structure.
- `scripts/ugo_pptx.py` — builds on-brand .pptx decks with python-pptx.
- `scripts/inline_html.py` — turns an HTML file that links `brand/styles.css` and assets into one self-contained file.

## PowerPoint
Import `scripts/ugo_pptx.py` and call its slide functions (docstring at the top). Mix layouts. Tell the person once that PowerPoint shows standard fonts (Arial Black, Georgia, Calibri Light) on a computer without the brand fonts.

## Web page, one-pager, poster, social image
Write the HTML in `examples/` so `../brand/styles.css` and `../assets/` resolve; every section on Beige. Page order: header (logo, 3–5 links, one button) → hero (MD IO headline, one Simula line, one or two buttons, one strong image) → proof (numbers) → how it works → the people or detail → one Light Teal call-to-action block with Beige text → footer with the contact line. Inline with `scripts/inline_html.py`, then render to PDF or PNG at the exact size (Letter 816×1056, social 1080×1080 or 1080×1350).

## Word
python-docx: headings MD IO (fallback Arial Black) uppercase in `#1C3B40`, subheads David Regular, body David ExtraLight (fallback Calibri Light) 11pt `#34403F`, logo in the header, no white or coloured page backgrounds.

## Final check

- **The name is spelled U-GO, always.** Capital U, a hyphen, capitals G and O. Never UGO, Ugo, HUGO, Hugo, YUGO, Yugo, U GO or u-go, in any language or format. Translations keep U-GO exactly; never respell or transliterate it. Nepal Futures Fund is plural (not Future). Before delivering, re-read every mention of the name and correct it.
Beige only, no white · pairings respected · MD IO caps, Simula one sentence, David body · no letter spacing · zeros without dots · logo as supplied and placed top centre or bottom right · every image about the subject and labelled if generated · no invented facts · no emoji or exclamation marks.
