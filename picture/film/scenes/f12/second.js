/* Scene 12, sentences 4 to 6: a missing fact apart from an established timing defect; commitments within the
 * evidence, with confidence, alternative explanations and the conclusions the data cannot support; the smallest test,
 * its strong result, the snapshots compared, each value's availability time and the correction history. Each sentence
 * is one shot; sub-shots cut on a word of the sentence, and Chinese names stay in a window of three with one role
 * colour while English keeps the compared items to the sentence's cut. */

import {
  WEIGHT,
  backtestCard,
  chartOf,
  correction,
  extensionTag,
  force,
  later,
  recordMark,
  trace,
} from "../../case/objects.js";
import { ctx } from "../../canvas.js";
import { link } from "../../drawing/links.js";
import { box, line, stroke } from "filmkit/drawing/strokes.js";
import { illustrative } from "../../framing/chapters.js";
import { beats } from "../../naming/lists.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { P } from "../../palette.js";
import { en, L, word, wordLines } from "../../wording.js";
import { shot } from "../../timing/shots.js";
import { alpha, ats, widest } from "./parts.js";

export function secondShots(s, t, edge) {
  // S3 — a missing fact and an established timing defect in two trays, the rule between them under its must bar.
  {
    const TRAY = { top: 400, bottom: 564 },
      h = TRAY.bottom - TRAY.top,
      [missing, defect, apart] = ats(s, ["missing", "defect", "apart"]),
      left = (g) => {
        const a = g * alpha(t, missing);
        box(560, TRAY.top, 360, h, { stroke: P.line, width: WEIGHT, alpha: a, radius: 10 });
        // The open ring in ink, so the must bar is the frame's one role colour.
        stroke(() => ctx.ellipse(740, TRAY.top + 56, 26, 26, 0, 0, Math.PI * 2), {
          color: P.ink,
          width: WEIGHT,
          alpha: a,
          dash: [8, 7],
        });
        nameText(word("scenes.f12.second.01"), 740, TRAY.bottom - 36, { alpha: a });
      },
      right = (g) => {
        const a = g * alpha(t, defect);
        box(1000, TRAY.top, 360, h, { stroke: P.line, width: WEIGHT, alpha: a, radius: 10 });
        line(1080, TRAY.top + 50, 1280, TRAY.top + 50, { color: P.line, width: WEIGHT, alpha: a });
        line(1130, TRAY.top + 34, 1130, TRAY.top + 66, { color: P.ink, width: WEIGHT, alpha: a });
        line(1230, TRAY.top + 34, 1230, TRAY.top + 66, { color: P.ink, width: WEIGHT, alpha: a });
        nameText(
          en ? wordLines("scenes.f12.second.02") : word("scenes.f12.second.02"),
          1180,
          TRAY.bottom - L(36, 48),
          { alpha: a },
        );
      },
      rule = (g) => {
        const a = g * alpha(t, apart);
        line(960, TRAY.top - 12, 960, TRAY.bottom + 12, { color: P.line, width: WEIGHT, alpha: a });
        force("must", 946, TRAY.top - 32, 28, a);
      },
      shots =
        apart < defect
          ? [
              [edge(3), apart, ["L"]],
              [apart, defect, ["L", "rule"]],
              [defect, edge(4), ["L", "R", "rule"]],
            ]
          : [
              [edge(3), defect, ["L"]],
              [defect, apart, ["R"]],
              [apart, edge(4), ["L", "R", "rule"]],
            ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g <= 0) return;
      if (keys.includes("L")) left(g);
      if (keys.includes("R")) right(g);
      if (keys.includes("rule")) rule(g);
    });
  }

  // S4 — commitments under the evidence, and what must be stated: confidence, alternative explanations and the
  // conclusions the data cannot support. The evidence line and the must bar never share a frame.
  {
    const EVIDENCE_Y = 590,
      COMMIT = L(
        { x: 700, w: 370, from: 500, name: 510, bar: 1126, told: 1156 },
        { x: 630, w: 540, from: 430, name: 440, bar: 1196, told: 1226 },
      ),
      TOLD_Y = L([616, 658, 700], [600, 642, 698]),
      TOLD = [
        word("scenes.f12.second.03"),
        word("scenes.f12.second.04"),
        en ? wordLines("scenes.f12.second.05") : word("scenes.f12.second.05"),
      ],
      [commitments, evidence, confidence, alternatives, unsupported, state] = ats(s, [
        "commitments",
        "evidence",
        "confidence",
        "alternatives",
        "unsupported",
        "state",
      ]),
      commit = (g) => {
        const c = g * alpha(t, commitments);
        box(COMMIT.x, 608, COMMIT.w, 96, {
          fill: P.row,
          stroke: P.ink,
          width: WEIGHT,
          alpha: c,
          radius: 8,
        });
        nameText(
          word("scenes.f12.second.06"),
          COMMIT.x + COMMIT.w / 2,
          656,
          { alpha: c },
        );
      },
      ev = (g) => {
        const e = g * alpha(t, evidence);
        link(COMMIT.from, EVIDENCE_Y, COMMIT.x + COMMIT.w, EVIDENCE_Y, {
          color: P.evidence,
          width: WEIGHT,
          alpha: e,
          draw: { t, at: evidence },
          end: false,
        });
        nameText(word("scenes.f11.first.12"), COMMIT.name, EVIDENCE_Y + 36, {
          align: "left",
          alpha: e,
          color: P.evidence,
        });
      },
      bar = (g) =>
        force(
          "must",
          COMMIT.bar,
          (TOLD_Y[0] + TOLD_Y[2]) / 2 + L(0, 6),
          L(110, 140),
          g * alpha(t, state),
        ),
      told = (g, i, when) =>
        nameText(TOLD[i], COMMIT.told, TOLD_Y[i], {
          align: "left",
          alpha: g * alpha(t, when),
          size: NOTE,
        }),
      shots = en
        ? [
            [edge(4), evidence, ["C"]],
            [evidence, confidence, ["C", "Ev"]],
            [confidence, alternatives, ["C", "Ev", 0, confidence]],
            [alternatives, unsupported, ["Ev", 0, 1, confidence, alternatives]],
            [unsupported, state, [1, 2, alternatives, unsupported]],
            [state, edge(5), [1, 2, "bar", alternatives, unsupported]],
          ]
        : [
            [edge(4), evidence, ["C"]],
            [evidence, state, ["C", "Ev"]],
            [state, confidence, ["C", "bar"]],
            [confidence, alternatives, ["C", "bar", 0, confidence]],
            [alternatives, unsupported, ["C", "bar", 0, 1, confidence, alternatives]],
            [unsupported, edge(5), ["bar", 0, 1, 2, confidence, alternatives, unsupported]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g <= 0) return;
      if (keys.includes("C")) commit(g);
      if (keys.includes("Ev")) ev(g);
      if (keys.includes("bar")) bar(g);
      for (let i = 0; i < 3; i++)
        if (keys.includes(i)) told(g, i, [confidence, alternatives, unsupported][i]);
    });
  }

  // S5 — the smallest test, its strong result, the snapshots compared, each value's availability time and the
  // correction history. Names stand in a window of three; the card and the revised snapshot carry the rust, the time
  // line the blue, and they never share a frame.
  {
    const TEST_Y = 290,
      CARD = { top: 330, h: 180, w: L(620, 480) },
      CARD_GAP = 24,
      SNAP_TOP = 540,
      SNAP = [
        chartOf({ x0: 600, x1: 860, axis: 642, cy: 596, sy: 0.24 }),
        chartOf({ x0: 1060, x1: 1320, axis: 642, cy: 596, sy: 0.24 }),
      ],
      TIME = { left: 520, right: 960, y: 760 },
      RECORD_X = 1010,
      [smallest, strong, hindsight, compare, earlier, revised, each, history] = ats(s, [
        "smallest",
        "strong",
        "hindsight-values",
        "compare",
        "earlier",
        "revised",
        "each-time",
        "history",
      ]),
      items = [
        ["S", smallest],
        ["R", strong],
        ["C", compare],
        ["E", earlier],
        ["V", revised],
        ["T", each],
        ["H", history],
      ]
        .sort((a, b) => a[1] - b[1])
        .map(([k, when]) => ({ k, when })),
      draw = (g, vis, floor = 0) => {
        const has = (k) => vis.includes(k);
        if (has("S")) {
          const a = g * Math.max(alpha(t, smallest), floor),
            testName = word("scenes.f12.second.07"),
            tagW = widest(word("case.signs.02"), NOTE) + 32,
            block = widest(testName) + 16 + tagW,
            left = 960 - block / 2;
          illustrative(a);
          nameText(testName, left, TEST_Y, { align: "left", alpha: a });
          extensionTag(left + block - tagW, TEST_Y, a, "left");
        }
        if (has("R")) {
          const r = g * Math.max(alpha(t, strong), floor),
            resultName = word("scenes.f12.second.08"),
            row = widest(resultName) + CARD_GAP + CARD.w,
            nameRight = 960 - row / 2 + widest(resultName),
            cardLeft = nameRight + CARD_GAP,
            cy = CARD.top + CARD.h / 2;
          backtestCard(cardLeft, CARD.top, CARD.w, CARD.h, {
            alpha: r,
            name: 0,
            on: 1,
            rise: CARD.h - 70,
          });
          nameText(resultName, nameRight, cy, { align: "right", alpha: r });
          beats(t, cardLeft + CARD.w / 2, cy, CARD.h / 2 + 14, [hindsight], { alpha: r });
        }
        if (has("C")) {
          const a = g * Math.max(alpha(t, compare), floor);
          link(SNAP[0].x1 + 36, SNAP_TOP + 70, SNAP[1].x0 - 36, SNAP_TOP + 70, {
            width: WEIGHT,
            alpha: a,
            draw: { t, at: compare },
            end: false,
          });
          nameText(word("scenes.f12.second.09"), 960, SNAP_TOP + 40, {
            alpha: a,
            size: NOTE,
            ...(en && { color: t < earlier ? P.ink : P.muted, set: "compare" }),
          });
        }
        ["E", "V"].forEach((k, i) => {
          if (!has(k)) return;
          const c = SNAP[i],
            when = i === 0 ? earlier : revised,
            a = g * Math.max(alpha(t, when), floor);
          box(c.x0 - 30, SNAP_TOP, 320, 120, {
            fill: P.row,
            stroke: P.line,
            width: WEIGHT,
            alpha: a,
            radius: 8,
          });
          line(c.x0, c.axis, c.x1, c.axis, { color: P.line, width: WEIGHT, alpha: a });
          if (i === 0) trace(c.published(c.x0, c.x1), { alpha: a });
          else correction(c, a, { published: 0.62 });
          nameText([word("scenes.f12.second.10"), word("scenes.f12.second.11")][i], c.x0 + 130, SNAP_TOP + 148, {
            alpha: a,
            ...(en && {
              color:
                t >= when && (i === 0 ? t < revised : t < each) ? P.ink : P.muted,
              set: "compare",
            }),
          });
        });
        if (has("T")) {
          const a = g * Math.max(alpha(t, each), floor);
          line(TIME.left, TIME.y, TIME.right, TIME.y, { color: P.line, width: WEIGHT, alpha: a });
          for (let i = 0; i < 7; i++) {
            const x = TIME.left + 40 + i * 60;
            line(x, TIME.y - 16, x, TIME.y + 16, {
              color: P.evidence,
              width: WEIGHT,
              alpha: g * later(t, each, 0.1 * i),
            });
          }
          nameText(
            word("scenes.f12.second.12"),
            (TIME.left + TIME.right) / 2,
            TIME.y + 44,
            {
              alpha: a,
              ...(en && { color: t < history ? P.ink : P.muted, set: "compare" }),
            },
          );
        }
        if (has("H")) {
          const a = g * Math.max(alpha(t, history), floor);
          recordMark(RECORD_X, TIME.y - 60, 96, 120, { alpha: a });
          nameText(word("scenes.f04.scene.28"), RECORD_X + 120, TIME.y, {
            align: "left",
            alpha: a,
            ...(en && { color: P.ink, set: "compare" }),
          });
        }
      };
    items.forEach((it, i) => {
      const from = i === 0 ? edge(5) : it.when,
        to = i + 1 < items.length ? items[i + 1].when : null,
        g = shot(t, from, to);
      if (g <= 0) return;
      const vis =
        it.k === "T"
          ? en
            ? ["C", "E", "V", "T"]
            : ["T"]
          : it.k === "H"
            ? en
              ? ["C", "E", "V", "T", "H"]
              : ["T", "H"]
            : items
                .slice(Math.max(0, i - 2), i + 1)
                .map((v) => v.k);
      draw(g, vis, i === 0 ? 1 : 0);
    });
  }
}
