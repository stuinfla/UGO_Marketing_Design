"""U-GO University branded PowerPoint builder (python-pptx), following the Brand Guidelines (Jan 2025).

Every slide is Background Beige. Colour arrives as blocks, discs and silhouettes; text on a colour
block is that colour's own dark partner. No white, no dark slides, no letter spacing.

Usage:
    import sys; sys.path.insert(0, "<skill>/scripts")
    from ugo_pptx import Deck
    d = Deck()                                   # 16:9
    d.title("Build with AI", "Free, online, taught by practitioners", label="U-GO AI · 2026")
    d.section("02", "Where we work")
    d.content("Why it works", ["Point one", "Point two"], label="OUR IMPACT")
    d.stats("What the numbers say", [("98", "%", "of U-GO scholars advance to the next grade"),
                                     ("6,715", "", "scholars today, on the way to 10,001")])
    d.quote("[An approved quote of up to 25 words]", "[NAME] · [ROLE]")
    d.closing("Make opportunity as universal as talent")
    d.save("/mnt/user-data/outputs/deck.pptx")
Every function also accepts notes="..." for speaker notes. Never invent figures or quotes.
"""
import os
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR

HERE = os.path.dirname(os.path.abspath(__file__))
ASSETS = os.path.join(HERE, "..", "assets")
A = lambda *p: os.path.join(ASSETS, *p)
C = lambda h: RGBColor.from_string(h)

BEIGE, INK, BODY, MUTED, HAIR = C("F1F1EC"), C("1C3B40"), C("34403F"), C("586362"), C("D3D8D4")
# light colour -> its dark partner (Brand Guidelines colour pairings)
PAIR = {"lightTeal": ("80DEBA", "0A2E1C"), "orange": ("FFBA29", "30210A"), "cornflower": ("94B2FF", "262B3B"),
        "pink": ("FFA3E5", "331C2E"), "lime": ("BAD626", "242905"), "darkTeal": ("4F9EB0", "1C3B40"),
        "royalBlue": ("477DE8", "12213B"), "darkGreen": ("6B7D08", "292B08")}

USE_FALLBACK_FONTS = True   # True for files people open on computers without the brand fonts
DISPLAY = "Arial Black" if USE_FALLBACK_FONTS else "MD IO"
SERIF = "Georgia" if USE_FALLBACK_FONTS else "Simula"
SANS = "Calibri Light" if USE_FALLBACK_FONTS else "David"   # body is David ExtraLight

W, H = Inches(13.333), Inches(7.5)
M = Inches(0.8)
LOGO_RATIO = 334 / 701          # UGO_Logo_horizontal.png includes its clear space
LOGO_COVER_W = Inches(2.9)      # about 1/6 of the slide diagonal
LOGO_SMALL_W = Inches(2.0)      # never smaller than 1/9 of the diagonal


class Deck:
    def __init__(self, lead="lightTeal"):
        self.prs = Presentation()
        self.prs.slide_width, self.prs.slide_height = W, H
        self._blank = self.prs.slide_layouts[6]
        self.lead = lead

    def _slide(self, notes=None):
        s = self.prs.slides.add_slide(self._blank)
        s.background.fill.solid(); s.background.fill.fore_color.rgb = BEIGE
        if notes:
            s.notes_slide.notes_text_frame.text = notes
        return s

    def _text(self, s, x, y, w, h, text, font, size, color, upper=False, italic=False,
              align=PP_ALIGN.LEFT, anchor=MSO_ANCHOR.TOP, line=None):
        tb = s.shapes.add_textbox(x, y, w, h)
        tf = tb.text_frame; tf.word_wrap = True; tf.vertical_anchor = anchor
        tf.margin_left = tf.margin_right = tf.margin_top = tf.margin_bottom = 0
        for i, t in enumerate(text if isinstance(text, list) else [text]):
            p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
            p.alignment = align
            if line: p.line_spacing = line
            r = p.add_run(); r.text = t.upper() if upper else t
            f = r.font; f.name, f.size, f.italic = font, Pt(size), italic; f.color.rgb = color
        return tb

    def _block(self, s, x, y, w, h, hue, shape=MSO_SHAPE.ROUNDED_RECTANGLE):
        b = s.shapes.add_shape(shape, x, y, w, h)
        b.fill.solid(); b.fill.fore_color.rgb = C(PAIR[hue][0]); b.line.fill.background(); b.shadow.inherit = False
        if shape == MSO_SHAPE.ROUNDED_RECTANGLE: b.adjustments[0] = 0.08
        return b

    def _logo(self, s, where="top"):
        w = LOGO_COVER_W if where == "top" else LOGO_SMALL_W
        h = int(w * LOGO_RATIO)
        x = int((W - w) / 2) if where == "top" else W - M - w
        y = Inches(0.25) if where == "top" else H - Inches(0.35) - h
        s.shapes.add_picture(A("logos", "UGO_Logo_horizontal.png"), x, y, width=w, height=h)

    def _eyebrow(self, s, text, x, y):
        self._text(s, x, y, Inches(9), Inches(0.3), text, DISPLAY, 14, MUTED, upper=True)

    def title(self, title, serif_line="", label="", notes=None):
        s = self._slide(notes)
        s.shapes.add_picture(A("profiles", "p01.png"), Inches(8.2), Inches(1.7), height=Inches(5.8))
        self._logo(s, "top")
        if label: self._eyebrow(s, label, M, Inches(2.4))
        self._text(s, M, Inches(2.8), Inches(7.2), Inches(2.6), title, DISPLAY, 52, INK, upper=True, line=0.95)
        if serif_line: self._text(s, M, Inches(5.5), Inches(7.2), Inches(1), serif_line, SERIF, 26, INK)
        return s

    def section(self, number, title, notes=None):
        s = self._slide(notes)
        light, dark = PAIR[self.lead]
        self._block(s, Inches(8.6), Inches(1.2), Inches(5.2), Inches(5.2), self.lead, MSO_SHAPE.OVAL)
        self._text(s, M, Inches(2.2), Inches(4), Inches(1.4), number, DISPLAY, 96, C(dark))
        self._text(s, M, Inches(3.8), Inches(7.6), Inches(2.4), title, DISPLAY, 54, INK, upper=True, line=0.95)
        return s

    def content(self, heading, bullets, label="", image=None, notes=None):
        s = self._slide(notes)
        if label: self._eyebrow(s, label, M, Inches(0.7))
        tw = Inches(6.6) if image else Inches(11.7)
        self._text(s, M, Inches(1.1), tw, Inches(1.4), heading, DISPLAY, 34, INK, upper=True, line=0.95)
        self._text(s, M, Inches(2.8), tw, Inches(4), ["•  " + b for b in bullets], SANS, 22, BODY, line=1.3)
        if image:
            s.shapes.add_picture(image, Inches(7.9), Inches(0.9), height=Inches(5.7))
            self._text(s, Inches(7.9), Inches(6.75), Inches(4.6), Inches(0.3), "Illustrative image", SANS, 12, MUTED)
        return s

    def stats(self, heading, items, label="", notes=None):
        """items: (value, unit, label) tuples, 1-3 of them. unit ('%', '$' or '') prints at half size."""
        s = self._slide(notes)
        if label: self._eyebrow(s, label, M, Inches(0.7))
        self._text(s, M, Inches(1.1), Inches(11.7), Inches(0.9), heading, DISPLAY, 34, INK, upper=True)
        hues = [self.lead, "orange", "cornflower"]
        n = len(items); gap = Inches(0.4); cw = int((W - 2 * M - gap * (n - 1)) / n)
        for i, (val, unit, cap) in enumerate(items):
            x = M + i * (cw + gap)
            bar = self._block(s, x, Inches(2.6), cw, Inches(0.12), hues[i % 3], MSO_SHAPE.RECTANGLE)
            tb = self._text(s, x, Inches(2.95), cw, Inches(1.6), val, DISPLAY, 80, INK)
            if unit:
                r = tb.text_frame.paragraphs[0].add_run(); r.text = unit
                r.font.name, r.font.size, r.font.color.rgb = DISPLAY, Pt(40), INK
            self._text(s, x, Inches(4.6), cw, Inches(1.2), cap, SERIF, 20, INK, line=1.15)
        return s

    def quote(self, text, attribution="", notes=None):
        s = self._slide(notes)
        light, dark = PAIR[self.lead]
        self._block(s, M, Inches(0.8), W - 2 * M, H - Inches(1.6), self.lead)
        self._text(s, Inches(1.5), Inches(1.6), Inches(10.3), Inches(3.6), "“" + text + "”", SERIF, 40, C(dark),
                   anchor=MSO_ANCHOR.MIDDLE, line=1.1)
        if attribution: self._text(s, Inches(1.5), Inches(5.6), Inches(10), Inches(0.4), attribution, DISPLAY, 16, C(dark), upper=True)
        return s

    def image(self, heading, image_path, caption="Illustrative image", notes=None):
        s = self._slide(notes)
        self._text(s, M, Inches(0.7), Inches(11.7), Inches(0.8), heading, DISPLAY, 30, INK, upper=True)
        s.shapes.add_picture(image_path, M, Inches(1.7), height=Inches(4.9))
        if caption: self._text(s, M, Inches(6.75), Inches(11.5), Inches(0.4), caption, SANS, 12, MUTED)
        return s

    def closing(self, line="Make opportunity as universal as talent", contact="info@ugouniversity.org  ·  ugouniversity.org", notes=None):
        s = self._slide(notes)
        self._text(s, Inches(8.4), Inches(0.7), Inches(4.1), Inches(2.2), ["Talent is", "universal", "opportunity", "is not"], DISPLAY, 30, INK, upper=True, align=PP_ALIGN.RIGHT, line=0.95)
        self._text(s, M, Inches(2.9), Inches(9), Inches(1.8), line, SERIF, 44, INK, line=1.05)
        self._text(s, M, Inches(6.6), Inches(8), Inches(0.4), contact, SANS, 16, BODY)
        self._logo(s, "corner")
        return s

    def save(self, path):
        self.prs.save(path); return path
