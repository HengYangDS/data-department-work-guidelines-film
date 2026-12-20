/* The canvas the film draws on: the engine library's drawing state and setDrawing, and the film's resolution, the
 * scale from the 1920-px layout to the frame being drawn. */

import { SCREEN } from "./layout.js";

export { ctx, layout, measuring, sceneFade, setDrawing, wordFade } from "filmkit/canvas.js";

export const resolution = Number(document.getElementById("film").dataset.width) / SCREEN.w;
