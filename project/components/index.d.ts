import * as React from "react";

// ── ScholarCard ──
/**
 * A scholar's portrait cropped into the profile silhouette, with name / country / field.
 *
 * @startingPoint section="Brand" subtitle="Scholar portrait in silhouette crop" viewport="700x460"
 */
export interface ScholarCardProps extends React.HTMLAttributes<HTMLElement> {
  /** Scholar's name — set in Simula. */
  name: string;
  /** Country — Simula italic. */
  country?: string;
  /** Field of study — David. */
  field?: string;
  /** Portrait image URL. */
  photoSrc: string;
  /** Profile PNG whose alpha crops the photo (assets/profiles/p01–p05.png). */
  maskSrc: string;
  /** Halo hue behind the cut-out. @default "lightTeal" */
  tone?: "pink" | "lightTeal" | "lime" | "cornflower" | "orange" | "darkTeal" | string;
  /** Card width in px (or any CSS width). @default 260 */
  width?: number | string;
}

/** A scholar's portrait cropped into the profile silhouette, with name / country / field. */
export function ScholarCard(props: ScholarCardProps): JSX.Element;

// ── StatSilhouette ──
/**
 * Signature impact statistic — a big MD IO number set inside a watercolour profile.
 *
 * @startingPoint section="Brand" subtitle="Stat inside a watercolour silhouette" viewport="700x420"
 */
export interface StatSilhouetteProps extends React.HTMLAttributes<HTMLElement> {
  /** The headline figure, e.g. "98" or "90". */
  value: React.ReactNode;
  /** Unit shown small & raised. @default "%" */
  unit?: string;
  /** Supporting line beneath the number. */
  caption?: string;
  /** Path to a watercolour profile PNG (assets/profiles/p01–p05.png). */
  profileSrc: string;
  /** Number colour. @default the profile's dark partner */
  numberColor?: string;
  /** Caption colour (defaults to numberColor). */
  captionColor?: string;
  /** Figure width in px (or any CSS width). @default 300 */
  width?: number | string;
}

/** Signature impact statistic — a big MD IO number set inside a watercolour profile. */
export function StatSilhouette(props: StatSilhouetteProps): JSX.Element;

// ── Button ──
/**
 * Primary call-to-action button. MD IO uppercase label, pill by default.
 * Use `onColor` when sitting on a colour block (e.g. the Light Teal CTA block).
 *
 * @startingPoint section="Core" subtitle="Pill button in all variants" viewport="700x220"
 */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style. @default "primary" */
  variant?: "primary" | "secondary" | "subtle" | "onColor" | "onColorOutline";
  /** @default "md" */
  size?: "sm" | "md" | "lg";
  /** Rounded pill (true) or soft rect. @default true */
  pill?: boolean;
  /** Stretch to container width. @default false */
  full?: boolean;
  disabled?: boolean;
  /** Render as another element, e.g. "a". @default "button" */
  as?: "button" | "a";
  children?: React.ReactNode;
}

/** Primary call-to-action button. MD IO uppercase label, pill by default. */
export function Button(props: ButtonProps): JSX.Element;

// ── Card ──
/**
 * A Beige card with a hairline border, or a block of one light colour with its dark partner text.
 *
 * @startingPoint section="Core" subtitle="Beige card with a hairline, or one colour block" viewport="700x260"
 */
export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Make the card a block of one light colour; the text becomes that colour's dark partner. "ink" renders Beige. */
  tone?: "beige" | "lightTeal" | "lime" | "orange" | "cornflower" | "pink" | "darkTeal" | "darkGreen" | "blue" | "royalBlue" | "ink" | string;
  /** Remove shadow, use a hairline border instead. @default false */
  flat?: boolean;
  /** Inner padding. @default "lg" */
  pad?: "none" | "sm" | "md" | "lg" | string;
  children?: React.ReactNode;
}

/** A Beige card with a hairline border (no white), or one colour block. */
export function Card(props: CardProps): JSX.Element;

// ── Eyebrow ──
export interface EyebrowProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Show a short rule before the label. @default false */
  rule?: boolean;
  /** Override color (e.g. a campaign hue on a dark section). */
  color?: string;
  children?: React.ReactNode;
}

/** Small MD IO label that sits above section headings (no added letter spacing). */
export function Eyebrow(props: EyebrowProps): JSX.Element;

// ── Field ──
export interface FieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Uppercase MD IO label above the control. */
  label?: string;
  /** Helper text below the control. */
  hint?: string;
  /** Input type (ignored when textarea). @default "text" */
  type?: string;
  /** Render a multiline textarea. @default false */
  textarea?: boolean;
  required?: boolean;
}

/** Labelled text input / textarea with dark-teal focus ring. */
export function Field(props: FieldProps): JSX.Element;

// ── Tag ──
export type ToneName =
  | "pink" | "lightTeal" | "darkTeal" | "lime"
  | "orange" | "cornflower" | "darkGreen" | "royalBlue" | "blue";

/**
 * Small pill for countries, fields of study, and map legends.
 *
 * @startingPoint section="Core" subtitle="Outline, solid & dot tags" viewport="700x180"
 */
export interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Campaign hue. @default "darkTeal" */
  tone?: ToneName | string;
  /** Render as a legend dot + label (no border/fill). @default false */
  dot?: boolean;
  /** Solid filled pill instead of outline. @default false */
  solid?: boolean;
  children?: React.ReactNode;
}

/** Small pill for countries, fields of study, and map legends. */
export function Tag(props: TagProps): JSX.Element;

// ── Layout components (responsive) ──
export type SectionTone = "page" | "card" | "sunken" | "ink";
/** royalBlue and blue are the real Royal Blue #477DE8; "ink" is Dark Teal (dark) #1C3B40 for chart bars. */
export type HueName = "pink" | "lightTeal" | "lime" | "orange" | "cornflower" | "darkTeal" | "darkGreen" | "royalBlue" | "blue" | "ink";

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  /** Small uppercase label above the title. */
  eyebrow?: string;
  /** Section heading (rendered as h2, MD IO uppercase). */
  title?: string;
  /** One or two sentences under the title. */
  lede?: string;
  /** Background. @default "page" */
  tone?: SectionTone;
  /** Heading alignment. @default "start" */
  align?: "start" | "center";
  /** Use the narrow reading width. @default false */
  narrow?: boolean;
  children?: React.ReactNode;
}
/** A full-width band with a centred container and an optional heading block. */
export function Section(props: SectionProps): JSX.Element;

export interface ImageFrameProps extends React.HTMLAttributes<HTMLElement> {
  /** Image address. Leave empty to show a labelled placeholder. */
  src?: string;
  /** What the image shows (also the placeholder label). */
  alt?: string;
  /** CSS aspect ratio for the rounded shape. @default "16 / 9" */
  ratio?: string;
  /** Crop shape. @default "rounded" */
  shape?: "rounded" | "disc" | "silhouette" | "bleed";
  /** Profile PNG used as the mask when shape is "silhouette" (assets/profiles/p01–p05.png). */
  maskSrc?: string;
  /** Caption under the image, e.g. "Illustrative image". */
  caption?: string;
  /** Load at once instead of lazily (use for the first image on a page). @default false */
  eager?: boolean;
  /** @default "cover" */
  fit?: "cover" | "contain";
  /** CSS object-position. @default "center" */
  position?: string;
}
/** A picture cropped to a brand shape, with optional caption. */
export function ImageFrame(props: ImageFrameProps): JSX.Element;

export interface HeroProps extends React.HTMLAttributes<HTMLElement> {
  eyebrow?: string;
  /** Main headline (h1, MD IO uppercase). */
  title?: string;
  /** A Simula line under the headline. Plain text; put the italic turn between asterisks: "Talent is universal, *opportunity is not.*" */
  serifLine?: React.ReactNode;
  /** One short paragraph. */
  body?: string;
  /** The hero image: generated or supplied for this page's subject. */
  imageSrc?: string;
  /** What the image shows. With no imageSrc, this text labels a placeholder; with neither, the hero is text only. */
  imageAlt?: string;
  /** A caption under the hero image, for example "Illustrative image". */
  imageCaption?: string;
  /** @default "rounded" */
  imageShape?: "rounded" | "disc" | "silhouette";
  /** @default "4 / 3" */
  imageRatio?: string;
  maskSrc?: string;
  /** @default "page" */
  tone?: SectionTone;
  /** Put the image first on wide screens. @default false */
  reverse?: boolean;
  /** Buttons. */
  children?: React.ReactNode;
}
/** Headline block beside (or above) one strong image. Stacks on narrow screens. */
export function Hero(props: HeroProps): JSX.Element;

export interface Stat { value: React.ReactNode; unit?: string; label?: string; source?: string; tone?: HueName | string; }
export interface StatRowProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Two to four figures. */
  stats: Stat[];
}
/** Two to four big numbers with labels. */
export function StatRow(props: StatRowProps): JSX.Element;

export interface QuoteProps extends React.HTMLAttributes<HTMLElement> {
  /** The quotation (or pass it as children). */
  quote?: React.ReactNode;
  name?: string;
  role?: string;
  /** Rule colour. @default "lightTeal" */
  tone?: HueName | string;
  children?: React.ReactNode;
}
/** A Simula pull quote with attribution. */
export function Quote(props: QuoteProps): JSX.Element;

export interface Step { title?: string; text?: string; label?: string; marker?: React.ReactNode; tone?: HueName | string; }
export interface TimelineProps extends React.HTMLAttributes<HTMLOListElement> {
  /** Three to six steps, in order. */
  steps: Step[];
}
/** Numbered steps for a process, schedule or journey. */
export function Timeline(props: TimelineProps): JSX.Element;

export interface CTABandProps extends React.HTMLAttributes<HTMLElement> {
  eyebrow?: string;
  /** MD IO heading. Use this or serifLine. */
  title?: string;
  /** Simula heading. */
  serifLine?: React.ReactNode;
  body?: string;
  /** Light logo shown under the text (for the last page of a document). */
  logoSrc?: string;
  /** Buttons (use Button variant="onColor"). Leave out on paper. */
  children?: React.ReactNode;
}
/** The closing call to action on Beige (see the house rules in README section 1B). */
export function CTABand(props: CTABandProps): JSX.Element;

export interface Bar { label: string; value: number; display?: string; tone?: HueName | string; highlight?: boolean; }
export interface BarChartProps extends React.HTMLAttributes<HTMLElement> {
  data: Bar[];
  /** Appended to each value, e.g. "%". */
  unit?: string;
  /** Value that fills the track. @default the largest value */
  max?: number;
  /** A title that states the finding. */
  title?: string;
  /** Where the numbers come from. */
  source?: string;
}
/** Horizontal bars with every value written out. */
export function BarChart(props: BarChartProps): JSX.Element;

export interface NavLink { label: string; href?: string; }
export interface SiteHeaderProps extends React.HTMLAttributes<HTMLElement> {
  /** Address of UGO_Logo_horizontal.png (or UGO_AI_Logo_clean.png for AI programme pages). */
  logoSrc?: string;
  logoAlt?: string;
  /** @default "#top" */
  homeHref?: string;
  /** Three to five links. */
  links?: NavLink[];
  /** Stick to the top while scrolling. @default true */
  sticky?: boolean;
  /** The primary Button. */
  children?: React.ReactNode;
}
/** Logo, a few links and one primary action. Wraps on a phone. */
export function SiteHeader(props: SiteHeaderProps): JSX.Element;

export interface SiteFooterProps extends React.HTMLAttributes<HTMLElement> {
  /** Address of the light horizontal logo. */
  logoSrc?: string;
  logoAlt?: string;
  links?: NavLink[];
  /** Contact line. @default "ugouniversity.org" */
  note?: string;
  children?: React.ReactNode;
}
/** The standard logo, links and a contact line on Beige (see the house rules in README section 1B). */
export function SiteFooter(props: SiteFooterProps): JSX.Element;

export interface ProseProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 2 flows long text into two columns when there is room. @default 1 */
  columns?: 1 | 2;
  /** Headings (h2, h3), paragraphs, lists, links. Give the opening paragraph class "ugo-standfirst" for a Simula standfirst. */
  children?: React.ReactNode;
}
/** Long-form text with document typography. */
export function Prose(props: ProseProps): JSX.Element;

export interface CalloutProps extends React.HTMLAttributes<HTMLElement> {
  /** Short uppercase label, e.g. "Key points". */
  title?: string;
  /** Block colour; the text becomes its dark partner automatically. @default "lightTeal" */
  tone?: "lightTeal" | "lime" | "orange" | "pink" | "cornflower" | "darkTeal" | "darkGreen" | "blue" | "ink";
  children?: React.ReactNode;
}
/** A tinted box for the one thing a reader must not miss. */
export function Callout(props: CalloutProps): JSX.Element;

export interface DataTableProps extends React.HTMLAttributes<HTMLElement> {
  /** Column headings. */
  columns: string[];
  /** One array per row; the first cell is the row heading. */
  rows: React.ReactNode[][];
  /** A title that says what the table shows. */
  caption?: string;
  source?: string;
  /** Indexes of columns to right-align as numbers, e.g. [1, 2]. */
  numeric?: number[];
}
/** A real table with a caption and source; scrolls sideways inside its own box on a phone. */
export function DataTable(props: DataTableProps): JSX.Element;

export interface DocCoverProps extends React.HTMLAttributes<HTMLElement> {
  eyebrow?: string;
  /** Document title (h1, MD IO uppercase). */
  title?: string;
  /** Simula line; italic turn between asterisks. */
  subtitle?: React.ReactNode;
  /** Date and author line. */
  meta?: string;
  logoSrc?: string;
  logoAlt?: string;
  /** One image made for the document's subject. */
  imageSrc?: string;
  imageAlt?: string;
  /** Always renders on Beige (the Brand Guidelines allow no other background). @default "page" */
  tone?: "page" | "ink";
}
/** The first page of a report, proposal or handout. */
export function DocCover(props: DocCoverProps): JSX.Element;

export interface PaperPageProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Sheet size: letter 816x1056px, a4 794x1123px. @default "letter" */
  size?: "letter" | "a4";
  /** Paper is always Beige; card and ink are kept for old pieces and render Beige. @default "page" */
  tone?: "page" | "card" | "ink";
  /** Document title shown bottom-left on the page. */
  footerTitle?: string;
  /** Page number shown bottom-right. */
  pageNumber?: number | string;
  /** Remove the margins so sections and images can run to the paper's edge. @default false */
  bleed?: boolean;
  children?: React.ReactNode;
}
/** One printed sheet with 0.75in margins, print type sizes and a footer. */
export function PaperPage(props: PaperPageProps): JSX.Element;
