import React from "react";

/**
 * U-GO University — StatSilhouette
 * The brand's signature impact statistic: an oversized MD IO number set
 * inside a watercolour profile silhouette, with a caption beneath the number.
 *
 * Pass `profileSrc` = the path to one of the watercolour profile PNGs
 * (assets/profiles/p01–p05.png). The number colour defaults to that
 * profile's dark partner (Brand Guidelines colour pairings).
 */
export const PROFILE_INK = { p01: "#0a2e1c", p02: "#30210a", p03: "#12213b", p04: "#1c3b40", p05: "#331c2e" };
const inkFor = (src) => { const m = /(p0[1-5])\.png/.exec(src || ""); return m ? PROFILE_INK[m[1]] : "#1c3b40"; };
export function StatSilhouette({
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
  return (
    <figure
      style={{
        position: "relative",
        width: typeof width === "number" || /^\d+$/.test(String(width)) ? `${width}px` : width,
        margin: 0,
        ...style,
      }}
      {...rest}
    >
      <img
        src={profileSrc}
        alt=""
        style={{ width: "100%", height: "auto", display: "block" }}
      />
      <figcaption
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          paddingTop: "12%",
          textAlign: "center",
          pointerEvents: "none",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 900,
            lineHeight: 0.9,
            letterSpacing: 0,
            color: numberColor || inkFor(profileSrc),
            fontSize: Math.round((typeof width === "number" ? width : parseFloat(width) || 300) * 0.24) + "px",
            display: "inline-flex",
            alignItems: "flex-start",
          }}
        >
          {unit === "$" && <span style={{ fontSize: "0.5em", marginTop: "0.12em" }}>$</span>}
          {value}
          {unit && unit !== "$" && <span style={{ fontSize: "0.5em", marginTop: "0.12em" }}>{unit}</span>}
        </span>
        {caption && (
          <span
            style={{
              fontFamily: "var(--font-serif)",
              fontWeight: 400,
              fontSize: Math.max(13, Math.round((typeof width === "number" ? width : parseFloat(width) || 300) * 0.05)) + "px",
              lineHeight: 1.3,
              color: captionColor || numberColor || inkFor(profileSrc),
              maxWidth: "62%",
              marginTop: "8px",
            }}
          >
            {caption}
          </span>
        )}
      </figcaption>
    </figure>
  );
}
