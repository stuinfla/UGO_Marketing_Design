/* @ds-bundle: {"format":4,"namespace":"UGOUniversityDesignSystem_5d28d6","components":[{"name":"ScholarCard","sourcePath":"components/brand/ScholarCard.jsx"},{"name":"StatSilhouette","sourcePath":"components/brand/StatSilhouette.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Eyebrow","sourcePath":"components/core/Eyebrow.jsx"},{"name":"Field","sourcePath":"components/core/Field.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"Section","sourcePath":"components/layout"},{"name":"ImageFrame","sourcePath":"components/layout"},{"name":"Hero","sourcePath":"components/layout"},{"name":"StatRow","sourcePath":"components/layout"},{"name":"Quote","sourcePath":"components/layout"},{"name":"Timeline","sourcePath":"components/layout"},{"name":"CTABand","sourcePath":"components/layout"},{"name":"BarChart","sourcePath":"components/layout"},{"name":"SiteHeader","sourcePath":"components/layout"},{"name":"SiteFooter","sourcePath":"components/layout"},{"name":"Prose","sourcePath":"components/layout"},{"name":"Callout","sourcePath":"components/layout"},{"name":"DataTable","sourcePath":"components/layout"},{"name":"DocCover","sourcePath":"components/layout"},{"name":"PaperPage","sourcePath":"components/layout"}],"sourceHashes":{"components/brand/ScholarCard.jsx":"0c8c76f21054","components/brand/StatSilhouette.jsx":"783d9608f4fa","components/core/Button.jsx":"62b0bb8710ed","components/core/Card.jsx":"ba22f9e4832e","components/core/Eyebrow.jsx":"86394c679891","components/core/Field.jsx":"f9135a3a3d25","components/core/Tag.jsx":"9ff1d82a3805"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.UGOUniversityDesignSystem_5d28d6 = window.UGOUniversityDesignSystem_5d28d6 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/brand/ScholarCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * U-GO University — ScholarCard
 * A scholar's photo cropped into the profile silhouette, with their name
 * (Simula), country and field beneath — exactly as on "Meet the Scholars".
 *
 * `photoSrc` is the portrait; `maskSrc` is a profile PNG whose alpha defines
 * the silhouette crop (assets/profiles/p01–p05.png). `tone` tints the soft
 * watercolour halo behind the cut-out.
 */
const HALO = {
  pink: "var(--ugo-pink)",
  lightTeal: "var(--ugo-light-teal)",
  lime: "var(--ugo-lime)",
  cornflower: "var(--ugo-cornflower)",
  orange: "var(--ugo-orange)",
  darkTeal: "var(--ugo-dark-teal)"
};
function ScholarCard({
  name,
  country,
  field,
  photoSrc,
  maskSrc,
  tone = "lightTeal",
  width = 260,
  style = {},
  ...rest
}) {
  const mask = {
    WebkitMaskImage: `url(${maskSrc})`,
    maskImage: `url(${maskSrc})`,
    WebkitMaskRepeat: "no-repeat",
    maskRepeat: "no-repeat",
    WebkitMaskSize: "contain",
    maskSize: "contain",
    WebkitMaskPosition: "center",
    maskPosition: "center"
  };
  return /*#__PURE__*/React.createElement("article", _extends({
    style: {
      width: typeof width === "number" ? `${width}px` : width,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: "100%",
      aspectRatio: "1 / 1.12"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      background: HALO[tone] || tone,
      opacity: 0.35,
      ...mask
    }
  }), /*#__PURE__*/React.createElement("img", {
    src: photoSrc,
    alt: name,
    style: {
      position: "absolute",
      inset: 0,
      width: "100%",
      height: "100%",
      objectFit: "cover",
      ...mask
    }
  })), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: "var(--font-serif)",
      fontWeight: 400,
      textTransform: "none",
      letterSpacing: 0,
      fontSize: "22px",
      lineHeight: 1.05,
      color: "var(--text-primary)",
      margin: "14px 0 4px"
    }
  }, name), country && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-serif)",
      fontStyle: "italic",
      fontSize: "16px",
      color: "var(--text-primary)",
      marginBottom: "6px"
    }
  }, country), field && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-body)",
      fontWeight: 400,
      fontSize: "14px",
      color: "var(--text-body)"
    }
  }, field));
}
Object.assign(__ds_scope, { ScholarCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/ScholarCard.jsx", error: String((e && e.message) || e) }); }

// components/brand/StatSilhouette.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * U-GO University — StatSilhouette
 * The brand's signature impact statistic: an oversized MD IO number set
 * inside a watercolour profile silhouette, with a caption beneath the number.
 *
 * Pass `profileSrc` = the path to one of the watercolour profile PNGs
 * (assets/profiles/p01–p05.png). The number colour defaults to that
 * profile's dark partner (Brand Guidelines colour pairings).
 */
const PROFILE_INK = { p01: "#0a2e1c", p02: "#30210a", p03: "#12213b", p04: "#1c3b40", p05: "#331c2e" };
const inkFor = (src) => { const m = /(p0[1-5])\.png/.exec(src || ""); return m ? PROFILE_INK[m[1]] : "#1c3b40"; };
function StatSilhouette({
  value,
  unit = "%",
  caption,
  profileSrc,
  numberColor,
  captionColor,
  width = 300,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("figure", _extends({
    style: {
      position: "relative",
      width: typeof width === "number" || /^\d+$/.test(String(width)) ? `${width}px` : width,
      margin: 0,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("img", {
    src: profileSrc,
    alt: "",
    style: {
      width: "100%",
      height: "auto",
      display: "block"
    }
  }), /*#__PURE__*/React.createElement("figcaption", {
    style: {
      position: "absolute",
      inset: 0,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      paddingTop: "12%",
      textAlign: "center",
      pointerEvents: "none"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 900,
      lineHeight: 0.9,
      letterSpacing: 0,
      color: numberColor || inkFor(profileSrc),
      fontSize: Math.round((typeof width === "number" ? width : parseFloat(width) || 300) * 0.24) + "px",
      display: "inline-flex",
      alignItems: "flex-start"
    }
  }, unit === "$" && /*#__PURE__*/React.createElement("span", { style: { fontSize: "0.5em", marginTop: "0.12em" } }, "$"), value, unit && unit !== "$" && /*#__PURE__*/React.createElement("span", { style: { fontSize: "0.5em", marginTop: "0.12em" } }, unit)), caption && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-serif)",
      fontWeight: 400,
      fontSize: Math.max(13, Math.round((typeof width === "number" ? width : parseFloat(width) || 300) * 0.05)) + "px",
      lineHeight: 1.3,
      color: captionColor || numberColor || inkFor(profileSrc),
      maxWidth: "62%",
      marginTop: "8px"
    }
  }, caption)));
}
Object.assign(__ds_scope, { StatSilhouette });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/StatSilhouette.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * U-GO University — Button
 * MD IO uppercase label, pill shape. Primary is Royal-Blue ink on beige;
 * secondary is an outlined ghost; subtle is text-only.
 */
function Button({
  children,
  variant = "primary",
  size = "md",
  pill = true,
  full = false,
  disabled = false,
  as = "button",
  style = {},
  ...rest
}) {
  const Tag = as;
  const sizes = {
    sm: {
      fontSize: "12px",
      padding: "9px 18px",
      letterSpacing: 0
    },
    md: {
      fontSize: "14px",
      padding: "13px 26px",
      letterSpacing: 0
    },
    lg: {
      fontSize: "16px",
      padding: "17px 36px",
      letterSpacing: 0
    }
  };
  const base = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "0.5em",
    fontFamily: "var(--font-display)",
    fontWeight: 900,
    textTransform: "uppercase",
    lineHeight: 1,
    border: "1.5px solid transparent",
    borderRadius: pill ? "var(--radius-pill)" : "var(--radius-sm)",
    cursor: disabled ? "not-allowed" : "pointer",
    textDecoration: "none",
    width: full ? "100%" : "auto",
    transition: "background var(--dur-fast) var(--ease-out), color var(--dur-fast) var(--ease-out), border-color var(--dur-fast) var(--ease-out), transform var(--dur-fast) var(--ease-out)",
    opacity: disabled ? 0.45 : 1,
    ...sizes[size]
  };
  const variants = {
    primary: {
      background: "var(--ugo-orange)",
      color: "var(--ugo-beige)",
      borderColor: "var(--ugo-orange)"
    },
    secondary: {
      background: "transparent",
      color: "var(--text-primary)",
      borderColor: "var(--text-primary)"
    },
    subtle: {
      background: "transparent",
      color: "var(--text-primary)",
      borderColor: "transparent",
      padding: sizes[size].padding.replace(/\d+px (\d+)px/, m => m) // keep
    },
    onColor: {
      background: "var(--ugo-beige)",
      color: "var(--ugo-royal-blue)",
      borderColor: "var(--ugo-beige)"
    },
    onColorOutline: {
      background: "transparent",
      color: "var(--ugo-beige)",
      borderColor: "var(--ugo-beige)"
    }
  };
  const [hover, setHover] = React.useState(false);
  const hoverStyle = hover && !disabled ? {
    primary: {
      background: "#f0a81f",
      borderColor: "#f0a81f"
    },
    secondary: {
      background: "var(--text-primary)",
      color: "var(--ugo-beige)"
    },
    subtle: {
      textDecoration: "underline"
    },
    onColor: {
      transform: "translateY(-1px)"
    },
    onColorOutline: {
      background: "var(--ugo-beige)",
      color: "var(--ugo-royal-blue)"
    }
  }[variant] : null;
  return /*#__PURE__*/React.createElement(Tag, _extends({
    disabled: as === "button" ? disabled : undefined,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      ...base,
      ...variants[variant],
      ...hoverStyle,
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * U-GO University — Card
 * A Beige card with a hairline border (no white, Brand Guidelines 2025).
 * `tone` makes it a block of one light colour, with that colour's dark
 * partner as the text colour. `flat` removes the shadow for grouped lists.
 */
const TONE_BG = {
  beige: "var(--ugo-beige)",
  lightTeal: "var(--ugo-light-teal)",
  lime: "var(--ugo-lime)",
  orange: "var(--ugo-orange)",
  cornflower: "var(--ugo-cornflower)",
  pink: "var(--ugo-pink)",
  darkTeal: "var(--ugo-dark-teal)",
  darkGreen: "var(--ugo-dark-green)",
  blue: "var(--ugo-blue)",
  royalBlue: "var(--ugo-blue)",
  ink: "var(--ugo-beige)"
};
const TONE_INK = { pink: "#331c2e", lightTeal: "#0a2e1c", lime: "#242905", orange: "#30210a", cornflower: "#262b3b", darkTeal: "#1c3b40", darkGreen: "#292b08", royalBlue: "#12213b", blue: "#12213b", beige: "#1c3b40", ink: "#1c3b40" };
function Card({
  children,
  tone,
  flat = false,
  pad = "lg",
  style = {},
  ...rest
}) {
  const pads = {
    none: "0",
    sm: "16px",
    md: "22px",
    lg: "30px"
  };
  const plain = !tone || tone === "beige" || tone === "ink";
  const base = {
    background: tone ? TONE_BG[tone] || tone : "var(--surface-card)",
    color: plain ? "var(--text-body)" : TONE_INK[tone] || "#1c3b40",
    borderRadius: "var(--radius-lg)",
    padding: pads[pad] ?? pad,
    boxShadow: flat ? "none" : "var(--shadow-md)",
    border: plain ? "1px solid var(--border-hairline)" : "none",
    ...style
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    style: base
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Eyebrow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * U-GO University — Eyebrow
 * The small spaced MD IO label that sits above headings and sections
 * ("WHERE WE WORK", "MEET THE SCHOLARS"). Optionally prefixed with a rule.
 */
function Eyebrow({
  children,
  rule = false,
  color,
  style = {},
  ...rest
}) {
  const base = {
    display: "inline-flex",
    alignItems: "center",
    gap: "0.7em",
    fontFamily: "var(--font-display)",
    fontWeight: 900,
    textTransform: "uppercase",
    letterSpacing: 0,
    fontSize: "13px",
    lineHeight: 1,
    color: color || "var(--text-primary)",
    ...style
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: base
  }, rest), rule && /*#__PURE__*/React.createElement("span", {
    style: {
      width: "28px",
      height: "2px",
      background: "currentColor",
      display: "inline-block"
    }
  }), children);
}
Object.assign(__ds_scope, { Eyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Eyebrow.jsx", error: String((e && e.message) || e) }); }

// components/core/Field.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * U-GO University — Field
 * A labelled text input (or textarea). David label, soft surface,
 * dark-teal focus ring. Used across donate / contact / apply forms.
 */
function Field({
  label,
  hint,
  type = "text",
  textarea = false,
  id,
  required = false,
  style = {},
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const fid = id || `f-${Math.random().toString(36).slice(2, 8)}`;
  const control = {
    width: "100%",
    fontFamily: "var(--font-body)",
    fontWeight: 400,
    fontSize: "15px",
    color: "var(--text-primary)",
    background: "var(--surface-card)",
    border: `1.5px solid ${focus ? "var(--ugo-dark-teal)" : "var(--border-strong)"}`,
    borderRadius: "var(--radius-sm)",
    padding: "12px 14px",
    outline: "none",
    boxShadow: focus ? "var(--shadow-focus)" : "none",
    transition: "border-color var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out)",
    resize: textarea ? "vertical" : undefined,
    minHeight: textarea ? "108px" : undefined,
    fontFamily: "var(--font-body)"
  };
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: fid,
    style: {
      display: "block",
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      fontFamily: "var(--font-display)",
      fontWeight: 900,
      textTransform: "uppercase",
      letterSpacing: 0,
      fontSize: "11px",
      color: "var(--text-primary)",
      marginBottom: "7px"
    }
  }, label, required && /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--ugo-dark-teal)"
    }
  }, " *")), textarea ? /*#__PURE__*/React.createElement("textarea", _extends({
    id: fid,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: control
  }, rest)) : /*#__PURE__*/React.createElement("input", _extends({
    id: fid,
    type: type,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: control
  }, rest)), hint && /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      fontFamily: "var(--font-body)",
      fontSize: "12px",
      color: "var(--text-muted)",
      marginTop: "6px"
    }
  }, hint));
}
Object.assign(__ds_scope, { Field });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Field.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * U-GO University — Tag
 * A small pill used for countries, fields of study, categories.
 * `tone` maps to a campaign hue; `dot` shows the legend dot used on
 * the "Where we work" map.
 */
const TONES = {
  pink: "var(--ugo-pink)",
  lightTeal: "var(--ugo-light-teal)",
  darkTeal: "var(--ugo-dark-teal)",
  lime: "var(--ugo-lime)",
  orange: "var(--ugo-orange)",
  cornflower: "var(--ugo-cornflower)",
  darkGreen: "var(--ugo-dark-green)",
  royalBlue: "var(--ugo-blue)",
  blue: "var(--ugo-blue)"
};
const TAG_INK = { pink: "#331c2e", lightTeal: "#0a2e1c", lime: "#242905", orange: "#30210a", cornflower: "#262b3b", darkTeal: "#1c3b40", darkGreen: "#292b08", royalBlue: "#12213b", blue: "#12213b", beige: "#1c3b40", ink: "#1c3b40" };
function Tag({
  children,
  tone = "darkTeal",
  dot = false,
  solid = false,
  style = {},
  ...rest
}) {
  const hue = TONES[tone] || tone;
  const base = {
    display: "inline-flex",
    alignItems: "center",
    gap: "0.5em",
    fontFamily: "var(--font-body)",
    fontWeight: 400,
    fontSize: "13px",
    lineHeight: 1,
    padding: dot ? "0" : "6px 13px",
    borderRadius: "var(--radius-pill)",
    background: dot ? "transparent" : solid ? hue : "transparent",
    color: dot ? "var(--text-body)" : solid ? TAG_INK[tone] || "#1c3b40" : "var(--text-primary)",
    border: dot || solid ? "none" : `1.5px solid ${hue}`,
    whiteSpace: "nowrap",
    ...style
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: base
  }, rest), dot && /*#__PURE__*/React.createElement("span", {
    style: {
      width: "11px",
      height: "11px",
      borderRadius: "50%",
      background: hue,
      flex: "0 0 auto"
    }
  }), children);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }


__ds_ns.ScholarCard = __ds_scope.ScholarCard;

__ds_ns.StatSilhouette = __ds_scope.StatSilhouette;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Eyebrow = __ds_scope.Eyebrow;

__ds_ns.Field = __ds_scope.Field;

__ds_ns.Tag = __ds_scope.Tag;

// components/layout (added 2026-10): responsive layout components, styled by classes in bundle.css
try { (() => {
const h = React.createElement;
const cx = (...a) => a.filter(Boolean).join(" ");
const HUES = {
  pink: "var(--ugo-pink)", lightTeal: "var(--ugo-light-teal)", lime: "var(--ugo-lime)",
  orange: "var(--ugo-orange)", cornflower: "var(--ugo-cornflower)",
  darkTeal: "var(--ugo-dark-teal)", darkGreen: "var(--ugo-dark-green)", royalBlue: "var(--ugo-blue)", blue: "var(--ugo-blue)",
  ink: "var(--ugo-royal-blue)"
};
const hue = (t, fallback) => HUES[t] || t || HUES[fallback];
/* Brand Guidelines: text on a colour block is that colour's own dark partner. */
const PARTNER = { pink: "#f1f1ec", lightTeal: "#f1f1ec", lime: "#f1f1ec", orange: "#f1f1ec", cornflower: "#f1f1ec", darkTeal: "#f1f1ec", darkGreen: "#f1f1ec", royalBlue: "#f1f1ec", blue: "#f1f1ec", beige: "#1c3b40", ink: "#f1f1ec" };
const partner = (t, fallback) => PARTNER[t] || PARTNER[fallback] || "#1c3b40";
const CYCLE = ["lightTeal", "orange", "pink", "cornflower", "lime"];
const DARK = { royalBlue: 1, darkGreen: 1 };
/** Turn "plain *italic* plain" into text with <em>, so a Simula line can carry its italic turn as a plain string. */
const em = (v) => typeof v !== "string" || v.indexOf("*") < 0 ? v
  : v.split(/(\*[^*]+\*)/g).filter(Boolean).map((part, i) => part.length > 2 && part[0] === "*" && part[part.length - 1] === "*" ? h("em", { key: i }, part.slice(1, -1)) : part);

/** Section: a full-width band with a centred container and an optional heading block. */
function Section({ eyebrow, title, lede, tone = "page", align = "start", narrow = false, id, children, className, ...rest }) {
  const head = (eyebrow || title || lede) && h("div", { className: cx("ugo-section__head", align === "center" && "ugo-section__head--center") },
    eyebrow && h("p", { className: "ugo-eyebrow ugo-section__eyebrow" }, eyebrow),
    title && h("h2", { className: "ugo-section__title" }, title),
    lede && h("p", { className: "ugo-section__lede" }, lede));
  return h("section", { id, className: cx("ugo-section", "ugo-section--" + tone, className), ...rest },
    h("div", { className: cx("ugo-container", narrow && "ugo-container--narrow") }, head, children));
}

/** ImageFrame: a picture cropped to a brand shape, with optional caption. */
function ImageFrame({ src, alt = "", ratio = "16 / 9", shape = "rounded", maskSrc, caption, fit = "cover", position = "center", eager = false, className, style = {}, ...rest }) {
  const mask = shape === "silhouette" && maskSrc ? {
    WebkitMaskImage: `url(${maskSrc})`, maskImage: `url(${maskSrc})`,
    WebkitMaskRepeat: "no-repeat", maskRepeat: "no-repeat",
    WebkitMaskSize: "contain", maskSize: "contain",
    WebkitMaskPosition: "center", maskPosition: "center"
  } : {};
  const r = shape === "disc" ? "1 / 1" : shape === "silhouette" ? "1 / 1.12" : ratio;
  return h("figure", { className: cx("ugo-image", "ugo-image--" + shape, className), style, ...rest },
    h("div", { className: "ugo-image__crop", style: { aspectRatio: r, ...mask } },
      src ? h("img", { src, alt, loading: eager ? "eager" : "lazy", decoding: "async", style: { objectFit: fit, objectPosition: position } })
          : h("div", { className: "ugo-image__placeholder", role: "img", "aria-label": alt || "Image placeholder" }, alt || "Image")),
    caption && h("figcaption", { className: "ugo-image__caption" }, caption));
}

/** Hero: headline block beside (or above) one strong image. Stacks on narrow screens. */
function Hero({ eyebrow, title, serifLine, body, imageSrc, imageAlt = "", imageCaption, imageShape = "rounded", imageRatio = "4 / 3", maskSrc, tone = "page", reverse = false, children, className, ...rest }) {
  return h("section", { className: cx("ugo-section", "ugo-section--" + tone, "ugo-hero", reverse && "ugo-hero--reverse", className), ...rest },
    h("div", { className: "ugo-container ugo-hero__grid" },
      h("div", { className: "ugo-hero__text" },
        eyebrow && h("p", { className: "ugo-eyebrow ugo-section__eyebrow" }, eyebrow),
        title && h("h1", { className: "ugo-hero__title" }, title),
        serifLine && h("p", { className: "ugo-hero__serif" }, em(serifLine)),
        body && h("p", { className: "ugo-hero__body" }, body),
        children && h("div", { className: "ugo-actions" }, children)),
      (imageSrc || imageAlt) && h("div", { className: "ugo-hero__media" },
        h(ImageFrame, { src: imageSrc, alt: imageAlt, shape: imageShape, ratio: imageRatio, maskSrc, caption: imageCaption, eager: true }))));
}

/** StatRow: two to four big numbers with labels. No silhouette needed. */
function StatRow({ stats = [], className, ...rest }) {
  return h("div", { className: cx("ugo-stats", className), role: "list", ...rest },
    stats.map((s, i) => h("div", { className: "ugo-stat", role: "listitem", key: i, style: { "--ugo-stat-hue": hue(s.tone, CYCLE[i % CYCLE.length]) } },
      h("p", { className: "ugo-stat__value" }, s.value, s.unit != null && h("span", { className: "ugo-stat__unit" }, s.unit)),
      s.label && h("p", { className: "ugo-stat__label" }, s.label),
      s.source && h("p", { className: "ugo-stat__source" }, s.source))));
}

/** Quote: a Simula pull quote with attribution. */
function Quote({ children, quote, name, role, tone = "lightTeal", className, ...rest }) {
  return h("figure", { className: cx("ugo-quote", className), style: { "--ugo-quote-hue": hue(tone, "lightTeal") }, ...rest },
    h("blockquote", { className: "ugo-quote__text" }, em(quote) || children),
    (name || role) && h("figcaption", { className: "ugo-quote__by" },
      name && h("span", { className: "ugo-quote__name" }, name),
      role && h("span", { className: "ugo-quote__role" }, role)));
}

/** Timeline: numbered steps for a process, schedule or journey. Wraps to one column on phones. */
function Timeline({ steps = [], className, ...rest }) {
  return h("ol", { className: cx("ugo-timeline", className), ...rest },
    steps.map((s, i) => h("li", { className: "ugo-step", key: i },
      h("span", { className: "ugo-step__num", style: { background: hue(s.tone, CYCLE[i % CYCLE.length]), color: partner(s.tone, CYCLE[i % CYCLE.length]) }, "aria-hidden": "true" }, s.marker != null ? s.marker : i + 1),
      s.label && h("span", { className: "ugo-step__label" }, s.label),
      s.title && h("h3", { className: "ugo-step__title" }, s.title),
      s.text && h("p", { className: "ugo-step__text" }, s.text))));
}

/** CTABand: the closing call to action on Royal Blue. */
function CTABand({ eyebrow, title, serifLine, body, logoSrc, logoAlt = "U-GO University", children, className, ...rest }) {
  return h("section", { className: cx("ugo-section", "ugo-section--ink", "ugo-cta", className), ...rest },
    h("div", { className: "ugo-container ugo-cta__inner" },
      eyebrow && h("p", { className: "ugo-eyebrow ugo-section__eyebrow" }, eyebrow),
      title && h("h2", { className: "ugo-section__title" }, title),
      serifLine && h("p", { className: "ugo-cta__serif" }, em(serifLine)),
      body && h("p", { className: "ugo-cta__body" }, body),
      children && h("div", { className: "ugo-actions" }, children),
      logoSrc && h("img", { src: logoSrc, alt: logoAlt, className: "ugo-cta__logo" })));
}

/** BarChart: horizontal bars with every value written out, so it reads without colour. */
function BarChart({ data = [], unit = "", max, title, source, className, ...rest }) {
  const top = max || Math.max(1, ...data.map(d => Number(d.value) || 0));
  return h("figure", { className: cx("ugo-chart", className), ...rest },
    title && h("figcaption", { className: "ugo-chart__title" }, title),
    h("div", { className: "ugo-chart__rows", role: "list" },
      data.map((d, i) => h("div", { className: "ugo-chart__row", role: "listitem", key: i },
        h("span", { className: "ugo-chart__label" }, d.label),
        h("span", { className: "ugo-chart__track" },
          h("span", { className: "ugo-chart__bar", style: { width: Math.max(2, Math.min(100, (Number(d.value) || 0) / top * 100)) + "%", background: hue(d.tone, d.highlight ? "orange" : "ink") } })),
        h("span", { className: "ugo-chart__value" }, d.display != null ? d.display : d.value + unit)))),
    source && h("p", { className: "ugo-chart__source" }, "Source: ", source));
}

/** SiteHeader: logo, a few links and one primary action. Wraps on a phone. */
function SiteHeader({ logoSrc, logoAlt = "U-GO University", homeHref = "#top", links = [], sticky = true, children, className, ...rest }) {
  return h("header", { className: cx("ugo-header", sticky && "ugo-header--sticky", className), ...rest },
    h("div", { className: "ugo-container ugo-header__inner" },
      h("a", { href: homeHref, className: "ugo-header__logo", "aria-label": logoAlt + " home" },
        logoSrc ? h("img", { src: logoSrc, alt: logoAlt }) : h("span", { className: "ugo-header__wordmark" }, "U-GO")),
      h("nav", { className: "ugo-header__nav", "aria-label": "Main" },
        links.map((l, i) => h("a", { key: i, href: l.href || "#", className: "ugo-header__link" }, l.label)),
        children)));
}

/** SiteFooter: light logo, links and a contact line on Royal Blue. */
function SiteFooter({ logoSrc, logoAlt = "U-GO University", links = [], note = "ugouniversity.org", children, className, ...rest }) {
  return h("footer", { className: cx("ugo-footer", className), ...rest },
    h("div", { className: "ugo-container ugo-footer__inner" },
      logoSrc ? h("img", { src: logoSrc, alt: logoAlt, className: "ugo-footer__logo" }) : h("span", { className: "ugo-header__wordmark" }, "U-GO"),
      links.length > 0 && h("nav", { className: "ugo-footer__nav", "aria-label": "Footer" },
        links.map((l, i) => h("a", { key: i, href: l.href || "#", className: "ugo-footer__link" }, l.label))),
      children,
      note && h("p", { className: "ugo-footer__note" }, note)));
}

/** Prose: long-form text with document typography (reports, proposals, letters, articles). */
function Prose({ children, columns = 1, className, ...rest }) {
  return h("div", { className: cx("ugo-prose", columns === 2 && "ugo-prose--two", className), ...rest }, children);
}

/** Callout: a tinted box for the one thing a reader must not miss. */
function Callout({ title, tone = "lightTeal", children, className, ...rest }) {
  const ink = tone === "ink";
  return h("aside", { className: cx("ugo-callout", ink && "ugo-callout--ink", className), style: ink ? undefined : { "--ugo-callout-hue": hue(tone, "lightTeal"), "--ugo-callout-ink": partner(tone, "lightTeal") }, ...rest },
    title && h("p", { className: "ugo-callout__title" }, title),
    h("div", { className: "ugo-callout__body" }, children));
}

/** DataTable: a real table with a caption and source; scrolls sideways inside its own box on a phone. */
function DataTable({ columns = [], rows = [], caption, source, numeric = [], className, ...rest }) {
  const isNum = (i) => numeric.indexOf(i) >= 0;
  return h("figure", { className: cx("ugo-table", className), ...rest },
    caption && h("figcaption", { className: "ugo-table__caption" }, caption),
    h("div", { className: "ugo-table__scroll", tabIndex: 0, role: "region", "aria-label": caption || "Table" },
      h("table", null,
        h("thead", null, h("tr", null, columns.map((c, i) => h("th", { key: i, scope: "col", className: isNum(i) ? "ugo-num" : undefined }, c)))),
        h("tbody", null, rows.map((r, ri) => h("tr", { key: ri }, r.map((c, i) => i === 0
          ? h("th", { key: i, scope: "row" }, c)
          : h("td", { key: i, className: isNum(i) ? "ugo-num" : undefined }, c))))))),
    source && h("p", { className: "ugo-table__source" }, "Source: ", source));
}

/** DocCover: the first page of a report, proposal or handout. */
function DocCover({ eyebrow, title, subtitle, meta, logoSrc, logoAlt = "U-GO University", imageSrc, imageAlt = "", tone = "page", className, ...rest }) {
  return h("header", { className: cx("ugo-doccover", "ugo-doccover--" + tone, className), ...rest },
    logoSrc && h("img", { src: logoSrc, alt: logoAlt, className: "ugo-doccover__logo" }),
    h("div", { className: "ugo-doccover__text" },
      eyebrow && h("p", { className: "ugo-eyebrow ugo-section__eyebrow" }, eyebrow),
      title && h("h1", { className: "ugo-doccover__title" }, title),
      subtitle && h("p", { className: "ugo-doccover__subtitle" }, em(subtitle)),
      meta && h("p", { className: "ugo-doccover__meta" }, meta)),
    (imageSrc || imageAlt) && h(ImageFrame, { src: imageSrc, alt: imageAlt, ratio: "16 / 9", eager: true, className: "ugo-doccover__image" }));
}

/** PaperPage: one printed sheet (Letter or A4) with 0.75in margins and a footer carrying the document title and page number. */
function PaperPage({ size = "letter", tone = "page", footerTitle, pageNumber, bleed = false, children, className, ...rest }) {
  return h("div", { className: cx("ugo-paper", "ugo-paper--" + size, "ugo-paper--" + tone, bleed && "ugo-paper--bleed", className), ...rest },
    h("div", { className: "ugo-paper__body" }, children),
    (footerTitle || pageNumber != null) && h("div", { className: "ugo-paper__footer" },
      h("span", null, footerTitle || ""),
      pageNumber != null && h("span", null, pageNumber)));
}

Object.assign(__ds_scope, { Section, ImageFrame, Hero, StatRow, Quote, Timeline, CTABand, BarChart, SiteHeader, SiteFooter, Prose, Callout, DataTable, DocCover, PaperPage });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout", error: String((e && e.message) || e) }); }

__ds_ns.Section = __ds_scope.Section;

__ds_ns.ImageFrame = __ds_scope.ImageFrame;

__ds_ns.Hero = __ds_scope.Hero;

__ds_ns.StatRow = __ds_scope.StatRow;

__ds_ns.Quote = __ds_scope.Quote;

__ds_ns.Timeline = __ds_scope.Timeline;

__ds_ns.CTABand = __ds_scope.CTABand;

__ds_ns.BarChart = __ds_scope.BarChart;

__ds_ns.SiteHeader = __ds_scope.SiteHeader;

__ds_ns.SiteFooter = __ds_scope.SiteFooter;

__ds_ns.Prose = __ds_scope.Prose;

__ds_ns.Callout = __ds_scope.Callout;

__ds_ns.DataTable = __ds_scope.DataTable;

__ds_ns.DocCover = __ds_scope.DocCover;

__ds_ns.PaperPage = __ds_scope.PaperPage;

})();
