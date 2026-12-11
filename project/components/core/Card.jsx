import React from "react";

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
  ink: "var(--ugo-beige)",
};
const TONE_INK = { pink: "#331c2e", lightTeal: "#0a2e1c", lime: "#242905", orange: "#30210a", cornflower: "#262b3b", darkTeal: "#1c3b40", darkGreen: "#292b08", royalBlue: "#12213b", blue: "#12213b", beige: "#1c3b40", ink: "#1c3b40" };

export function Card({ children, tone, flat = false, pad = "lg", style = {}, ...rest }) {
  const pads = { none: "0", sm: "16px", md: "22px", lg: "30px" };
  const plain = !tone || tone === "beige" || tone === "ink";

  const base = {
    background: tone ? TONE_BG[tone] || tone : "var(--surface-card)",
    color: plain ? "var(--text-body)" : TONE_INK[tone] || "#1c3b40",
    borderRadius: "var(--radius-lg)",
    padding: pads[pad] ?? pad,
    boxShadow: flat ? "none" : "var(--shadow-md)",
    border: plain ? "1px solid var(--border-hairline)" : "none",
    ...style,
  };

  return (
    <div style={base} {...rest}>
      {children}
    </div>
  );
}
