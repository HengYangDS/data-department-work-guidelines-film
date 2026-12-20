/* The chapters this prototype has not composed yet: each stands as its segment's title, so the whole film loads and the
 * engine's checks can read chapter 1 on the whole timeline. They read no anchor and are not a design. A
 * segment a scene module already registers keeps that scene: this fills gaps only, judged on the registry. */

import { line } from "filmkit/drawing/strokes.js";
import { nameText } from "../../naming/names.js";
import { P } from "../../palette.js";
import { film } from "filmkit/timeline.js";
import { scenes } from "filmkit/scenes/registry.js";

for (const s of film.segments)
  if (!scenes[s.id])
    scenes[s.id] = function (segment) {
      nameText(segment.title, 960, 490, { color: P.muted, width: 1200 });
      line(840, 560, 1080, 560, { color: P.line, width: 4 });
    };
