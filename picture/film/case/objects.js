/* The case world's recurring objects, designed once and drawn by every chapter that meets them. Each group stands in its
 * own module by what it is: the stroke weight (weight.js), the arrival of a stage and its things (arrival.js), the price
 * chart (figure.js), the marks (signs.js), the forms and the map of the pages (forms.js) and the words a cross or a
 * build sets (text.js). This module is their one import surface, so a scene asks the case for an object, not for a file.
 *
 * One meaning for each colour (design.md §1): ink, the work's own objects; blue (evidence), what is observed or
 * recorded; gold (authority), who decides or accepts and the force "must"/"should"; rust (unknown), what is not
 * established for the use: the hindsight values, the unverified, the failures; line, structure. One meaning for each
 * mark: a diamond is an Agent, a tick a check, a person a person, a gear an action, a balance a judgment, a seal an
 * authorization, a ring with a dot an observed fact, a ruled page a record. */

export * from "./weight.js";
export * from "./arrival.js";
export * from "./figure.js";
export * from "./signs.js";
export * from "./forms.js";
export * from "./text.js";
