/* The film's colours and its label size, with the scale its scene labels are drawn at. */

export const P = {
  ground: "#0F1519",
  row: "#1E2932",
  line: "#63758B",
  ink: "#ECE8DF",
  muted: "#9BA8B1",
  evidence: "#79B1D1",
  authority: "#C2A668",
  unknown: "#C9785C",
};
/* The standard's clause 4 measures one thing in tones: of the pixels at 85% or more of the focus's own write, 97% must
 * fall inside the focus, and nothing outside it may reach 74% (picture-standard.md, §四, 量法). Ink is the focus at
 * 100% (L 232) and stays the only tone that bright; the role colours sit at 72% of it — evidence L 167, authority 167
 * — and the film's annotation grey (muted, L 166) is 71%, so names and role marks recede behind the focus instead of
 * competing with it. `line` (L 115) and `row` (L 39) are unchanged by that decision. `line` reads 49.4% of the focus's
 * ink (the round-5 judge, 2026-12-15): the owner kept it and set §4's structure tier at no more than 50% of the focus,
 * where it read 30% (D-193, 2026-12-15). */
/* One label size for both editions: the film's labels read at one size, 29 px after the label scale below. */
export const LABEL = 26;
/* Scene labels are drawn this much larger than their layout size so they stay legible on small screens; captions,
 * chapter cards and title cards keep their own sizes. */
export const TYPE = 1.12;
