/* Scene 22, sentences 3 to 5: the rerun's result stands at awaiting verification on the state ladder, and verification
 * does not imply publication, nor publication use; the delivery page and its four lists, each named as it is said; and
 * passing checks cannot grant acceptance, admission or release. Each sentence is one shot; sub-shots cut on a word of
 * the sentence, and names stay in a window of three rows with one role colour. */

import {
  WEIGHT,
  arrive,
  arriveAt,
  backtestCard,
  documentMark,
  extensionTag,
  later,
  tile,
} from "../../case/objects.js";
import { ctx } from "../../canvas.js";
import { link } from "../../drawing/links.js";
import { check, cross } from "../../drawing/symbols.js";
import { illustrative } from "../../framing/chapters.js";
import { labelSize, line, stroke, text } from "filmkit/drawing/strokes.js";
import { beats } from "../../naming/lists.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { shot } from "../../timing/shots.js";
import { ats } from "./parts.js";

const RAIL_Y = 610,
  CARD_X = L(820, 770),
  CARD_Y = L(380, 420),
  X = (i) => 960 + (i - 4) * L(164, 196),
  STATES = L(
    [
      ["未界定"],
      ["已计划"],
      ["执行中"],
      ["受阻"],
      ["等待核验"],
      ["已核验"],
      ["已验收"],
      ["已发布"],
      ["已生效或在使用"],
    ],
    [
      ["Unframed"],
      ["Planned"],
      ["Executing"],
      ["Blocked"],
      ["Awaiting verification"],
      ["Verified"],
      ["Accepted"],
      ["Published"],
      ["Effective", "or in use"],
    ],
  ),
  ring = (x, alpha) =>
    stroke(() => ctx.ellipse(x, RAIL_Y, 14, 14, 0, 0, Math.PI * 2), {
      color: P.ink,
      width: WEIGHT,
      alpha,
    }),
  COL_X = L([790, 1130], [735, 1185]),
  ROW_TOP = [380, 616],
  PAGE = { w: 90, h: 128 },
  TRUNK = { x: 960, bar: 356, low: ROW_TOP[1] + PAGE.h / 2 },
  at4 = (i) => [COL_X[i % 2], ROW_TOP[Math.floor(i / 2)]],
  ROWS = [9, 8, 3, 3],
  PAGE_NAMES = L(
    [
      ["九种状态"],
      ["八种观察", "各自的限度"],
      ["交付前必须", "讲明的三件事"],
      ["完成报告和交接", "要写的内容"],
    ],
    [
      ["What each of nine", "states permits"],
      ["What each of eight observations", "does not establish"],
      ["The three things to identify", "before handover"],
      ["What a completion report", "and a handoff must contain"],
    ],
  );

export function secondShots(s, t, edge) {
  // S2 — the state ladder: the rerun's result, the states about awaiting verification, then the refused ways from
  // verified to published and from published to use, each window of states named in at most three rows. In English
  // each rung stands from its words to the sentence's cut, so the passed states stay visible.
  {
    const [rerun, awaiting, verified, published, used] = ats(s, [
        "rerun",
        "awaiting",
        "verified",
        "published",
        "used",
      ]),
      statesAt = [
        rerun,
        rerun,
        awaiting,
        awaiting,
        awaiting,
        verified,
        verified,
        published,
        used,
      ],
      draw = (g, keys, word) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, rerun);
        illustrative(lead);
        // Two halves meeting at the centre: one full-width rule would match the ground rule above in length and
        // stand as a repeated member that no state name reaches.
        line(X(0) - 40, RAIL_Y, 960, RAIL_Y, { color: P.line, width: WEIGHT, alpha: lead });
        line(960, RAIL_Y, X(8) + 40, RAIL_Y, { color: P.line, width: WEIGHT, alpha: lead });
        if (has("card")) {
          const m = g * arrive(t, rerun);
          backtestCard(CARD_X, CARD_Y, 240, 130, { alpha: m, name: 0, rise: 60 });
          extensionTag(CARD_X + 240, CARD_Y - 24, m);
          nameText(L("重新运行的结果", "The rerun’s result"), CARD_X + 120, CARD_Y - 92, { alpha: m });
        }
        STATES.forEach((name, i) => {
          if (!has("s" + i)) return;
          const a = g * arrive(t, Array.isArray(word) ? word[i] : word);
          ring(X(i), a);
          nameText(name, X(i), RAIL_Y + 36, { alpha: a, size: NOTE, valign: "top" });
        });
        if (has("s5") && has("s7")) {
          link(X(5), RAIL_Y - 18, X(7) - 18, RAIL_Y - 18, {
            route: "vhv",
            mid: RAIL_Y - 70,
            width: WEIGHT,
            alpha: g * arrive(t, published),
            draw: { t, at: published },
          });
          cross((X(5) + X(6)) / 2, RAIL_Y - 70, 26, {
            alpha: g * later(t, published, 0.45),
            width: WEIGHT,
          });
        }
        if (has("s7") && has("s8")) {
          link(X(7) + 18, RAIL_Y - 18, X(8), RAIL_Y - 18, {
            route: "vhv",
            mid: RAIL_Y - 46,
            width: WEIGHT,
            alpha: g * arrive(t, used),
            draw: { t, at: used },
          });
          cross((X(7) + 18 + X(8)) / 2, RAIL_Y - 46, 26, {
            alpha: g * later(t, used, 0.1),
            width: WEIGHT,
          });
        }
      },
      shots = [
        [edge(2), awaiting, ["card", "s0", "s1"], rerun],
        [awaiting, verified, ["s2", "s3", "s4"], awaiting],
        [verified, published, ["s4", "s5", "s6"], verified],
        [published, used, ["s5", "s6", "s7"], published],
        [used, edge(3), en ? ["s7", "s8"] : ["s6", "s7", "s8"], used],
      ];
    if (en) {
      const g = shot(t, edge(2), edge(3));
      if (g > 0)
        draw(
          g,
          ["card", ...STATES.map((_, i) => `s${i}`)],
          statesAt,
        );
    } else
      shots.forEach(([from, to, keys, word]) => {
        const g = shot(t, from, to);
        if (g > 0) draw(g, keys, word);
      });
  }

  // S3 — the delivery page and its four lists.
  {
    const [page, ...lists] = ats(s, ["page", "nine", "eight", "three", "report"]),
      [guidelines] = ats(s, ["in-guidelines"]),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          p = g * arrive(t, page);
        if (has("page"))
          tile(L("执行与交付", "Execution and Delivery"), 960, 300, 384, p, {
            edge: P.authority,
            h: 72,
          });
        link(TRUNK.x, 338, TRUNK.x, TRUNK.bar, { width: WEIGHT, alpha: p, draw: { t, at: page }, end: false });
        line(COL_X[0], TRUNK.bar, COL_X[1], TRUNK.bar, { color: P.line, width: WEIGHT, alpha: p });
        line(TRUNK.x, TRUNK.bar, TRUNK.x, TRUNK.low, { color: P.line, width: WEIGHT, alpha: p });
        PAGE_NAMES.forEach((name, i) => {
          if (!has("p" + i)) return;
          const a = g * arrive(t, lists[i]),
            [cx, y] = at4(i),
            x = cx - PAGE.w / 2;
          if (i < 2) line(cx, TRUNK.bar, cx, y - 4, { color: P.line, width: WEIGHT, alpha: Math.min(a, p) });
          else
            line(TRUNK.x, TRUNK.low, i % 2 ? x - 4 : x + PAGE.w + 4, TRUNK.low, {
              color: P.line,
              width: WEIGHT,
              alpha: Math.min(a, p),
            });
          documentMark(x, y, PAGE.w, PAGE.h, { alpha: a, rows: 0 });
          for (let k = 0; k < ROWS[i]; k++) {
            const ry = y + 26 + (k * 82) / ROWS[i];
            line(x + 16, ry, x + (k % 2 ? 54 : 72), ry, { color: P.ink, width: WEIGHT, alpha: a });
          }
          const lines = name,
            whole = lines.join(L("", " ")),
            step = labelSize(NOTE) * 1.3,
            cur = t >= lists[i] && (i < 3 ? t < lists[i + 1] : true);
          lines.forEach((v, k) =>
            text(v, cx, y + PAGE.h + 36 + k * step, NOTE, {
              align: "center",
              alpha: a,
              whole,
              ...(en ? { color: cur ? P.ink : P.muted, set: "lists" } : {}),
            }),
          );
          if (i >= 2)
            beats(t, at4(i)[0], at4(i)[1] + PAGE.h / 2, 70, [Math.max(guidelines, arriveAt(lists[i]) + 0.4)], {
              alpha: a,
            });
        });
      },
      shots = en
        ? [[edge(3), edge(4), ["page", "p0", "p1", "p2", "p3"]]]
        : [
            [edge(3), lists[0], ["page"]],
            [lists[0], lists[1], ["page", "p0"]],
            [lists[1], lists[2], ["p0", "p1"]],
            [lists[2], lists[3], ["p2"]],
            [lists[3], guidelines, ["p3"]],
            [guidelines, edge(4), ["p3"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S4 — passing checks, and the way to acceptance, admission or release refused in ink.
  {
    const [grants, decisions] = ats(s, ["grants", "decisions"]),
      g = shot(t, edge(4), null);
    if (g > 0) {
      const lead = g * arrive(t, grants),
        d = g * arrive(t, decisions);
      check(960, 410, 44, { alpha: lead, draw: { t, at: grants }, width: WEIGHT, color: P.ink });
      nameText(L("通过检查", "Passing checks"), 960, 336, { alpha: lead });
      link(960, 436, 960, 650, { width: WEIGHT, alpha: lead, draw: { t, at: grants } });
      cross(960, 549, 26, { alpha: g * later(t, decisions, 0.45), width: WEIGHT, color: P.ink });
      tile(L("验收、准入或发布的决定", "Acceptance, admission or release"), 960, 690, 520, d, {
        edge: P.authority,
      });
    }
  }
}
