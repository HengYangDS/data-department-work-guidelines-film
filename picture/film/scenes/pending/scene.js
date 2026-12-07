/* The chapters this prototype has not composed yet: each stands as its segment's title, so the whole film loads and the
 * engine's checks can read chapter 1 on the whole timeline. They read no anchor and are not a design. */

import { line } from "../../drawing/strokes.js";
import { nameText } from "../../naming/names.js";
import { P } from "../../palette.js";
import { film } from "../../timeline.js";
import { scenes } from "../registry.js";

for (const s of film.segments)
  if (!["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29"].includes(s.id))
    scenes[s.id] = function (segment) {
      nameText(segment.title, 960, 490, { color: P.muted, width: 1200 });
      line(840, 560, 1080, 560, { color: P.line, width: 4 });
    };
