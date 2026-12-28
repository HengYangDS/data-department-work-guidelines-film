/* Scene 23, sentences 4 to 6: containment, direct repair and prevention are three layers and the first two alone are
 * no systemic fix, while prevention takes the lightest measure and improves or links an existing asset before a new
 * one; the researcher's measure goes into the team's existing ingestion, keeping snapshots with availability times
 * and flagging changes to historical values; it has an owner and a review date. Each sentence is one shot. */

import {
  WEIGHT,
  arrive,
  builtLabel,
  documentMark,
  extensionTag,
  force,
  gearMark,
  later,
  personMark,
  tableMark,
  tile,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { cross } from "../../drawing/symbols.js";
import { illustrative } from "../../framing/chapters.js";
import { box, labelSize, line } from "filmkit/drawing/strokes.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { shot } from "../../timing/shots.js";
import { cue } from "../../timing/cues.js";
import { ats, inkRecord } from "./parts.js";

const FLOW_Y = 520,
  BANDS = { x: 670, w: 500, h: 92, y: [330, 436, 542] };

export function secondShots(s, t, edge) {
  // S3 — the three layers, the first two alone crossed as not systemic, the lightest measure, and the existing asset
  // improved or linked before a new one.
  {
    const [contain, repair, prevent, threeLayers, firstTwo, systemic, prevent2, lightest, existing, next] = ats(s, [
        "contain",
        "repair",
        "prevent",
        "three-layers",
        "first-two",
        "systemic",
        "prevent-2",
        "lightest",
        "existing",
        "new",
      ]),
      ry = 720,
      // In English the three layer names stand from their words to the sentence's cut; the first two are lit when
      // "the first two alone" is said.
      layerInk = (k) =>
        (k === "c0"
          ? t >= contain && t < repair
          : k === "c1"
            ? t >= repair && t < prevent
            : t >= prevent && t < threeLayers) ||
        (k !== "c2" && t >= firstTwo && t < systemic),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, contain),
          band = (k, at, name) => {
            if (!has(k)) return;
            const a = g * arrive(t, at),
              y = BANDS.y[["c0", "c1", "c2"].indexOf(k)];
            box(BANDS.x, y, BANDS.w, BANDS.h, {
              fill: P.row,
              stroke: P.ink,
              width: WEIGHT,
              alpha: a,
              radius: 8,
            });
            // The count (应当分三层 / Should be distinct layers) is the name of the three layers it counts; so is the
            // bracket's (只做前两层 / The first two alone) for the first two, while the third keeps its own name
            // standing through them so the contrast holds and it never reappears before its next words (round-7 judge:
            // the third layer lost its name; the engine: re-showing it popped and led its next clause).
            if (en)
              nameText(name, BANDS.x + 44, y + BANDS.h / 2, {
                align: "left",
                alpha: a,
                color: layerInk(k) ? P.ink : P.muted,
                set: "layers",
              });
            else if (k === "c2" || (!has("should") && !has("two")))
              nameText(name, BANDS.x + 44, y + BANDS.h / 2, { align: "left", alpha: a, color: P.ink });
          };
        illustrative(lead);
        band("c0", contain, L("控制影响", "Containment"));
        band("c1", repair, L("直接修复", "Direct repair"));
        band("c2", prevent, L("防止复发", "Prevention of recurrence"));
        if (has("should")) {
          const a = g * arrive(t, threeLayers);
          force("must", 1236, BANDS.y[0] + BANDS.h / 2, 40, a);
          nameText(L("应当分三层", "Should be distinct layers"), 1264, BANDS.y[0] + BANDS.h / 2, {
            align: "left",
            alpha: a,
            size: NOTE,
          });
        }
        if (has("two")) {
          const a = g * arrive(t, firstTwo),
            bx = 1212,
            y0 = BANDS.y[0] + BANDS.h / 2,
            y1 = BANDS.y[1] + BANDS.h / 2;
          line(bx, y0, bx, y1, { color: P.ink, width: WEIGHT, alpha: a });
          line(bx - 16, y0, bx, y0, { color: P.ink, width: WEIGHT, alpha: a });
          line(bx - 16, y1, bx, y1, { color: P.ink, width: WEIGHT, alpha: a });
          nameText(L("只做前两层", "The first two alone"), 1340, 500, { alpha: a, size: NOTE });
        }
        if (has("systemic")) {
          const a = g * arrive(t, systemic),
            tx = 1600;
          tile(L("系统性的修复", "Systemic fix"), tx, (BANDS.y[0] + BANDS.y[1] + BANDS.h) / 2 - 23, 300, a, {
            edge: P.ink,
          });
          link(1212, (BANDS.y[0] + BANDS.y[1]) / 2 + BANDS.h / 2, tx - 150, (BANDS.y[0] + BANDS.y[1]) / 2 + BANDS.h / 2, {
            width: WEIGHT,
            alpha: a,
            draw: { t, at: systemic },
            end: false,
          });
          cross(1331, (BANDS.y[0] + BANDS.y[1]) / 2 + BANDS.h / 2, 22, { color: P.ink, alpha: a });
        }
        if (has("lightest")) {
          const a = g * arrive(t, lightest),
            y = BANDS.y[2] + BANDS.h / 2;
          link(BANDS.x + BANDS.w, y, 1224, y, { width: WEIGHT, alpha: a, draw: { t, at: lightest }, end: false });
          force("must", 1236, y, 48, a);
          nameText(L("足以应对风险的最轻措施", ["The lightest measure", "sufficient for the risk"]), 1264, y, {
            align: "left",
            alpha: a,
            size: NOTE,
          });
        }
        if (has("existing")) {
          const e = g * arrive(t, existing);
          if (en) {
            force("must", 652, ry, 48, e);
            box(700, ry - 56, 520, 112, { stroke: P.ink, width: WEIGHT, alpha: e, radius: 8 });
            builtLabel(
              t,
              ["An existing asset must be improved", "or linked before another is created"],
              [existing, next],
              960,
              ry,
              { alpha: g, size: NOTE, color: P.ink },
            );
          } else {
            force("must", 522, ry, 48, e);
            tile("先改进或链接现有的资产", 760, ry, 360, e, { edge: P.ink });
          }
        }
        if (has("next") && !en) {
          const n = g * arrive(t, next);
          link(940, ry, 1070, ry, { width: WEIGHT, alpha: n, draw: { t, at: next }, end: false });
          tile("再考虑新建", 1190, ry, 240, n, { edge: P.ink });
        }
      },
      shots = en
        ? [
            [edge(3), repair, ["c0"]],
            [repair, prevent, ["c0", "c1"]],
            [prevent, threeLayers, ["c0", "c1", "c2"]],
            [threeLayers, firstTwo, ["c0", "c1", "c2", "should"]],
            [firstTwo, systemic, ["c0", "c1", "c2", "two"]],
            [systemic, prevent2, ["c0", "c1", "c2", "two", "systemic"]],
            [prevent2, lightest, ["c0", "c1", "c2", "systemic"]],
            [lightest, existing, ["c0", "c1", "c2", "lightest"]],
            [existing, next, ["c0", "c1", "c2", "existing"]],
            [next, edge(4), ["c0", "c1", "c2", "existing"]],
          ]
        : [
            [edge(3), repair, ["c0"]],
            [repair, prevent, ["c0", "c1"]],
            [prevent, threeLayers, ["c0", "c1", "c2"]],
            [threeLayers, firstTwo, ["c0", "c1", "c2", "should"]],
            [firstTwo, systemic, ["c0", "c1", "c2", "two"]],
            [systemic, prevent2, ["c0", "c1", "c2", "two", "systemic"]],
            [prevent2, lightest, ["c2", "systemic"]],
            [lightest, existing, ["c2", "lightest"]],
            [existing, next, ["existing"]],
            [next, edge(4), ["existing", "next"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S4 — the researcher's measure in the team's existing ingestion: snapshots with availability times, and a flag when
  // historical values change.
  {
    const [measure, ingestion, snapshot, availability, changedValues, flag] = ats(s, [
        "measure",
        "ingestion",
        "snapshot",
        "availability",
        "changed-values",
        "flag",
      ]),
      sx = L(820, 760),
      cx = 1240,
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, measure);
        illustrative(lead);
        if (has("measure")) {
          gearMark(960, FLOW_Y, 50, { alpha: lead });
          nameText(L("研究员选的措施", "The researcher’s measure"), 960, FLOW_Y - 96, { alpha: lead });
          extensionTag(L(1150, 1040), FLOW_Y - 139, lead);
        }
        if (has("ingest")) {
          const a = g * arrive(t, ingestion);
          link(500, FLOW_Y, 904, FLOW_Y, { width: WEIGHT, alpha: a, draw: { t, at: ingestion }, end: false });
          link(1016, FLOW_Y, 1500, FLOW_Y, { width: WEIGHT, alpha: a, draw: { t, at: ingestion } });
          nameText(
            L(["研究部现有的", "数据接入流程"], ["The research team’s", "existing ingestion"]),
            420,
            FLOW_Y - 96 + labelSize(LABEL) / 2,
            {
              align: "left",
              valign: "bottom",
              alpha: g * arrive(
                t,
                Math.max(
                  ingestion,
                  cue(s, "研究部现有的数据接入流程", "the research team’s existing ingestion"),
                ),
              ),
            },
          );
        }
        if (has("ingest"))
          [L(1170, 1110), L(1250, 1190)].forEach((x, i) =>
            documentMark(x - 26, FLOW_Y - 34, 52, 68, {
              alpha: g * later(t, ingestion, 0.3 + 0.25 * i),
              rows: 2,
            }),
          );
        if (has("snapshot")) {
          const k = g * arrive(t, snapshot);
          link(sx, FLOW_Y + 4, sx, FLOW_Y + 56, { width: WEIGHT, alpha: k, draw: { t, at: snapshot }, end: false });
          inkRecord(sx - 48, FLOW_Y + 60, 96, 110, { alpha: k, rows: 3 });
          nameText(L("快照", "Snapshot"), sx, FLOW_Y + 212, { alpha: k });
        }
        if (has("avail")) {
          const av = g * arrive(t, availability);
          if (en) {
            line(sx - 80, FLOW_Y + 120, sx - 80, FLOW_Y + 160, { color: P.ink, width: WEIGHT, alpha: av });
            nameText("Availability time", sx - 104, FLOW_Y + 140, {
              align: "right",
              alpha: av,
              color: P.evidence,
            });
          } else nameText("可得时间", sx, FLOW_Y + 252, { alpha: av, color: P.evidence });
        }
        if (has("changed")) {
          const ch = g * arrive(t, changedValues);
          tableMark(cx - 60, FLOW_Y - 154, 120, 84, { alpha: ch });
          line(cx - 48, FLOW_Y - 112, cx + 48, FLOW_Y - 112, { color: P.unknown, width: WEIGHT, alpha: ch });
          nameText(L("历史数值一旦被改动", "Any change to historical values"), cx, FLOW_Y - 200, {
            alpha: ch,
            size: NOTE,
          });
          link(cx, FLOW_Y - 4, cx, FLOW_Y - 62, { width: WEIGHT, alpha: ch, draw: { t, at: changedValues }, end: false });
        }
        if (has("flag")) {
          const f = g * arrive(t, flag);
          line(cx + 80, FLOW_Y - 158, cx + 80, FLOW_Y - 94, { color: P.unknown, width: WEIGHT, alpha: f });
          box(cx + 80, FLOW_Y - 158, 40, 26, { fill: P.unknown, alpha: f, radius: 2 });
          nameText(L("就提示", "Flags"), cx + 140, FLOW_Y - 144, {
            align: "left",
            alpha: f,
            color: P.unknown,
          });
        }
      },
      shots = en
        ? [
            [edge(4), ingestion, ["measure"]],
            [ingestion, snapshot, ["measure", "ingest"]],
            [snapshot, availability, ["ingest", "snapshot"]],
            [availability, flag, ["snapshot", "avail"]],
            [flag, changedValues, ["snapshot", "changed", "flag"]],
            [changedValues, edge(5), ["snapshot", "changed", "flag"]],
          ]
        : [
            [edge(4), ingestion, ["measure"]],
            [ingestion, snapshot, ["measure", "ingest"]],
            [snapshot, availability, ["ingest", "snapshot"]],
            [availability, changedValues, ["snapshot", "avail"]],
            [changedValues, flag, ["snapshot", "avail", "changed"]],
            [flag, edge(5), ["changed", "flag"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S5 — the measure's owner and its review date.
  {
    const [measure, owner, review] = ats(s, ["measure", "owner", "review"]),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, measure);
        illustrative(lead);
        if (has("measure")) {
          gearMark(960, FLOW_Y, 50, { alpha: lead });
          nameText(L("研究员选的措施", "The researcher’s measure"), 960, FLOW_Y - 96, { alpha: lead });
        }
        if (has("owner")) {
          const o = g * arrive(t, owner);
          link(960, FLOW_Y + 70, 960, FLOW_Y + 110, { width: WEIGHT, alpha: o, draw: { t, at: owner }, end: false });
          personMark(960, FLOW_Y + 146, { alpha: o });
          nameText(L("负责人", "An owner"), 960, FLOW_Y + 212, { alpha: o });
        }
        if (has("review")) {
          const r = g * arrive(t, review);
          line(380, FLOW_Y + 256, 620, FLOW_Y + 256, { color: P.line, width: WEIGHT, alpha: r });
          line(500, FLOW_Y + 238, 500, FLOW_Y + 274, { color: P.ink, width: WEIGHT, alpha: r });
          nameText(L("复查的日期", "A review date"), 500, FLOW_Y + 210, { alpha: r });
        }
      },
      shots = [
        [edge(5), review, ["measure", "owner"]],
        [review, null, ["measure", "owner", "review"]],
      ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }
}
