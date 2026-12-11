// Site copy and data, taken verbatim from the design handoff.
// Stats are approved figures from the brand guide (FACTS.md); don't add new ones without a source.
import { photos, profiles } from "./assets.js";

// Number colour is the silhouette's own dark partner (p01 Light Teal -> #0A2E1C).
export const stats = [
  { value: "98", unit: "%", caption: "of U-GO scholars advance to the next grade", profile: profiles.p01, ink: "#0a2e1c" },
  { value: "6,715", unit: "", caption: "scholars today, on the way to 10,001", profile: profiles.p01, ink: "#0a2e1c" },
];

export const countries = [
  ["Pakistan", "pink"], ["India", "lightTeal"], ["Bangladesh", "darkTeal"],
  ["Cambodia", "lime"], ["Vietnam", "pink"], ["Philippines", "orange"],
  ["Indonesia", "cornflower"], ["Nepal", "darkGreen"], ["Tanzania", "cornflower"],
];

// Portraits are abstract placeholders from the design system; swap in real photos.
const PHOTOS = [photos.teal, photos.orange, photos.blue];
const MASKS = [profiles.p01, profiles.p03, profiles.p05, profiles.p04, profiles.p02];
const TONES = ["lightTeal", "orange", "cornflower", "lime", "pink"];

export const scholars = [
  ["Evania Larasati", "Indonesia", "Agrotechnology"],
  ["Shimpi Yadav", "India", "Pharmacy"],
  ["Jahnavi A", "India", "Aeronautical Engineering"],
  ["Sokha Chan", "Cambodia", "Computer Science"],
  ["Aisha Rahman", "Bangladesh", "Public Health"],
  ["Nilima Gurung", "Nepal", "Civil Engineering"],
  ["Linh Tran", "Vietnam", "Environmental Science"],
  ["Maria Santos", "Philippines", "Nursing"],
].map(([name, country, field], i) => ({
  name, country, field,
  photo: PHOTOS[i % PHOTOS.length],
  mask: MASKS[i % MASKS.length],
  tone: TONES[i % TONES.length],
}));
