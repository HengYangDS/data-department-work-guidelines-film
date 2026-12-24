/* Scene 14, sentences 1 to 3: before the comparison starts, the time line and the things that come first; before
 * acting, the commitment, owner and completion condition made visible, the form that may shrink with risk, and the chain
 * of trust that skips no link; before a change, the six things checked and a blocker on the critical path said aloud.
 * Each sentence is one shot; sub-shots cut on a word of the sentence, and names stay in a window of three with one role
 * colour. */

import {
  WEIGHT,
  chainMark,
  documentMark,
  force,
  gearMark,
  later,
  opens,
  tile,
} from "../../case/objects.js";
import { ctx } from "../../canvas.js";
import { link } from "../../drawing/links.js";
import { box, line, measure, stroke } from "filmkit/drawing/strokes.js";
import { check, cross } from "../../drawing/symbols.js";
import { illustrative } from "../../framing/chapters.js";
import { beats } from "../../naming/lists.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { shot } from "../../timing/shots.js";
import { alpha, ats, widest } from "./parts.js";

export function firstShots(s, t, edge) {
  // S0 and S1 — the comparison's start and what comes before it; the commitment, owner and completion condition made
  // visible, the form that may shrink with risk, and the chain of trust with a link-skipping way refused.
  {
    const ITEM_X = L([610, 850, 1090], [640, 880, 1120]),
      TIME_Y = 572,
      START_X = L(1270, 1300),
      TIME_LEFT = L(400, 420),
      TIME_RIGHT = 1500,
      FIRST_LEFT = L(590, 620),
      CHAIN_X = L([1030, 1134, 1238, 1342, 1446, 1550], [1050, 1154, 1258, 1362, 1466, 1570]),
      ITEM_Y = TIME_Y - L(78, 62),
      TILE_H = L(64, 84),
      STEM_TOP = ITEM_Y + TILE_H / 2,
      MUST_Y = TIME_Y - L(142, 136),
      FORM_FOOT = TIME_Y - L(170, 165),
      CHAIN_Y = TIME_Y - L(174, 170),
      [comparison, first] = ats(s, ["comparison", "first"]),
      [visible, commitment, owner, completion, form, shrink, chain, skip] = ats(s, [
        "visible",
        "commitment",
        "owner",
        "completion",
        "form",
        "shrink",
        "chain",
        "skip",
      ]),
      items = [commitment, owner, completion],
      ITEMS = [
        L("承诺", "The commitment"),
        L("负责人", "Owner"),
        L("完成条件", ["Completion", "condition"]),
      ],
      base = (g) => {
        const lead = g * Math.max(opens(t, s), alpha(t, comparison));
        illustrative(lead);
        line(TIME_LEFT, TIME_Y, TIME_RIGHT, TIME_Y, { color: P.line, width: WEIGHT, alpha: lead });
        gearMark(START_X, TIME_Y - 70, 24, { alpha: lead });
        line(START_X, TIME_Y - 16, START_X, TIME_Y + 16, { color: P.ink, width: WEIGHT, alpha: lead });
        line(TIME_LEFT, TIME_Y, START_X - 40, TIME_Y, {
          color: P.ink,
          width: WEIGHT,
          alpha: g * alpha(t, L(() => comparison, () => first)()),
        });
      },
      draw = (g, keys) => {
        const has = (k) => keys.includes(k);
        if (has("start")) {
          nameText(L("比对开始", "The comparison starts"), START_X, TIME_Y + 46, {
            alpha: g * alpha(t, comparison),
          });
          nameText(
            L("几件事要先做到", "A few things come first"),
            (TIME_LEFT + START_X - 40) / 2,
            TIME_Y + 46,
            { alpha: g * alpha(t, first) },
          );
        }
        if (has("V")) {
          const vis = g * alpha(t, visible);
          force("must", FIRST_LEFT + 26, MUST_Y, 32, vis);
          nameText(L("必须先讲明", "Must be made visible"), FIRST_LEFT + 50, MUST_Y, {
            align: "left",
            alpha: vis,
          });
        }
        ITEMS.forEach((name, i) => {
          if (!has("C" + i)) return;
          const a = g * alpha(t, items[i]);
          line(ITEM_X[i], STEM_TOP, ITEM_X[i], TIME_Y - 4, { color: P.line, width: WEIGHT, alpha: a });
          tile(name, ITEM_X[i], ITEM_Y, 220, a, {
            edge: P.ink,
            h: TILE_H,
            size: L(LABEL, NOTE),
            set: "visible",
          });
        });
        if (has("Fm")) {
          const f = g * alpha(t, form),
            k = 1 - 0.4 * later(t, shrink, 0.15, 0.8),
            w = 80 * k,
            h = 96 * k;
          documentMark(FIRST_LEFT + 60 - w / 2, FORM_FOOT - h, w, h, { alpha: f, rows: 3 });
          nameText(L("形式", "The form"), FIRST_LEFT + 124, FORM_FOOT - 56, { align: "left", alpha: f });
        }
        if (has("Sh"))
          nameText(
            L("可以随风险缩小", "May shrink with risk"),
            FIRST_LEFT + 124,
            FORM_FOOT - 18,
            { align: "left", alpha: g * alpha(t, shrink), size: NOTE, color: P.muted },
          );
        if (has("Ch")) {
          const c = g * alpha(t, chain);
          chainMark(CHAIN_X, CHAIN_Y, 20, { alpha: c });
          nameText(L("信任链", "The chain of trust"), CHAIN_X[5] + 20, CHAIN_Y + 44, {
            align: "right",
            alpha: c,
          });
        }
        if (has("Sk")) {
          const sk = g * alpha(t, skip);
          link(CHAIN_X[0], CHAIN_Y - 22, CHAIN_X[2], CHAIN_Y - 22, {
            route: "vhv",
            mid: CHAIN_Y - 48,
            width: WEIGHT,
            alpha: sk,
            draw: { t, at: skip },
            end: false,
          });
          cross(CHAIN_X[1], CHAIN_Y - 48, 26, { alpha: g * later(t, skip, 0.4), width: WEIGHT });
          nameText(L("跳过任何一环", "Skip a link"), CHAIN_X[2] + 20, CHAIN_Y - 48, {
            align: "left",
            alpha: sk,
            size: NOTE,
          });
        }
      },
      g0 = shot(t, null, edge(1));
    if (g0 > 0) {
      base(g0);
      draw(g0, ["start"]);
    }
    const S1 = en
      ? [
          [edge(1), commitment, []],
          [commitment, owner, ["C0"]],
          [owner, completion, ["C0", "C1"]],
          [completion, visible, ["C1", "C2"]],
          [visible, form, ["C2", "V"]],
          [form, shrink, ["V", "Fm"]],
          [shrink, chain, ["V", "Fm", "Sh"]],
          [chain, skip, ["Fm", "Sh", "Ch"]],
          [skip, edge(2), ["Fm", "Ch", "Sk"]],
        ]
      : [
          [edge(1), commitment, ["V"]],
          [commitment, owner, ["V", "C0"]],
          [owner, completion, ["V", "C0", "C1"]],
          [completion, form, ["C0", "C1", "C2"]],
          [form, shrink, ["C1", "C2", "Fm"]],
          [shrink, chain, ["C2", "Fm", "Sh"]],
          [chain, skip, ["Fm", "Sh", "Ch"]],
          [skip, edge(2), ["Fm", "Ch", "Sk"]],
        ];
    S1.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g <= 0) return;
      base(g);
      draw(g, keys);
    });
  }

  // S2 — before a change, the six things checked under their heading and must bar, and a blocker on the critical path
  // said aloud. The checks are ink, the blocker rust; the must bar is the frame's role colour elsewhere.
  {
    const CHECK_ROWS = [[0], [1, 2, 3], [4, 5]],
      CHECK_Y = [380, 436, 492],
      CHECK_GAP = 56,
      HEAD_Y = 306,
      PATH = { left: 700, right: 1220, y: 616 },
      BLOCK_X = 1020,
      [change, checked, blocker, exposed] = ats(s, ["change", "checked", "blocker", "exposed"]),
      items = ats(s, ["location", "version", "environment", "state", "concurrent", "recovery"]),
      names = [
        L("实际的目标位置", "The actual target location"),
        L("版本", "Version"),
        L("环境", "Environment"),
        L("当前状态", "Current state"),
        L("并行的工作", "Concurrent work"),
        L("恢复路径", "Recovery path"),
      ],
      head = L("改动之前", "Before a change"),
      mustName = L("必须核对", "Must be checked"),
      said = L("必须讲出来", "Must be exposed"),
      headLeft = 960 - (widest(head) + 64 + widest(mustName)) / 2,
      itemW = names.map((v) => 40 + measure(v, NOTE)),
      rowW = (row) => row.reduce((w, i) => w + itemW[i], 0) + CHECK_GAP * (row.length - 1),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k);
        const lead = g * alpha(t, change);
        // The critical path and its stations stand as structure from the stage's first word.
        line(PATH.left, PATH.y, PATH.right, PATH.y, { color: P.line, width: WEIGHT, alpha: lead });
        stroke(
          () => {
            for (const x of [PATH.left + 40, PATH.left + 150, PATH.right - 130, PATH.right - 20]) {
              ctx.moveTo(x, PATH.y - 14);
              ctx.lineTo(x, PATH.y + 14);
            }
          },
          { color: P.line, width: WEIGHT, alpha: lead },
        );
        if (has("head")) nameText(head, headLeft, HEAD_Y, { align: "left", alpha: lead });
        if (has("checked")) {
          const must = g * alpha(t, checked);
          force("must", headLeft + widest(head) + 40, HEAD_Y, 36, must);
          nameText(mustName, headLeft + widest(head) + 64, HEAD_Y, { align: "left", alpha: must });
        }
        CHECK_ROWS.forEach((row, r) => {
          let x = 960 - rowW(row) / 2;
          for (const i of row) {
            if (has("I" + i)) {
              const a = g * alpha(t, items[i]);
              check(x + 13, CHECK_Y[r], 26, {
                color: P.ink,
                alpha: a,
                draw: { t, at: items[i] },
                width: WEIGHT,
              });
              nameText(names[i], x + 40, CHECK_Y[r], { align: "left", alpha: a, size: NOTE, set: "checks" });
            }
            x += itemW[i] + CHECK_GAP;
          }
        });
        if (has("Blk")) {
          const b = g * alpha(t, blocker);
          box(BLOCK_X - 6, PATH.y - 36, 12, 72, { fill: P.unknown, alpha: b, radius: 3 });
          beats(t, BLOCK_X, PATH.y, 52, [exposed], { alpha: b, color: P.unknown });
          nameText(L("关键路径上的阻碍", "A critical-path blocker"), BLOCK_X, PATH.y + 86, { alpha: b });
        }
        if (has("Exp")) {
          const e = g * alpha(t, exposed);
          force("must", BLOCK_X - widest(said) / 2 - 24, PATH.y + 136, 36, e);
          nameText(said, BLOCK_X, PATH.y + 136, { alpha: e });
        }
      },
      shots = en
        ? [
            [edge(2), items[0], ["head"]],
            [items[0], items[1], ["head", "I0"]],
            [items[1], items[2], ["head", "I0", "I1"]],
            [items[2], items[3], ["I0", "I1", "I2"]],
            [items[3], items[4], ["I1", "I2", "I3"]],
            [items[4], items[5], ["I2", "I3", "I4"]],
            [items[5], checked, ["I3", "I4", "I5"]],
            [checked, blocker, ["I4", "I5", "checked"]],
            [blocker, exposed, ["I4", "I5", "Blk"]],
            [exposed, edge(3), ["I4", "I5", "Exp"]],
          ]
        : [
            [edge(2), checked, ["head"]],
            [checked, items[0], ["head", "checked"]],
            [items[0], items[1], ["head", "checked", "I0"]],
            [items[1], items[2], ["checked", "I0", "I1"]],
            [items[2], items[3], ["I0", "I1", "I2"]],
            [items[3], items[4], ["I1", "I2", "I3"]],
            [items[4], items[5], ["I2", "I3", "I4"]],
            [items[5], blocker, ["I3", "I4", "I5"]],
            [blocker, exposed, ["I4", "I5", "Blk"]],
            [exposed, edge(3), ["I4", "I5", "Exp"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }
}
