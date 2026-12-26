/* Scene 25, sentences 5 to 7: the second step is the person responsible for the affected work, usually the task
 * lead, who owns the response and the follow-through; that person preserves the inputs and versions needed to
 * establish the impact and verify a correction, and escalates to the decision owner when more permission is needed;
 * urgency makes no uncertain result reliable and grants no authority. Each sentence is one shot; sub-shots cut on a
 * word of the sentence, and names hold to three rows with one role colour. */

import {
  WEIGHT,
  arrive,
  arriveAt,
  force,
  gearMark,
  later,
  personMark,
  sealMark,
  tile,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { cross } from "../../drawing/symbols.js";
import { box, line } from "filmkit/drawing/strokes.js";
import { beats } from "../../naming/lists.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { clamp } from "filmkit/timing/easing.js";
import { voiceTime } from "filmkit/timing/pauses.js";
import { shot } from "../../timing/shots.js";
import { ats, inkRecord, soon, stepMark, wordsBefore } from "./parts.js";

const SECOND = { step: [720, L(340, 320)], x: 990, y: L(545, 520), gear: L(1170, 1110) },
  KEEP = { person: [1160, 530], record: [L(710, 640), 460], owner: 310, side: 1186 };

export function secondShots(s, t, edge) {
  // S4 — the second step: the person responsible for the affected work, usually the task lead, owns the response.
  {
    const [second, affected, response] = ats(s, ["second", "affected-work", "response"]),
      leadAt = wordsBefore(s, "lead", L(4, 1)),
      [sx, sy] = SECOND.step,
      px = SECOND.x,
      py = SECOND.y,
      gx = SECOND.gear,
      rAt = L(soon(s, response, affected), response),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, second);
        if (has("step")) {
          stepMark(sx, sy, 2, lead);
          nameText(L("第二步", "Second"), sx + 40, sy, { align: "left", alpha: lead });
        }
        if (has("person")) {
          const p = g * arrive(t, affected);
          personMark(px, py, { alpha: p });
          nameText(
            L("受影响工作的负责人", "The person responsible for the affected work"),
            px,
            L(py + 70, py + 86),
            { alpha: p },
          );
        }
        if (has("task"))
          nameText(L("任务负责人", "The task lead"), px, L(py + 114, py + 142), {
            alpha: g * arrive(t, leadAt),
            size: NOTE,
            color: P.muted,
          });
        if (has("gear")) {
          const r = g * arrive(t, response);
          link(px + 40, py - 10, gx - 44, py - 10, { width: WEIGHT, alpha: r, draw: { t, at: rAt }, end: false });
          gearMark(gx, py - 10, 26, {
            alpha: r,
            turn: clamp((voiceTime(t) - voiceTime(arriveAt(rAt))) / 3) * (Math.PI / 2),
          });
          nameText(L("应对和后续", "The response and the follow-through"), gx, L(py - 74, py - 74), {
            alpha: r,
            size: NOTE,
          });
        }
      },
      shots = en
        ? [
            [edge(4), affected, ["step"]],
            [affected, leadAt, ["step", "person"]],
            [leadAt, response, ["person", "task"]],
            [response, edge(5), ["person", "gear", "task"]],
          ]
        : [
            [edge(4), affected, ["step"]],
            [affected, response, ["step", "person"]],
            [response, leadAt, ["step", "person", "gear"]],
            [leadAt, edge(5), ["person", "gear", "task"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S5 — the person preserves inputs and versions, and escalates to the decision owner when more permission is needed.
  {
    const [person, preserve, inputs, versions, impact, verifyCorrection, more, escalateUp, owner] = ats(s, [
        "person",
        "preserve",
        "inputs",
        "versions",
        "impact",
        "verify-correction",
        "more",
        "escalate-up",
        "owner",
      ]),
      [px, py] = KEEP.person,
      [rx, ry] = KEEP.record,
      oy = KEEP.owner,
      side = KEEP.side,
      wy = (py - 40 + oy + 32) / 2,
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          p = g * arrive(t, person);
        if (has("person")) {
          personMark(px, py, { alpha: p });
          beats(t, px, py - 6, 42, [person], { alpha: p });
        }
        if (has("pname"))
          nameText(
            L("受影响工作的负责人", "The person responsible for the affected work"),
            px,
            L(py + 70, py + 86),
            { alpha: p },
          );
        if (has("keep")) {
          force("must", rx - 24, ry - 40, 32, p);
          nameText(L("必须保留", "Must preserve"), rx, ry - 40, { align: "left", alpha: p, size: NOTE });
        }
        if (has("in") || has("ver") || has("imp") || has("vcor")) {
          inkRecord(rx, ry, 110, 140, { alpha: p, rows: 0 });
          [inputs, versions].forEach((when, i) =>
            line(rx + 18, ry + 48 + i * 46, rx + 92, ry + 48 + i * 46, {
              color: P.ink,
              width: WEIGHT,
              alpha: g * arrive(t, when),
            }),
          );
        }
        if (has("in"))
          nameText(L("输入", "The inputs"), rx + 130, ry + 48, { align: "left", alpha: g * arrive(t, inputs) });
        if (has("ver"))
          nameText(L("版本", "Versions"), rx + 130, ry + 94, { align: "left", alpha: g * arrive(t, versions) });
        if (has("imp"))
          nameText(L("确定影响、", "To establish the impact"), rx, ry + 180, {
            align: "left",
            alpha: g * arrive(t, impact),
            size: NOTE,
            color: P.muted,
          });
        if (has("vcor"))
          nameText(L("核验修正所需", "and verify a correction"), rx, ry + 214, {
            align: "left",
            alpha: g * arrive(t, verifyCorrection),
            size: NOTE,
            color: P.muted,
          });
        if (has("esc")) {
          const e = g * arrive(t, escalateUp),
            o = g * arrive(t, owner);
          link(px, py - 40, px, oy + 32, { color: P.authority, width: WEIGHT, alpha: e, draw: { t, at: escalateUp }, end: false });
          force("must", side, wy, 32, e);
          nameText(L("必须上报", "Must escalate"), side + 24, wy, { align: "left", alpha: e, size: NOTE });
          personMark(px, oy, { color: P.authority, alpha: o });
        }
        if (has("own"))
          nameText(L("决策负责人", "The decision owner"), px - 40, oy, {
            align: "right",
            alpha: g * arrive(t, owner),
          });
        if (has("more")) {
          const m = g * arrive(t, more);
          if (en)
            nameText("Needs more permission", side + 24, wy + 22, {
              align: "left",
              valign: "top",
              alpha: m,
              size: NOTE,
              color: P.muted,
            });
          else
            nameText("需要更多权限时", px - 40, oy + 40, {
              align: "right",
              alpha: m,
              size: NOTE,
              color: P.muted,
            });
        }
      },
      shots = en
        ? [
            [edge(5), inputs, ["person", "pname"]],
            [inputs, versions, ["pname", "keep", "rec"]],
            [versions, impact, ["keep", "in", "ver", "rec"]],
            [impact, verifyCorrection, ["keep", "ver", "imp", "rec"]],
            [verifyCorrection, escalateUp, ["keep", "imp", "vcor", "rec"]],
            [escalateUp, owner, ["esc", "imp", "vcor", "rec"]],
            [owner, more, ["esc", "own", "rec"]],
            [more, edge(6), ["esc", "own", "more", "rec"]],
          ]
        : [
            [edge(5), preserve, ["person", "pname"]],
            [preserve, impact, ["person", "pname", "keep", "rec"]],
            [impact, verifyCorrection, ["pname", "keep", "imp", "rec"]],
            [verifyCorrection, inputs, ["keep", "imp", "vcor", "rec"]],
            [inputs, versions, ["keep", "vcor", "in", "rec"]],
            [versions, more, ["keep", "in", "ver", "rec"]],
            [more, escalateUp, ["in", "ver", "more", "rec"]],
            [escalateUp, owner, ["esc", "more", "ver", "rec"]],
            [owner, edge(6), ["esc", "own", "more", "rec"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S6 — urgency makes no uncertain result reliable and grants no authority to act.
  {
    const [uncertain, reliable, grants] = ats(s, ["uncertain", "reliable", "grants"]),
      dx = L(-20, -10),
      cx = 1000 + dx,
      cy = 340,
      ux = 740 + dx,
      uy = 600,
      sx = L(1260, 1300) + dx,
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          u = g * arrive(t, uncertain),
          r = g * arrive(t, reliable),
          gr = g * arrive(t, grants);
        if (has("clockM")) {
          // With the gold grant in the last sub-shot the clock stands in ink: one role colour a frame.
          const ink = has("grant") ? P.ink : P.unknown;
          box(cx - 40, cy - 40, 80, 80, { stroke: ink, width: WEIGHT, alpha: 1, radius: 40 });
          line(cx, cy, cx, cy - 26, { color: ink, width: WEIGHT, alpha: 1 });
          line(cx, cy, cx + 22, cy, { color: ink, width: WEIGHT, alpha: 1 });
        }
        if (has("urgName")) nameText(L("紧急", "Urgency"), cx - 60, cy, { align: "right", alpha: 1 });
        if (has("ringM")) box(ux - 30, uy - 30, 60, 60, { stroke: P.unknown, width: WEIGHT, alpha: u, radius: 30 });
        if (has("uncName")) nameText(L("不确定的结果", "An uncertain result"), ux, uy + 78, { alpha: u });
        if (has("ringM") || has("rel")) link(cx, cy + 44, ux, uy - 38, { route: "vh", mid: null, width: WEIGHT, alpha: u, end: false });
        if (has("rel")) {
          link(ux + 40, uy, 1072 + dx, uy, { width: WEIGHT, alpha: r, draw: { t, at: reliable } });
          cross(980 + dx, uy, 26, { alpha: g * later(t, reliable, 0.4), width: WEIGHT, color: P.ink });
          tile(L("变得可靠", "Reliable"), 1200 + dx, uy, 240, r, { edge: P.ink });
        }
        if (has("grant")) {
          link(cx + 44, cy, sx - 38, cy, { width: WEIGHT, alpha: gr, draw: { t, at: grants } });
          cross(1080 + dx, cy, 26, { alpha: g * later(t, grants, 0.4), width: WEIGHT, color: P.ink });
          sealMark(sx, cy, 30, { alpha: gr });
          nameText(L("授予行动的权限", "Authority to act"), sx, cy + 64, { alpha: gr, color: P.authority });
        }
      },
      shots = [
        [edge(6), uncertain, ["clockM", "urgName"]],
        [uncertain, reliable, ["clockM", "ringM", "urgName", "uncName"]],
        [reliable, grants, ["clockM", "ringM", "urgName", "uncName", "rel"]],
        [grants, edge(7), ["clockM", "grant", "rel", "urgName"]],
      ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }
}
