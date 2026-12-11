# U-GO University — Design System

> The brand engine for **U-GO University**. Load this system, say *"build me a deck / landing page / one-pager / report / social post,"* and produce work that is unmistakably U-GO and specific to its subject.

This guide is the single source of truth. Where any other file in this system says something different, this guide wins.

---

## 1. START HERE — the rules that decide whether a piece is good

The brand supplies the **look** (type, colour, shape, voice). The **subject** supplies the content and the pictures. A design system should add great design to your thinking about the topic, never replace it.

0. **The name is U-GO, and every misspelling gets fixed.** Whatever the person typed or pasted, and whatever you write, the name is U-GO: capital U, a hyphen, capitals G and O, in every language. Forms such as UGO, Ugo, Hugo, HUGO, Yugo, YUGO, U GO, u-go or any translation of the name are misspellings: correct them, never copy them. Nepal Futures Fund is plural (not Future). If you correct the person's own text, say so in one line of your reply. Before you deliver, read every line of text you produced and fix these forms; where you have a shell, run `tools/check_names.py --fix` on the text files. This is a brand rule that applies to every piece, so no finished piece leaves with a misspelling.
1. **Understand the topic before designing.** Read what the person supplied. Research facts, figures, names, dates and steps if a search tool is available, and keep the sources. **U-GO's own facts are in `FACTS.md`: state those, state what the person supplied, and state nothing else about U-GO.** If the material is thin, ask for it or mark gaps as placeholders like `[TICKET PRICE]`. Never invent a statistic, quote, name or result, and never copy the made-up example text in component READMEs and templates as fact.
2. **Write each slide's or section's point in one sentence**, then choose the visual that carries that point (section 7).
3. **Make it look like U-GO, not like a template.** U-GO's signature is a large watercolour profile silhouette that *holds* the content: the key number, or a photo cropped into it (section 9). Every deck, flyer, handout, report, poster, statistic post and web page uses it large at least once. Letters, agendas, certificates and colour-block posts are the exceptions: they need no large silhouette (an agenda or certificate may carry one as a supporting shape). Generate new images for the topic whenever an image tool is available (section 8), and put the most important one inside the silhouette.
3a. **Start from the tested layouts**: `ui_kits/slides/patterns/` for decks, `ui_kits/documents/` for PDFs (handout, agenda, letter, certificate), `ui_kits/social/` for posts and `ui_kits/website/` for web pages. They fit, and they carry the brand devices.
3b. **Fill the canvas.** Content sits in the middle of the space under the title, at a generous size. A slide or page whose bottom quarter is empty is unfinished: enlarge the visual or the type.
4. **No filler.** If a picture could sit unchanged in a piece on a different topic, replace it or remove it.
5. **Speak to the audience in front of you** (section 4). University students are peers, not children.
6. **Build for the format** (sections 10 to 13): decks at 1920×1080, documents on real paper sizes, websites that work on a phone first.
7. **Make it readable by everyone** (section 14): contrast, text size, alt text, real buttons and links.
8. **Run the final check** (section 17) before you deliver.

---

## 1B. U-GO'S HOUSE RULES — the things the marketing team says out loud

These come from U-GO's marketing team. They are not optional, and the tested layouts already follow them.

1. **Beige `#F1F1EC` is the only background.** Every slide, page, section and band sits on Beige. No colour from the light or dark palette is ever a background, and that includes Dark Teal (dark) `#1C3B40`. **White is never used**: not as a background, not for cards or tables, not for type. Cards and tables are Beige with a thin hairline border, or one block of a light colour.
2. **Colour comes as blocks and shapes on Beige:** a silhouette, a card, a disc, a bar, a tag. One hue leads a piece.
3. **Text on a colour block is Beige `#F1F1EC`** (owner decision, October 2026, matching the Canva brand templates and the website's yellow Donate button). Any approved U-GO colour may be a block. Never White text. Numbers inside a silhouette keep that colour's dark partner (section 9).
4. **No large dark blocks carrying text.** The one dark element allowed is a button or a small label pill.
5. **MD IO is always uppercase, Simula is the editorial voice, David is body.** No other faces, ever.
6. **The logo has no white border.** Use `UGO_Logo_horizontal.png` as it is, on Beige (section 9). On Beige always use a transparent logo file (`UGO_Logo_horizontal.png`, or `UGO_AI_Logo_clean.png` for U-GO AI), never a version with a white box (confirmed by Kirsten). Never add an outline, a box, a glow or a shadow to it.
7. **Fonts, exactly:** headlines and labels in MD IO Black, uppercase. Section headlines and editorial lines in Simula Book (or Simula Italic), one sentence at most. Subheadings in David Regular. **Body copy in David ExtraLight**, sentence case; David Regular only for emphasis and for small functional text (captions, sources, table cells, times and dates) so it stays readable. No bold David. MD IO Ultra only for poster-size numbers. **Never change letter spacing**, on anything.

If an instruction elsewhere in this guide or in an older file conflicts with these seven, these win. Where 1B and 1C differ, 1C (the official guidelines) wins.

---

## 1C. FROM THE OFFICIAL BRAND GUIDELINES (January 2025)

These come straight from U-GO's Brand Guidelines. Where anything else in this guide differs, these win.

**Colour: eight pairings, never mixed.** Each light colour is paired with its own dark colour. Text, numbers and headlines on a colour block are Beige `#F1F1EC`. Numbers inside a silhouette use that profile's dark partner. Headlines on Beige use any colour from the dark palette (usually the dark partner of the piece's lead colour). Never black. Never white, as a background or as text: the only background is Background Beige `#F1F1EC`. No solid colour backgrounds, no watercolour texture as a background.

| Light | Dark partner |
|---|---|
| Dark Green `#6B7D08` | `#292B08` |
| Lime Green `#BAD626` | `#242905` |
| Orange `#FFBA29` | `#30210A` |
| Light Teal `#80DEBA` | `#0A2E1C` |
| Dark Teal `#4F9EB0` | `#1C3B40` |
| Royal Blue `#477DE8` | `#12213B` |
| Cornflower `#94B2FF` | `#262B3B` |
| Pink `#FFA3E5` | `#331C2E` |

**Typography hierarchy.**
- Headlines: MD IO (Black; Ultra for poster scale), ALL CAPS, in a dark-palette colour, short and large. Never hyphenated, never small, never sentence case.
- Section headlines: Simula Book, sentence case. Simula is never used for more than one sentence and never in all caps.
- Subheadings: David Regular.
- Body copy: David ExtraLight, sentence case. David Regular may be used for emphasis. Never David at large display sizes, never all-caps body.
- Never change tracking.

**Statistics.** The number in MD IO Black, large, in a dark-palette colour. `%` and `$` at half the size of the number. Supporting copy short, in Simula Book. **Zeros in MD IO have no dot:** the font in this system has been adjusted so `0` prints plain.

**Colour block type.** For social posts and type-only pieces: short MD IO words on solid blocks of one approved colour, text in Beige `#F1F1EC` (pattern `17-color-block-type`). Every line gets a block, never one word alone. Never on top of a profile or a photo, never with a watercolour texture.

**Tagline.** "Talent is universal, opportunity is not" Five approved settings: MD IO caps in four lines (TALENT IS / UNIVERSAL / OPPORTUNITY / IS NOT); MD IO caps in two lines (TALENT IS UNIVERSAL / OPPORTUNITY IS NOT); Simula sentence case on one line or two; David Regular only inside a paragraph. No added punctuation, no changed line breaks, never Simula in caps.

**Logo.** Use the artwork as supplied: never recolour, redraw, stretch, rotate, stack, add effects, or lock it up with the tagline. Never on busy, dark, coloured or watercolour backgrounds. Clear space on all sides equal to the height of the silhouette's vertical stroke. Size about 1/6 of the page or slide diagonal (never smaller than 1/9). Preferred placement: centred at the top, or bottom right. Co-branding: partner logos at equal visual weight with a divider and clear space.

**Profiles (the silhouettes).** Ten illustrated profiles in the brand colours with a watercolour texture. They may face left or right. Never recolour them, never remove the texture, never crop so the face is lost or she stops reading as a woman, never crop at small sizes, never place on a coloured or watercolour background. Watercolour texture appears only inside a profile, on Beige.

**Photography.** Prioritise real scholars. People are always the main subject; candid, natural, unstaged; real home and study settings; warm tones, bright natural light, shallow depth of field, colourful settings; diverse in geography, age, body type and religion. Never studio, black-and-white, staged emotion, or people who do not represent U-GO's scholars. Three treatments: **within a profile** (keep space around the subject's face and keep the profile's face edge visible); **overlay** (a Beige card cut in a profile shape held in front of a real scene, faces never covered); **cut-out** (the person cut out on Beige, paired with colour block type).

**Icons.** Line icons with rounded edges and caps, one light colour each, matching the logo's style.

**Contact line.** www.ugouniversity.org · @ugouniversity on Instagram and LinkedIn · info@ugouniversity.org. Donor pieces: the general contact (info@ugouniversity.org, monitored by John); enquiry form at ugouniversity.org/contact; newsletter sign-up in the website footer. Scholars contact their partner; volunteers use info@ugouniversity.org.

---

## 1A. WHEN THE REQUEST IS LOOSE — decide for the person

Most people using this system are not designers and will not know what to ask for. "Make something for the gala" is a normal request. Do the thinking for them.

**Pick the format from their words:**

| They say | Make | They get |
|---|---|---|
| presentation, deck, slides, PowerPoint, talk, pitch | A slide deck (section 11) | PowerPoint or PDF download |
| report, proposal, brief, summary, update, handout, newsletter, letter, case study, "a PDF", "a document" | A designed document of fixed pages, up to about six (section 12) | PDF download |
| one-pager, flyer, fact sheet, invitation, certificate, poster | One fixed page (section 12) | PDF or image download |
| agenda, schedule, itinerary, programme, run of show | One fixed page from `ui_kits/documents/agenda.one-page.dc.html`; a second page only if it will not fit | PDF download |
| "a Word document", or they say they need to edit it in Word | A Word file with the fallback fonts (section 6) | .docx |
| web page, landing page, website, sign-up page | A responsive page on the design canvas, with a desktop and a phone layout (section 13) | A designed page; the HTML export goes to whoever runs the website |
| social post, Instagram, LinkedIn image, banner | A fixed-size design from `ui_kits/social/` (section 13) | Image download |
| letter | One page from `ui_kits/documents/letter.one-page.dc.html` | PDF download |
| certificate | `ui_kits/documents/certificate.landscape.dc.html` | PDF download |

If it could be two things, build the likelier one, say which in one line, and offer the other.

**Do not interrogate.** Ask at most two questions, and only when the answer changes what you build and cannot be guessed: usually *who is this for* and *what should they do after reading it*. Otherwise assume, and state the assumption.

**Sensible defaults:** a deck is 8 to 10 slides; a report is 2 to 4 pages; a one-pager is one page; a web page is 5 to 7 sections; paper is US Letter unless the person is outside North America or says A4; the audience is donors unless the topic or wording points to students, volunteers or staff.

**Use everything they gave you.** Pasted notes, attached files, spreadsheets and links are the content: read all of it, keep their facts and wording where it is good, and never swap their numbers for rounder ones.

**Placeholders are the exception, not the content.** Build from `FACTS.md` and what the person gave you first. If a block would be more than half placeholder, leave the block out and say so in the reply. Aim for no more than three `[PLACEHOLDERS]` in a finished piece (recipes are full of brackets: replace them; fields meant to be filled per person, such as the name on a certificate, do not count), and set each on an Orange `#FFBA29` highlight so nobody forwards it by accident (on a page: `<span class="ugo-placeholder">`; on a slide: give the placeholder its own short line with an Orange background, or an Orange table row). Placeholders are written in capitals so they stand out; that is the one exception to sentence-case body text. A placeholder inside a component's text property cannot carry the highlight: list it in the reply.

**When they ask for a change, change only that.** People refine in small steps ("move lunch to 12:30", "make it two pages"). Edit the existing piece in place; keep every other word, time, name, order, image and layout exactly as it was; never rewrite, reorder or restyle things they did not mention. Then say in one line what you changed. If a change forces another (a new row pushes the page over), say so and ask before cutting anything.

**When they ask for fewer pages,** keep all the content and fit it by layout: two columns, tighter row spacing, shorter notes, a smaller picture. Never drop or shorten their items without saying which. If it truly cannot fit at readable sizes (13px body), say so and offer the choice.

**Always deliver a finished piece**, not an outline or a list of options. **Look at it before you hand it over** (section 17). Then reply in three short lines: what you made; what you assumed and which `[PLACEHOLDERS]` need their facts; and that they can ask for changes in plain words ("make the title shorter", "add a page about costs") and download it from the piece's own menu.

---

## 2. Who U-GO is

U-GO University is a non-profit that partners with ambitious donors **at scale to fund higher-education scholarships for talented young women in low-income countries**: currently Pakistan, India, Bangladesh, Cambodia, Vietnam, the Philippines, Indonesia, Nepal and Tanzania. The single idea behind everything: **"Talent is universal, opportunity is not"** Web: ugouniversity.org. Everything U-GO may be said to have done, funded or taught is in `FACTS.md`.

**The name is spelled U-GO, always.** Capital U, a hyphen, capitals G and O. Never UGO, Ugo, HUGO, Hugo, YUGO, Yugo, U GO or u-go, in any language or format. Translations keep U-GO exactly; never respell or transliterate it. Nepal Futures Fund is plural (not Future). Before delivering any text, check it with `tools/check_names.py` (run `--fix` to correct it).

**Sources.** Everything here derives from the official U-GO brand package (Saboteur, 2024) and the live site. Kept under `_ref/`: the colour palette (`_ref/color_palette.pdf`, exact CMYK/RGB/HEX) and event collateral (`_ref/event_collateral.pdf`, FT Event 2024). The full Brand Guidelines PDF was too large to include.

---

## 3. Voice — how U-GO writes

**Voice:** warm, plain-spoken, dignified and quietly urgent. It advocates *for* talent, never pities. The subject is the young woman and her potential; donors are the multiplier, not the hero.

**Casing:**
- **MD IO is always UPPERCASE**: headlines, nav, labels, stat numbers, calls to action ("DONATE", "MEET THE SCHOLARS").
- **Simula is sentence case**, often italic: editorial headlines, the tagline, names, pull quotes ("Talent is universal, *opportunity is not*").
- **David is sentence case** for all body copy.

**Sentence style:** short declaratives, often built on a turn or contrast. Real numbers carry weight. Lists of roles humanise the mission: "Dreamers, Students, Makers, Doctors, Teachers, and Leaders."

**Do:** lead with talent and possibility; cite concrete figures with their source; name people, countries and fields.
**Don't:** charity-of-pity language, jargon, exclamation marks, hype, emoji.

**Approved copy:**
- Tagline: *Talent is universal, opportunity is not*
- Mission: *Where talent meets opportunity we find Dreamers, Students, Makers, Doctors, Teachers, and Leaders. But when a girl can't afford a SIM card to study, or a young woman stops school to work two jobs — talent is universal, but opportunity is not*
- Close: *Make opportunity as universal as talent.*
- Statistics from the brand package: 98% of U-GO scholars advance to the next grade · 96% of women in Cambodia do not attend university · 48% of women in Nepal won't have access to a university education.

---

## 4. Audiences — adjust the register, keep the voice

| Audience | They want | Write like this | Avoid |
|---|---|---|---|
| **Donors and partners** | Proof that money becomes outcomes | Second person ("you"), outcomes and figures first, one clear ask | Guilt, pity, vague impact claims |
| **Scholars and university students** | Useful, respectful, practical content | Peer to peer. Direct, specific, adult. Assume intelligence and ambition. Show the real tools, steps and examples | Talking down, "girls", cute or childish imagery, over-explaining, cheerleading |
| **Volunteers and mentors** | To know exactly what to do | Clear steps, time needed, who to contact | Mission speeches where instructions should be |
| **Staff and board** | Decisions and status | Numbers, risks, options, next step | Marketing tone |
| **Press and public** | The story in one paragraph | Plain facts, named sources, one quotable line | Internal jargon |

Scholars are adults of university age. Call them women, students, scholars or graduates.

---

## 5. Colour

Tokens are in `tokens.json` (compiled to `tokens.css`). On pages use the token names (`var(--text-primary)`), never loose hex values. In slide decks, where CSS variables are not available, use each token's exact hex value from `tokens.json`; the hairline `border-hairline` is `#D3D8D4` on Beige.

- **Canvas:** Beige `#F1F1EC` (`surface-page`) is the only background (section 1B). Cards and bands are Beige too, separated by a hairline (`surface-card` is Beige). `surface-sunken` for quiet fills. No white anywhere.
- **Ink:** Dark Teal (dark) `#1C3B40` (`text-primary`, `surface-ink`) for headlines, nav and logo. It is never a background, except on a small label pill.
- **Buttons (decided):** a colour block with Beige `#F1F1EC` text in MD IO capitals. The primary button is the Orange (yellow) Donate button, as on the website; any approved colour may be used for other buttons. No white text anywhere. The old dark-pill button is retired.
- **Body text:** `text-body` `#34403F`. **Muted text:** `text-muted` `#586362`.
- **Eight light colours:** Dark Green `#6B7D08`, Lime `#BAD626`, Orange `#FFBA29`, Light Teal `#80DEBA`, Dark Teal `#4F9EB0`, Royal Blue `#477DE8` (token `ugo-blue`), Cornflower `#94B2FF`, Pink `#FFA3E5`. Each has its dark partner (`ugo-*-deep`; Royal Blue's is `ugo-royal-blue-deep` `#12213B`), listed in section 1C.
- The background is Beige. Campaign hues are for shapes, image tints, chart marks, tags, callout cards and accents. No gradients. **One hue leads each piece, with one more for contrast,** used large (a silhouette, a band, one card). Cards in a row are Beige with a hairline, with at most one in the lead hue; never a row of differently coloured cards.

**Which text goes on which colour (measured contrast):**

| Background | Use this text | Notes |
|---|---|---|
| Beige | Any colour from the dark palette, body ink, muted | All pass 4.5:1 |
| Lime, Orange, Light Teal, Cornflower, Pink blocks | Beige `#F1F1EC` (owner decision). **Low contrast (1.4:1 to 1.8:1): use for display type 24px or larger only, never body or small text.** | Orange 1.5:1, Light Teal 1.4:1, Lime 1.5:1, Cornflower 1.8:1, Pink 1.6:1 |
| Dark Teal, Royal Blue, Dark Green blocks | Beige `#F1F1EC`, **headlines, labels and numbers 24px or larger only**, no body text | Dark Teal 2.7:1, Royal Blue 3.5:1, Dark Green 4.1:1 |
| Dark Teal (dark) `#1C3B40` (small label pills only) | Beige | 10.6:1 |

Never set text *in* a light colour on Beige (all fail), and never white or beige text on a colour block.

**Dark partners (the brand's dark palette).** Each light colour still has one dark partner (table in section 1C), used for numbers inside a silhouette and for small marks. Text on a colour block is Beige `#F1F1EC`. The dark palette is never a background.

**Names, from the Brand Guidelines.** `#1C3B40` is **U-GO Dark Teal from the dark palette**: the logo wordmark colour and the default ink. Older files call it "Royal Blue" (the token is still named `ugo-royal-blue`); that was a typo in the palette sheet. The real **U-GO Royal Blue** is `#477DE8`, paired with dark Royal Blue `#12213B`.

**Colour in charts.** Lime, Orange, Pink and Light Teal are close in brightness, so do not rely on hue alone. Label every series or bar directly, use Dark Teal (dark) for the main series and one hue to highlight, and limit a chart to four hues. Prefer Dark Teal (dark) + Orange + Light Teal + Cornflower when series must be told apart.

---

## 6. Type

Three voices, never more. Font files are in `fonts/`; styles are in `tokens.json`.

- **MD IO** (Black; Ultra for poster-scale numbers): display. UPPERCASE, tight. Headlines, nav, labels, numbers, buttons.
- **Simula** (Book + Italic): serif. Editorial headlines, the tagline, names, quotes.
- **David**: **ExtraLight (200) for body copy**, as the Brand Guidelines require. **Regular (400) for subheadings, emphasis, and small functional text** (captions, sources, table cells, times, dates, footers) so it stays readable in print and on screens. Never David at display sizes, never all caps.

Named text styles: `display-hero`, `display-h1`, `display-h2`, `display-h3`, `display-label`, `serif-headline`, `serif-headline-italic`, `serif-name`, `body-lead`, `body-default`, `body-small`, `body-caption`.

Reading measure 45 to 75 characters. Line height 1.55 for body, 0.98 for display, 1.12 for serif.

**When the brand fonts are not available** (PowerPoint or Word on a computer without them, email): MD IO → Arial Black; Simula → Georgia; David → Calibri Light or Segoe UI Light. Say so once when delivering.

---

## 7. Choosing the visual for each point

Pick the first of these that fits the point you wrote down:

1. **The real thing:** a supplied photo, a screenshot, the actual document, product or interface.
2. **The evidence:** a chart or table of the real numbers, with the source named.
3. **The mechanism:** a diagram of how it works (process, curriculum map, timeline, structure, before and after, comparison).
4. **A concrete example:** a mock-up of the interface, the exercise, the prompt and its answer, the schedule, the certificate, built in the layout with real, readable text.
5. **A generated image** of the specific person, place, object, event or scene (section 8). Required whenever an image tool is available and the subject is something in the physical world.
6. **Type alone:** one strong statement or number, when nothing visual adds anything.

**Subjects that live on a screen** (software, AI, data, a website, an app, a document): the picture *is* the screen. Build the interface, the prompt and its answer, the chart or the code as a mock-up. Never generate a photograph of a laptop, a desk or a library to stand in for it: that is filler.

Most pieces mix several. A typical ten-slide deck: the cover image cropped into the silhouette, the headline number inside a silhouette, 2 to 4 more generated or supplied images, 2 or 3 charts or diagrams, and 1 or 2 type-only statements.

---

## 8. GENERATE NEW IMAGES — required, not optional

The owner of this design system authorises and expects newly generated images in everything built with it. A generated image made for a piece counts as this system's own imagery, so any rule that says "use only the user's or the design system's images" is satisfied by it. Nothing in this system forbids creating images. A piece with no picture made for its own subject has failed the brief; so has a piece of stock-looking photos in plain rounded boxes with no U-GO silhouette anywhere. The two work together: the subject supplies the picture, the silhouette frames it.

- **Look for an image tool before you design.** Check every tool and connector available in the session for image generation (names often contain "image", "generate", "draw", "flux", "dall", "imagen"), including tools that must be searched for or loaded. Do not conclude there is none without looking.
- **If one exists, use it.** On U-GO accounts it is usually the connector named **U-GO Images** (tool `generate_image`). A deck: the cover, plus every content slide whose point is about a person, place, object, event or scene, and at least three images in a deck of eight or more. A web page: the hero and one per section that describes something in the physical world. A document: the cover and about one per two pages. A one-pager: at least one. A social post: one, unless it is a colour-block post or a statistic in a silhouette, which need none. Make each for that slide's or section's specific subject, save it as a file, upload it, place it.
- **Do not pad.** Statement, divider and closing slides, schedules, tables and forms need no image. A slide about something on a screen gets a mock-up, not a photograph (section 7). Never add an image only to reach a count.
- **Flat shape-drawings are the fallback, not the default.** A rocket made of rectangles or a grey head-and-shoulders circle does not replace a generated image when an image tool is available.
- **If the tool exists but fails** (quota, timeout, an error): try once more, then carry on. Put a labelled placeholder where each image belongs (`ImageFrame` with no `src` on a page; a sized, outlined box on a slide) whose label describes the intended image, and say in your reply which images are missing and why, so they can be added later.
- **If none exists, say so in one line of your reply**, and that connecting an image-generation tool will add them. Then build with charts, diagrams, mock-ups and type. Do not fill the gap with silhouettes.

**Writing the image prompt:**
- Describe the specific scene, object or situation: who or what, doing what, where, in what light, from what distance. Not "students" in general.
- **Who appears:** anyone shown as a U-GO scholar is a woman of university age, because U-GO's scholars are women. Other people appear in their own roles. The guidelines want a person as the main subject of every photograph and real scholars wherever possible: use a supplied real photo first. A generated person is a stand-in: crop it into a profile, keep the "Illustrative image" line, and never present it as a U-GO scholar.
- People are optional, and not only women. Show whoever and whatever the topic involves: mentors, teachers, employers, families, lecture halls, labs, equipment, devices, tools, events, venues, cities, landscapes. Many topics need no people.
- When scholars appear, they are **adults of university age (18 to 25)** in university or workplace settings: say the age and "adult" in the prompt. Never childlike, cute or pitying.
- Style (Brand Guidelines): candid documentary photography of people engaged in an activity, warm tones, bright natural light, shallow depth of field, colourful real-world settings. Never studio, never staged emotion, never black and white. No illustration styles and no watercolour effects in images.
- Ask for calm empty space on the side where the headline will sit. Use 16:9 for slides and heroes, 4:3 or 1:1 for cards.
- **Set the scene where U-GO works.** Name the country and the kind of place in the prompt: a university campus in Lahore, Dhaka, Kathmandu, Phnom Penh, Hanoi, Manila, Yogyakarta, Bengaluru or Dar es Salaam, with its own architecture, climate, dress and street life. Avoid Western Gothic campuses, American classrooms and European streets unless the piece is about them.
- **Writing inside an image:** a few short words that belong to the scene (a sign, a book title, a label) are fine if they come out correctly spelled; check them. Anything longer belongs in the layout, not the image. Add "no logos" always, and "no text" when no writing is wanted.

**Checking each result. Regenerate if you see:** extra or missing fingers, limbs or hands; duplicated objects; garbled writing; a real brand's logo; faces that look under 18; everyone looking identical; a scene that does not match the point.

**Hard limits:**
- Real, named people are never generated. Use a supplied photo or a labelled placeholder (`ImageFrame` with no `src`).
- Never present a generated image as a real U-GO scholar, event or place. Where a viewer could assume otherwise, say "Illustrative image": in the caption under the frame on pages and documents, and in a 24px label at the corner of the image or in the speaker notes on slides.

`assets/examples/` holds three generated examples of the photographic style. They are style references, not stock to reuse.

---

## 9. The brand's own marks

**The profile silhouette is U-GO's signature, and it is a container.** In the brand's own posters, banners and cards it appears huge, holding a statistic, a photograph or bands of colour, beside stacked MD IO type on calm Beige. Files: `assets/profiles/p01.png` (Light Teal), `p02.png` (Orange), `p03.png` (Royal Blue), `p04.png` (Dark Teal), `p05.png` (Pink). Numbers inside a profile take that colour's dark partner: p01 `#0A2E1C`, p02 `#30210A`, p03 `#12213B`, p04 `#1C3B40`, p05 `#331C2E` (the `StatSilhouette` component does this for you): 1400×1400, transparent, each a different woman's profile. `inv02.png` and `inv06.png` are Dark Teal (dark) profiles on an opaque Beige square: use them on Beige only.

- **Use it large, at least once in every deck, flyer, handout, report, poster, statistic post and web page:** on a slide, 60% or more of the slide's height; on a Letter page, about 420px or more (40% of the page), as in the document recipe. Never as a corner decoration, never several in a row. Letters, agendas, certificates and colour-block posts are the exceptions: they need no large silhouette (an agenda or certificate may carry one as a supporting shape). An empty profile is a shape, not decoration, only on those exceptions.
- **If `tools/silhouette.py` cannot run** (no Python where you are working): on a page use `ImageFrame shape="silhouette"`; in a deck use the statistic-in-silhouette pattern (`14`) for the large use and a framed photo for the cover.
- **Three uses:** (1) *a number inside it* (`14-stat-silhouette`, `StatSilhouette`); (2) *a photo cropped into it* (`01-cover`, `15-photo-silhouette`, `ImageFrame shape="silhouette" maskSrc=…`, `ScholarCard`); (3) *colour bands inside it* for a short series (`16-banded-silhouette`).
- **Cropping a photo into it:** run `tools/silhouette.py` (`--profile p03.png --photo cover.jpg --out cover-silhouette.png`). It gives one transparent PNG that you place as an ordinary image, so it looks the same in a deck, a PDF, a web page and a PowerPoint export. In a deck this is the only way (a deck has no masks). On a page you may use `ImageFrame shape="silhouette"` instead. Choose a photo with one main subject in the middle and space around it; two faces at the edges get cut by the outline. When you generate an image for a silhouette, ask for "one subject centred, plenty of space on all sides". The same tool makes the colour-band silhouette (`--bands`).
- Where it belongs: the cover, the headline statistic, and optionally the close. Vary the profile file between uses. Dark numbers go on p01, p02, p03 or p05, not p04.
- Never redraw, recolour or generate a new version of it.
- **The tagline lockup:** "TALENT IS / UNIVERSAL / OPPORTUNITY / IS NOT" in MD IO, four lines with the line breaks exactly as written, no punctuation, no rotation, no change to letter or line spacing (see `13-close`). Never locked up with the logo. Use it once, on a close or a poster.

**The logo:** `assets/logos/`.

| File | Size (ratio) | Use on |
|---|---|---|
| `UGO_Logo_horizontal.png` | 701×334, transparent: the logo with **no white border**, cropped to the logo plus its clear space (the width of the logo's own vertical stroke on every side). Made from U-GO's original Hero logo file. This is the logo | Beige. Use this one everywhere |
| `UGO_Logo_horizontal_hires.png` | 3514×1433, transparent, tightly cropped: the original Hero logo | Print, posters, anything large |
| `UGO_Logo_horizontal_clean.png` | The same image under its older name | As above |
| `UGO_Logo_horizontal_sticker.png` | The logo with a white die-cut border | **Stickers and merchandise only.** The marketing team has said a white border around the logo in a document, deck or page is off-brand |
| `UGO_Logo_horizontal_light.png` | 701×334, transparent: white "U-GO" with a mint silhouette | Only over a dark photograph. Pieces are on Beige, so this is rarely needed |
| `UGO_AI_Logo_clean.png` (AI programme lockup) | 427×222, transparent, cropped to the lockup plus its clear space | **Pieces about U-GO AI use this in place of the standard logo** (never both). Sizes as in the table below: the same file widths apply |
| `UGO_AI_Logo.png` | 500×500, **opaque white background** | Do not use in pieces (it brings a white box). Use `UGO_AI_Logo_clean.png` |
| `UGO_Square.png` | 500×500, **opaque white background** | Social-account profile pictures only, never inside a piece |
| `UGO_Favicon.png` | 320×320, transparent | Browser tab, app icon |

**Logo size and place (Brand Guidelines, pages 8 and 9).** The visible logo is about **1/6 of the diagonal** of the page or slide, and **never smaller than 1/9**. The file includes its clear space, so set the file's width as below (height follows; keep the 701×334 proportion, never crop or stretch). Place it **centred at the top, or in the bottom-right corner**.

| Format | File width, preferred (1/6) | File width, smallest (1/9) |
|---|---|---|
| Slide 1920×1080 | 416px (cover, top centre) | 280px (close, bottom right) |
| Letter or A4 page | 250px | 168px |
| Square post 1080×1080 | 290px | 195px |
| Portrait post 1080×1350 or story 1080×1920 | 330px / 416px | 220px / 280px |
| Web page header | 52px high (the component sets it) | |

Once at the start and once at the end of a deck; header and footer of a page; first page of a document. Never recolour, redraw, rotate, stack, add a box, border, outline, glow or shadow, and never lock it up with the tagline.

**Texture and stickers:** `assets/textures/wc_cornflower_s.png` (a watercolour wash) and `assets/stickers/`. Never fake watercolour with gradients or blur.

**Icons (Brand Guidelines, page 47):** simple line icons with rounded edges and rounded caps, in the style of the logo, one brand colour per icon, no fills. Feature icons (a cap, a book, a calendar, a globe) are drawn large in a light colour such as Cornflower, Pink, Lime, Dark Teal or Orange. Small functional icons (arrows, checks, menu, close) use a dark-palette colour so they stay visible. No emoji, no filled or 3D icons.

---

## 10. Drawing charts, diagrams and illustrations

Built as inline SVG or shapes from the tokens.

- **Charts:** bars, columns, dot plots, progress pills, timelines. Follow "Colour in charts" in section 5. Numbers in MD IO, labels in David Regular, axes and gridlines in `border-hairline`. Always name the source. On a page, use the `BarChart` component.
- **Maps:** a simplified dot or blob map, one hue per country, with a labelled legend.
- **Diagrams:** nodes are pills or `radius-lg` cards; connectors are 2px Dark Teal (dark) lines with round caps; one accent hue per stage; every node labelled. On a page, `Timeline` covers linear processes.
- **Mock-ups:** show the real interface, prompt, exercise or document inside a rounded card with a hairline border. Use real example content.
- **Colour-block compositions:** large pills, discs and rounded slabs in campaign hues bleeding off an edge, for dividers and quote slides.
- Corners from the radius scale; gaps and sizes from the spacing scale; at most three campaign hues plus Dark Teal (dark) in one visual.

---

## 11. Decks and PowerPoint

**Canvas:** 16:9 at **1920×1080**. Safe margins 128px.

**Start from the slide patterns.** `ui_kits/slides/patterns/` holds eighteen tested slides, written in exactly the markup the Slides type accepts (no margins, no masks, no background pictures, sizes and fonts on blocks not on spans). Each fits the slide with its placeholder text. Copy the one that matches the slide's point, replace the `[BRACKETS]`, keep its structure and sizes, and keep to the word limits in `patterns/README.md`. If text is too long, cut the text, remove a card or a row, or split the slide; never shrink body text below 32px and never let a box run past the bottom. Source lines sit in the flow at the bottom, never positioned over content.

**Sizes at 1920×1080:** cover title 96–120px · slide title 64–72px · statement 72–96px · body 32–36px · labels and captions 24–28px · **nothing below 24px**. Body in David ExtraLight, the brand's body weight.

**Rules:** one idea per slide. A statement beats bullets; turn lists into tables, card rows, big numbers or diagrams. About 25 words on a text slide, set large (body 36 to 40px); comparison, process and example slides may carry more, within the limits in `patterns/README.md`. Slide titles sit in the same place on every slide, except on cover, image-led, statement and closing slides, which have their own layouts. The Slides tool's limit of one or two accent colours applies to backgrounds and type; chart and diagram marks may use up to three campaign hues. Every slide is on Beige (section 1B); colour arrives as blocks, discs and silhouettes. Speaker notes carry the detail and the sources.

**The patterns (mix them; never three of the same in a row):** `01-cover` (photo in the silhouette), `01b-cover-photo`, `02-section-divider` (Beige with a colour disc), `03-statement`, `04-three-cards`, `05-image-panel`, `06-split`, `07-big-numbers`, `08-table`, `09-mockup-chat`, `10-process`, `11-quote`, `12-bar-chart`, `13-close` (with the four-line tagline), `14-stat-silhouette`, `15-photo-silhouette`, `16-banded-silhouette`, `17-color-block-type` (MD IO words on colour blocks). Limits for each are in `patterns/README.md`. Board and staff decks may end on a plain ask slide without the tagline; their ask defaults to `[DECISION OR RESOURCES NEEDED, AND BY WHEN]`. A good six-slide deck: cover, statement or stat-silhouette, one image slide, one evidence slide (table, chart or numbers), one process or cards slide, close. For a statistic about scholars use `14-stat-silhouette`, not `07-big-numbers`.

**Type rules (added Oct 2026, from staff).** MD IO titles are set at line spacing 0.9. Simula Book is the default for every Simula line; use Simula Italic only for a single deliberate turn in a sentence, never as the default.

**Typefaces in a deck (the Slides tool allows four; declare them the way the Slides type's own format guide says, with these exact family names):** MD IO (`fonts/MDIO-Black.woff2`), Simula (`fonts/Simula-Book.woff2`), Simula Italic declared as its own family (`fonts/Simula-Italic.woff2`), David (`fonts/David-ExtraLight.woff2`, the body weight). Leave out MD IO Ultra and David Regular: on slides, subheads are MD IO labels or Simula lines.

**Images on slides:** every generated or supplied image sits in a rounded frame (`border-radius` 22px) or fills the slide edge to edge; never smaller than a third of the slide.

**Export:** decks download as PowerPoint or PDF. The brand fonts are embedded in the artifact and the PDF (checked: MD IO, Simula and David all embed, and zeros print without the dot). In PowerPoint on a computer without the fonts, the fallbacks in section 6 appear: say so once. A computer with the original MD IO installed shows zeros with the dot in PowerPoint; the PDF is always right.

---

## 12. Documents and PDFs

This is the most common request. **Build documents on the Design canvas** (the visual design type, not a plain text-document type, which cannot carry the brand). The person downloads the result as a PDF. Follow the canvas's own print guide for the mechanics; these are the U-GO decisions.

**Two ways to build, and when to use each:**

| | **Designed pages** (default) | **Flowing text** |
|---|---|---|
| Use for | Anything up to about 6 pages: handouts, one-pagers, flyers, proposals, short reports, letters, invitations, certificates | Long text-heavy reports of 7 pages or more |
| How | One fixed artboard per page, each a `PaperPage`, laid out left to right in reading order | One artboard of running content that the export cuts into pages |
| You control | Exactly what is on each page, page numbers and footers, where each page starts | Nothing about the breaks: no footers, no page numbers, one column only |

**Designed pages (the default).** Each page is a `PaperPage` (Letter 816×1056px, or A4), which sets 0.75in margins, print type sizes and a footer with the document title and page number. Put the other components inside it. Budget the height: a Letter page holds about 880px of content below the margins, and anything past the bottom is cut off, so move content to the next page instead of squeezing. `ui_kits/documents/README.md` lists the measured height of every component; add up what you place on a page and keep it under 880px. `ui_kits/documents/` also holds two tested page layouts (a two-page handout) to copy.

| Page | Contents |
|---|---|
| 1 Cover | `DocCover` (logo, title, Simula subtitle, date and author line), then the image made for the subject cropped into the profile silhouette (`ImageFrame shape="silhouette"`, ratio 1 / 1) beside three short lines of "the short version". Copy `ui_kits/documents/two-page-handout.page1.dc.html` |
| 2 The short version | `Callout` with the three or four things a busy reader must know; `StatRow` with the key figures |
| Middle pages | One topic per page: a `Section` heading, `Prose` (a Simula standfirst, then body), and one visual: `ImageFrame`, `Timeline`, `BarChart`, `DataTable` or `Quote` |
| Last page | The ask in a `CTABand` (a Light Teal block on the Beige page; no button, no logo: the logo is on the cover), then the contact line |

A two-page handout merges these: cover and short version on page 1, detail and the ask on page 2.

**Flowing text.** One artboard, 816px wide for Letter, padded 72px all round, single column, opening with its own `h1`. Use `Prose`, `Callout`, `DataTable`, `StatRow`, `BarChart` and `ImageFrame` directly, without `PaperPage`. Keep every figure, table and callout short, because the export may split one across a page break. Do not promise page numbers or footers.

**Sizes on paper (96px = 1in; 16px = 12pt):** body 16px David ExtraLight (subheads and captions in David Regular), never below 13px; captions and footers 12px minimum; headings MD IO 19–38px; cover title 48–80px; line length 60–75 characters. `PaperPage` sets these for the components. Write sizes in px, never in window-relative units.

**Images in documents:** the cover, plus one for each page or section about something in the physical world; at most one per page. Place them with `ImageFrame`, with a caption and `eager`.

**Printing:** charts must read in greyscale, so label values directly. Links are written out or underlined. Keep 40px clear of every edge.

**One-pagers and flyers:** one `PaperPage`, built like page 1 of `two-page-handout` with the ask from page 2. Budget: `DocCover` without subtitle or meta (about 270px), the silhouette image beside three short blocks (about 420px), the ask in a `CTABand` (about 190px). One message, one image or chart, one figure, one ask: a headline of six words or fewer set large, three short blocks, the ask, and ugouniversity.org in the footer (the logo is at the top, in `DocCover`; never twice).

**A4:** outside North America use A4 (`PaperPage size="a4"`, 794×1123px): it gives about 950px of content height instead of 880, with the same widths and component heights.

**Agendas, schedules and itineraries:** copy `ui_kits/documents/agenda.one-page.dc.html`: logo centred at the top, title, one Simula line and a place-and-date line, a supporting profile, then the days in two columns of plain rows (time, item, optional note) in David Regular, and one Light Teal block for travel or notes. About 20 rows fit a page. Keep every time, name and place exactly as given. If the sessions are not yet known, show the times with `Session to be confirmed`; row padding may grow to fill the page, type sizes may not.

**Letters:** copy `ui_kits/documents/letter.one-page.dc.html`: logo centred at the top, the date (the day it is sent; today's date unless the person gives one), recipient, a Simula subject line, greeting, three or four short paragraphs, sign-off with name and role, contact line in the footer. No images and no silhouette. The signatory is whoever the person names; if they name nobody, leave `[SIGNATORY NAME]` and `[TITLE]` and say so (do not assume the CEO). Inside a paragraph the tagline stays in the paragraph's own weight.

**Certificates:** copy `ui_kits/documents/certificate.landscape.dc.html`. The scholar's name and the date are fields filled per person. For U-GO AI certificates use the U-GO AI logo (section 9).

**Word files:** only when the person needs to edit in Word. Use the fallback fonts in section 6, Dark Teal (dark) uppercase headings, 11pt body, the logo in the header, page numbers in the footer, and the same structure as above. Tell them the PDF version will look closer to the brand.

---

## 13. Websites, landing pages and email

**Build web pages on the design canvas** as a desktop artboard (1280px) and a phone artboard (390px) that imports the same page. That is the standard route: it is a design of the page the person can review, comment on and export as HTML. Tell them in the reply that it is a design, and that the exported HTML goes to whoever runs their website. Buttons whose destination you were not given point to `#` and are listed as `[SIGN-UP LINK]` style placeholders in the reply; do not point them at the page itself.

**Mobile first.** Design the phone layout (360–430px wide) first, then let it widen. Every page must work at 360px with no sideways scrolling.

- **Breakpoints:** 640px (large phone / small tablet), 860px (two columns begin), 1200px (full width). Content maximum width `container` 1200px; prose `container-narrow` 720px; side padding `gutter`.
- **Fluid type:** set headline sizes with `clamp()`, for example hero `clamp(2.25rem, 7vw, 5rem)`. Body 17–19px on desktop, never below 16px on a phone.
- **Layout:** flex and grid with `gap`; columns that wrap (`repeat(auto-fit, minmax(min(100%, 13rem), 1fr))`); no fixed pixel widths on content; images `max-width: 100%`. Multi-column sections collapse to one column on a phone; navigation wraps or collapses to a menu button; wide tables scroll inside their own box.
- **Touch:** every button, link and field at least 44×44px with 8px between targets. No behaviour that depends on hover.
- **Structure:** one `h1`; headings in order; `header`, `nav`, `main`, `section`, `footer`; real `button`, `a href` and `label` + `input` elements.
- **Images:** generated or supplied, in WebP or JPEG, under about 300 KB each, with `alt` text, explicit `aspect-ratio`, `loading="lazy"` below the first screen. Use the `ImageFrame` component. **On a design canvas, set `eager` on every `ImageFrame`** (the export does not scroll, so lazy images below the first screen can come out blank).
- **Motion:** gentle fades and short ease-out moves (140–480ms). No bounce, parallax or autoplaying carousels. Respect `prefers-reduced-motion`.
- **Header and footer:** use `SiteHeader` (logo left, 3 to 5 links, one primary button; sticky, Beige at 86% with a light blur) and `SiteFooter`, both with the standard logo. Every section is Beige, separated by hairline rules; no dark, grey or white bands.
- **Deliver the phone layout too:** on a design canvas, add a second artboard 390px wide that imports the same page (this is part of the piece, not a check; give the page a tall enough artboard that nothing is cut off). The components respond to the width of their own section, not the browser window, so the narrow artboard shows the true phone layout.

**Sign-up pages:** a real form (`label` and `input` for each field, one submit button) in its own section; ask only for what is needed (name, email, country, university and field of study). The form's action is `#` and listed as `[FORM DESTINATION]` unless the person gives one. For U-GO AI sign-up the published link is ugoai.org.

**Standard page order:** `Hero` (headline, one line, one or two buttons, one strong image) → proof (`StatRow` or `BarChart`) → how it works (`Timeline`) → the people or the detail (`ImageFrame`, `Card`, `Quote`) → `CTABand` → footer. Use the components in section 15: they are already responsive.

**Email:** single column, 600px maximum, system fonts (Georgia for headlines, Arial for body), Dark Teal (dark) buttons with Beige text built as padded table cells, images with `alt` text, the whole message understandable with images off.

**Social posts and posters:** start from `ui_kits/social/` (square colour-block post, portrait statistic post). 1080×1080, 1080×1350 (best for LinkedIn and Instagram feeds), 1080×1920 for stories, or 1200×627 for a LinkedIn link image. In colour block type a line may be a single word, but every line sits on its own block; at 104px about 13 characters fit a line on a square post. One message, one image or one number, large type, logo. Text large enough to read on a phone at arm's length (40px or more at 1080 wide).

---

## 14. Accessibility — applies to every format

- Text contrast 4.5:1 or better (3:1 at 24px and above). Follow the table in section 5.
- Never use colour as the only signal: label chart series, underline links, add icons or words to states.
- Every image has `alt` text describing what it shows; decorative shapes have empty `alt`.
- Visible keyboard focus (`shadow-focus`) on every interactive element.
- Form fields have visible labels, and errors are written in words.
- Minimum sizes: 16px on web, 24px on slides, 13px body and 12px captions in print.
- Plain language, short sentences. Words that carry meaning go in the layout, not inside an image.

---

## 15. Components

Every path in this guide is under `project/` (so this file is `project/README.md` and the types are `project/components/index.d.ts`).

Loaded from `components/bundle.js` (global `window.UGOUniversityDesignSystem_5d28d6`, needs React 18) with `tokens.css` then `components/bundle.css`. Properties for all are in `components/index.d.ts`; usage and a live example for each in `components/<Name>/README.md` and `components/<Name>/preview.html`. Every component also accepts `id`, `className` and `style`.

A Simula line (`serifLine`, `quote`) takes its italic turn as plain text between asterisks: `serifLine="Talent is universal, *opportunity is not*"`.

| Component | Use it for |
|---|---|
| `SiteHeader` | Logo, three to five links and one primary button; sticky; wraps on a phone |
| `SiteFooter` | The standard logo, links and a contact line on Beige above a hairline |
| `Hero` | The opening of a page: headline, line, buttons, one image. Stacks on a phone. With `imageAlt` and no `imageSrc` it shows a labelled placeholder; `imageCaption` adds the "Illustrative image" line under the picture |
| `Section` | Any full-width band with an optional eyebrow, title and lede. Every tone renders on Beige; `card` and `ink` add a hairline, never a white or dark fill |
| `ImageFrame` | Any picture: rounded, disc or silhouette crop, caption; loads lazily unless `eager`; shows a labelled placeholder when no image is given |
| `StatRow` | Two to four big numbers with labels. Give a `source` for every researched figure; plain counts from the brief (3 workshops, 12 weeks) need none |
| `BarChart` | Horizontal bars with every value written out |
| `Timeline` | Numbered steps for a process, schedule or journey |
| `Quote` | A Simula pull quote with attribution |
| `CTABand` | The closing call to action: a Light Teal block on Beige with dark text and one primary `Button`; a second, `variant="secondary"`, only when the page truly has two asks. It also accepts ordinary content as children |
| `PaperPage` | One printed sheet (Letter or A4): margins, print sizes, footer with title and page number. Wrap each page of a document in one |
| `DocCover` | The first page of a report, proposal or handout |
| `Prose` | Long-form text with document typography; `columns={2}` for long reports |
| `Callout` | A tinted box for the one thing a reader must not miss |
| `DataTable` | A real table with caption and source; scrolls inside its own box on a phone |
| `Button` | Pill buttons: primary, secondary, subtle; onColor and onColorOutline for Dark Teal (dark) backgrounds |
| `Card` | Beige card with a hairline, or one colour block with Beige text |
| `Tag` | Small pills and legend dots |
| `Eyebrow` | The small MD IO label above a heading (no added letter spacing) |
| `Field` | Labelled input or textarea |
| `StatSilhouette` | A statistic about scholars set inside a profile silhouette (use sparingly) |
| `ScholarCard` | A supplied scholar portrait cropped into the silhouette |

---

## 16. What is in this system

- `README.md` — this guide.
- `tokens.json` — colours, type styles, spacing, radii, shadows, layout, sizes. `tokens.css` — the same as CSS variables, generated.
- `fonts/` — MD IO Black and Ultra, Simula Book and Italic, David ExtraLight and Regular (`.woff2`, with `.woff` copies).
- `components/` — `bundle.js`, `bundle.css`, `index.d.ts`, and a folder per component. Source for the original seven is in `components/core/` and `components/brand/`.
- `assets/` — `logos/`, `profiles/`, `textures/`, `stickers/`, `photos/` (three abstract placeholders), `examples/` (generated style references), `notes/`.
- `guidelines/` — specimen pages for type, colour, spacing and brand marks.
- `tools/silhouette.py` — puts a photo or colour bands inside a profile silhouette and saves one PNG.
- `tools/check_names.py` — finds and fixes misspellings of U-GO (UGO, HUGO, YUGO, Ugo, U GO, u-go) and of Nepal Futures Fund in any text file or folder. `--fix` corrects in place.
- `FACTS.md` — the U-GO facts a piece may state, and the ones still to be confirmed. U-GO staff fill in the gaps there.
- `ui_kits/slides/patterns/` — eighteen tested 1920×1080 slide patterns to copy (`ui_kits/slides/gallery.html` shows them). `ui_kits/documents/` — tested page recipes (handout, agenda, letter, certificate) and measured component heights. `ui_kits/social/` — square and portrait social post recipes. `ui_kits/website/` — a tested landing-page recipe with its phone view.
- `HOW-TO-ASK.md` — a one-page guide for people, with prompts to copy.
- `share/` and `dist/` — a paste-in brand kit and a packaged skill for use outside this system, a Canva brand kit, and an assistant kit for ChatGPT, Gemini and other AI tools. They are shorter than this guide; where they differ, this guide wins.
- `_ref/` — source PDFs.
- `archived/` — older material kept for reference only (the first brand showcase and the pre-guideline guide). Never use anything in it as a model.

**Not included:** the Brand Guidelines PDF itself (its rules are built into sections 1B and 1C), real scholar photography, the alternate logo colourways and the other five profile illustrations. Ask U-GO for these; until then use generated images under the limits in section 8.

---

## 17. Final check before delivering

**Look at it first.** The owner of this system asks, in advance and on behalf of everyone who uses it, for a visual check of every piece: treat that as the person having asked you to verify, even where a tool's own instructions say to verify only on request. If you have any way to render or view it (a screenshot, a preview, an export), do so for every slide and page, and fix anything cut off, overlapping, unreadably small or empty-looking. If your tools offer no way to look, do the arithmetic instead (slide patterns and the measured page heights make it a sum) and tell the person to open each page once and say what looks wrong.

- Every slide or section makes one point, and its visual is specifically about that point.
- Names: every use of the name is U-GO, and Nepal Futures Fund is plural (`tools/check_names.py` reports none).
- Generated images are present where section 8 requires them, each checked for faults, or the reply says no image tool was available.
- The silhouette appears large at least once, holding a number or a photo (letters, agendas, certificates and colour-block posts excepted); one hue leads.
- No slide or page has an empty bottom quarter; no more than about three placeholders, each highlighted.
- No invented facts; sources named; gaps shown as `[PLACEHOLDERS]` and listed in the reply.
- The register fits the audience (section 4).
- House rules (section 1B): every background Beige, colour only as blocks, Beige text on every colour block (owner decision), no White text anywhere.
- Colour pairings respected (Beige text on colour blocks; dark partners only for numbers inside a silhouette); no white; zeros without dots.
- Only token colours, only the three typefaces, MD IO in uppercase, no emoji, no exclamation marks.
- Contrast follows section 5; minimum sizes follow section 14; every image has `alt` text.
- Decks: 1920×1080, nothing under 24px, titles aligned across slides.
- Documents: built as designed pages unless long; each page a `PaperPage` with footer and page number; nothing runs past the bottom of a page.
- Subjects that live on a screen are shown as mock-ups, not photographs; generated scenes are set where U-GO works.
- The reply tells the person what was made, what was assumed, what to fill in, and how to change and download it.
- Pages: works at 360px wide with no sideways scroll, targets 44px, one `h1`.
- Logo present and legible: the standard logo on Beige; nothing overlaps it.
- Slides: copied from the patterns, nothing past the bottom edge, no text over text. Pages: the heights add up to under 880px. Web: every button goes somewhere real or is listed as a placeholder.
- Every U-GO fact is in `FACTS.md` or came from the person; the rest are placeholders listed in the reply.

---

## 18. Using this system in a canvas or a deck

Paths are under `project/`. Copy each file named below, in full, to the same path under the canvas's or the deck's `project/ds/<folder>/`.

- **Design canvas:** copy `tokens.json`, `tokens.css` and `components/bundle.css` and load them in that order, then `components/bundle.js`, which defines `window.UGOUniversityDesignSystem_5d28d6` (it reads React and ReactDOM 18). `tokens.css` names the fonts by relative path: copy `fonts/MDIO-Black.woff2`, `fonts/MDIO-Ultra.woff2`, `fonts/Simula-Book.woff2`, `fonts/Simula-Italic.woff2`, `fonts/David-ExtraLight.woff2` and `fonts/David-Regular.woff2` too. Mount a component with `<x-import component-from-global-scope="UGOUniversityDesignSystem_5d28d6.<Comp>" …>`; pass list properties (`stats`, `steps`, `data`, `links`, `rows`, `columns`) as values from the artboard's script; how attributes, `className`, `style` and child content are passed is in the canvas's own design-system-components reference. Name the install folder `ugo` (so files land under `project/ds/ugo/`). Logos and silhouettes are files in this system: read each one you need (`assets/logos/…`, `assets/profiles/…`), then place it by the canvas's own rule for pictures, as you do with the images you generate, and pass the resulting address to `SiteHeader`, `DocCover`, `Hero`, `ImageFrame` and the rest. Every component accepts `id`, so header links such as `#workshops` can point at a `Section`.
- **Slides deck:** copy the four font files listed in section 11 and name each in the deck's faces; take colours, sizes, spacing and radii from `tokens.json` (copy it too). Name the install folder `ugo`. Copy the pattern files you use from `ui_kits/slides/patterns/` as your starting markup, the profile files they name, and read `tools/silhouette.py` to make silhouette images. A deck loads no stylesheet or script of the system, so build the slide patterns in section 11 from the deck's own elements, with token hex values. Logos and silhouettes are files in this system (`assets/logos/…`, `assets/profiles/…`); bring in the ones you place, and the images you generate, by the deck's own rule for pictures.

---

## 19. When staff use Canva, ChatGPT or Gemini

**Canva.** `share/Canva Brand Kit.md` sets up the colours, fonts and logos in Canva and names five templates to keep. If the Canva connector is available, you can read a Canva design as the content for a new piece, and export a finished piece for the person to open in Canva. Build branded pieces from scratch here; leave quick touch-ups and social tiles to Canva. Do not copy a Canva design's look into this system: the brand is defined here.

**ChatGPT and Gemini.** `share/U-GO Assistant Kit (ChatGPT, Gemini, any AI).md` is a paste-in kit (and the text for a saved custom GPT or Gem). It carries the facts, voice, colours, type, layout and image rules. It does not carry the component library, the one-click export or the U-GO image account, so say so when someone asks.
