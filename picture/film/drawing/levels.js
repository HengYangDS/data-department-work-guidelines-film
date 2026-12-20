/* Ink levels: how far a list's names and the marks in accent colours step back at rest and stay legible. */

import { P } from "../palette.js";
import { clamp, mix } from "filmkit/timing/easing.js";
import { legibleAt } from "./colour.js";

/* A name or a mark at rest is legible at this contrast against the ground; a level derived from it is rounded up to the
 * hundredth, so it never reads under 4.5:1. */
const LEGIBLE = 4.6;

/* A spoken list builds: each item arrives on its own words and stays, so the whole set forms on the screen. While the
 * list is spoken, the item being named stands at full ink and the items already named share one second level; once
 * the last item has been said the whole set returns to full ink, and it leaves as a whole when the argument moves on
 * at `until`. None of these changes falls in a pause. The second level keeps every name legible: it is the level at
 * which the muted colour, the faintest colour a list's names take, reads LEGIBLE against the ground, so the step
 * back never leaves a named item below 4.5:1; ink and the role colours need less. */
export const SECOND = legibleAt(P.muted, LEGIBLE);
/* A muted qualifier or work column steps back less far: its level maps the list's level onto MUTED_SECOND at the second
 * level, scaling linearly below it, so the muted colour at the second level reads at 5.6:1 against the ground rather
 * than at the 4.6:1 floor, and the item being said still stands out by its own mark. */
const MUTED_SECOND = 0.83;
export const mutedLevel = (a) =>
  a < SECOND ? (a * MUTED_SECOND) / SECOND : mix(MUTED_SECOND, 1, (a - SECOND) / (1 - SECOND));
/* A mark drawn in an accent colour keeps a legible level at rest too: the level at which authority, evidence and
 * unknown read LEGIBLE against the ground, derived from the palette so it follows the colours (set by hand, authority
 * and evidence read 3.73:1 and 4.37:1 at rest once the role colours dimmed: code review r2, 2026-12-15). A mark that
 * steps back, the halo on the item being said and an icon's second stroke stand at least at their colour's level, so
 * no accent at rest falls below 4.5:1; the item being said stands out by its own mark, its size or its halo, never by
 * dimming the others below that level. A colour without an accent role keeps the level it is given. */
const MARK_LEVEL = Object.fromEntries(
  [P.authority, P.evidence, P.unknown].map((color) => [color, legibleAt(color, LEGIBLE)]),
);
export const restMark = (color, level = 0) => Math.max(level, MARK_LEVEL[color] ?? 0);
/* A list's level for a mark in an accent colour: the list's second level maps onto the colour's own level. */
export const markLevel = (color, level) =>
  mix(restMark(color), 1, clamp((level - SECOND) / (1 - SECOND)));
/* An icon's second stroke (a seal's inner ring, a clock's short hand, a token's outer ring) stands at its colour's
 * level, or with the icon while the icon is fainter, so it reads wherever the icon does; another colour keeps its own
 * share of the icon's ink. */
export const secondStroke = (color, alpha, share) =>
  color in MARK_LEVEL ? Math.min(alpha, MARK_LEVEL[color]) : alpha * share;
