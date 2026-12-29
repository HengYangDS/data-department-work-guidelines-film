/* 01 purpose: a backtest that looks strong. Each spoken sentence is its own shot (design.md, Decision 1): the
 * researcher and the prices, the backtest that looks strong, the vendor's document, the corrected series, the
 * corrected prices the backtest used, the case as the guidelines' illustration extended, the decisions the backtest
 * simulates and the values available then, today's corrected series that cannot prove what was knowable then, the
 * department's work from signals to judgments, data assets and actions, and the guidelines telling four things apart.
 * Every mark and name arrives on a word of its sentence and leaves with the sentence's shot. */

import { ctx } from "../../canvas.js";
import {
  WEIGHT,
  arrive,
  axes,
  backtestCard,
  chartOf,
  correction,
  documentMark,
  extensionTag,
  factMark,
  personMark,
  recordMark,
  republication,
  saidAt,
  trace,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { cross } from "../../drawing/symbols.js";
import { fill, line, measure, stroke } from "filmkit/drawing/strokes.js";
import { illustrative } from "../../framing/chapters.js";
import { titleSignature } from "../../framing/titles.js";
import { NOTE } from "filmkit/naming/names.js";
import { nameText } from "../../naming/names.js";
import { LABEL, P } from "../../palette.js";
import { en, word } from "../../wording.js";
import { at } from "../../timing/anchors.js";
import { mix, ramp } from "filmkit/timing/easing.js";
import { scenes } from "filmkit/scenes/registry.js";
import { stageOut } from "filmkit/timing/stages.js";
import { sentenceShots, shot } from "../../timing/shots.js";

const ids = (s, names) => names.map((v) => at(s, v));

/* The opening: the signature stands as the cover until the voice begins, the case's first shot cutting in on the
 * voice's start, so no word is spoken over the signature alone and the two never stand together. */
const voiceCut = (s) => s.voice_start - 0.18;

/* The case's charts: the first prices beside the researcher; the corrected series beside its card; the wide chart
 * under the decisions and the open places. */
const PRICES = chartOf({ x0: 480, x1: 1080, axis: 620, cy: 480, sy: 0.8 }),
  USED = chartOf({ x0: 380, x1: 1000, axis: 620, cy: 470, sy: 0.8 }),
  WIDE = chartOf({ x0: 365, x1: 1605, axis: 665, cy: 505, sy: 1.2 });

/* The highest point the window's series reach: a label above it clears every stroke drawn on. */
const stretchTop = (c) => {
  const [a, b] = c.window;
  return Math.min(
    ...c.published(a, b).map(([, y]) => y),
    ...c.revised(a, b).map(([, y]) => y),
  );
};

/* The department's work: the readings that gather into a point, the member that runs from it to its tail, the open
 * places above the decisions, and what hangs from the member: its plumb and datum, its end plate, the record band
 * under it and the line that leaves it. Each part appears on the word that names or says it. */
const WORK = {
  fogX: 360,
  gatherX: 860,
  memberX: 860,
  tailX: 1260,
  beamY: 430,
  beamH: 40,
  plumbX: 1108,
  datumY: 470,
  band: { x: 900, y: 520, w: 320, h: 34 },
  actX: 1290,
  actTo: 1560,
};
function readings(t, alpha) {
  if (alpha <= 0) return;
  stroke(
    () => {
      for (let k = 0; k < 16; k++) {
        ctx.moveTo(WORK.fogX, 320 + k * 15);
        ctx.lineTo(WORK.gatherX, WORK.beamY);
      }
    },
    { color: P.line, width: 2.5, alpha: alpha * 0.5 },
  );
}
function band(t, assets) {
  const b = WORK.band,
    grown = b.w * ramp(t, assets, 1.0);
  if (grown <= 0) return;
  fill(() => ctx.roundRect(b.x, b.y, grown, b.h, 0), { color: P.row });
  stroke(
    () => {
      ctx.moveTo(b.x, b.y);
      ctx.lineTo(b.x + grown, b.y);
      ctx.moveTo(b.x, b.y + b.h);
      ctx.lineTo(b.x + grown, b.y + b.h);
    },
    { color: P.line, width: WEIGHT },
  );
  for (let k = 1; k < 4; k++) {
    const x = b.x + grown * (k / 4);
    line(x, b.y + 5, x, b.y + b.h - 5, { color: P.line, width: WEIGHT });
  }
}
function member(t, memberAt, checked, limits, qualities = true) {
  const m = arrive(t, memberAt);
  if (m <= 0) return;
  line(WORK.memberX, WORK.beamY, WORK.tailX, WORK.beamY, {
    color: P.ink,
    width: mix(2.5, WORK.beamH, ramp(t, memberAt, 0.5)),
    alpha: m,
    cap: "butt",
  });
  if (!qualities) return;
  const dropAt = Math.max(memberAt, checked),
    dropIn = ramp(t, dropAt, 0.55),
    datumIn = ramp(t, dropAt + 0.4, 0.5),
    limitAt = Math.max(dropAt + 0.2, limits),
    limitIn = ramp(t, limitAt, 0.5);
  if (dropIn > 0)
    line(WORK.plumbX, WORK.beamY, WORK.plumbX, WORK.beamY + 40 * dropIn, {
      color: P.ink,
      width: 2.5,
      alpha: m,
    });
  if (datumIn > 0)
    line(
      WORK.plumbX - 60 * datumIn,
      WORK.datumY,
      WORK.plumbX + 60 * datumIn,
      WORK.datumY,
      {
        color: P.line,
        width: WEIGHT,
        alpha: m,
      },
    );
  if (limitIn > 0)
    line(
      WORK.tailX + 6,
      WORK.beamY - 28 * limitIn,
      WORK.tailX + 6,
      WORK.beamY + 28 * limitIn,
      {
        color: P.ink,
        width: 10,
        alpha: m * limitIn,
        cap: "round",
      },
    );
}

scenes["01"] = function (s, t) {
  const shots = sentenceShots(s);
  if (shots.length !== 8)
    throw Error(`Scene 01: expected 8 sentences, found ${shots.length}`);
  const edge = (i) => (i < shots.length ? shots[i].from : null),
    [
      researcher,
      prices,
      backtest,
      strong,
      corrected,
      republished,
      illustrativeAt,
      where,
      extended,
      eachTime,
      available,
      today,
      then,
      signals,
      explained,
      checked,
      limits,
      judgments,
      assets,
      actions,
      guidelines,
      facts,
      responsibility,
      action,
      evidence,
    ] = ids(s, [
      "researcher",
      "prices",
      "backtest",
      "strong",
      "corrected",
      "republished",
      "illustrative",
      "where",
      "extended",
      "each-time",
      "available",
      "today",
      "then",
      "signals",
      "explained",
      "checked",
      "limits",
      "judgments",
      "assets",
      "actions",
      "guidelines",
      "facts",
      "responsibility",
      "action",
      "evidence",
    ]),
    [wa, wb] = WIDE.window,
    decX = WIDE.decisions;

  /* S0 · 一位研究员用一份历史价格数据回测一个交易策略，结果看上去很好。 */
  if (shot(t, voiceCut(s), backtest)) {
    const a = arrive(t, Math.min(researcher, s.voice_start - 0.1)),
      chartIn = arrive(t, prices - 0.4);
    personMark(300, 500, { color: P.authority, alpha: a, size: 1.15 });
    nameText(word("scenes.f01.scene.01"), 300, 592, { alpha: a });
    axes(PRICES, chartIn);
    trace(PRICES.published(), { alpha: chartIn });
    nameText(word("scenes.f01.scene.02"), PRICES.x0 + 14, PRICES.top - 30, {
      align: "left",
      alpha: arrive(t, prices),
    });
  }
  if (shot(t, backtest, edge(1))) {
    const chartIn = arrive(t, prices - 0.55);
    axes(PRICES, chartIn);
    trace(PRICES.published(), { alpha: chartIn });
    nameText(word("scenes.f01.scene.02"), PRICES.x0 + 14, PRICES.top - 30, {
      align: "left",
      alpha: arrive(t, prices),
    });
    backtestCard(1100, 360, 260, 170, {
      alpha: arrive(t, backtest),
      name: 1,
      on: 0,
    });
    nameText(word("scenes.f01.scene.03"), 1230, 560, {
      alpha: arrive(t, strong),
    });
  }
  /* S1 · 一家数据供应商不久前更正了这份价格数据，并重新发布。 The vendor's document, then the corrected series. */
  if (shot(t, shots[1].from, corrected)) {
    const a = arrive(t, shots[1].from),
      name = word("scenes.f01.scene.04"),
      w = measure(name, LABEL),
      left = 960 - (58 + 42 + w) / 2;
    documentMark(left, 450, 58, 74, { color: P.evidence, alpha: a, rows: 2 });
    nameText(name, left + 58 + 42, 487, { align: "left", alpha: a });
  }
  if (shot(t, corrected, edge(2))) {
    const a = arrive(t, corrected);
    axes(WIDE, a);
    correction(WIDE, a, { published: 0.62 });
    republication(WIDE, arrive(t, republished));
    nameText(word("scenes.f01.scene.05"), (wa + wb) / 2, stretchTop(WIDE) - 24, {
      color: P.unknown,
      alpha: a,
    });
    nameText(word("scenes.f01.scene.06"), WIDE.republished, 706, {
      color: P.unknown,
      alpha: arrive(t, republished),
    });
  }
  /* S2 · 研究员用的，正是更正后重新发布的这一份。 The corrected prices, and the backtest that ran on them. */
  if (shot(t, shots[2].from, edge(3))) {
    const a = arrive(t, shots[2].from),
      [ua, ub] = USED.window;
    axes(USED, a);
    correction(USED, a, { published: 0.62 });
    republication(USED, a);
    backtestCard(1100, 360, 260, 170, { alpha: a, name: 1, on: 1 });
    link(USED.x1 + 10, 445, 1100, 445, {
      color: P.unknown,
      width: WEIGHT,
      alpha: a,
    });
    nameText(word("scenes.f01.scene.05"), (ua + ub) / 2, stretchTop(USED) - 24, {
      color: P.unknown,
      alpha: a,
    });
    nameText(word("scenes.f01.scene.06"), USED.republished, 660, {
      color: P.unknown,
      alpha: a,
    });
  }
  /* S3 · 这是指南里的一个说明性例子，不是记录在案的事件；本片在指南没有讲到的地方作了延伸。 */
  if (shot(t, shots[3].from, edge(4))) {
    const first = Math.min(where, extended),
      second = Math.max(where, extended);
    backtestCard(1100, 360, 260, 170, {
      alpha: arrive(t, shots[3].from),
      name: 1,
      on: 1,
      dashed: ramp(t, first, 0.45),
    });
    extensionTag(1360, 320, ramp(t, second, 0.4));
    illustrative(arrive(t, illustrativeAt));
  }
  /* S4 · 回测模拟的是更正之前作出的决策，需要的是每个决策时刻研究员可以获得的数值。 The decisions under the series,
   * then the open places above them. */
  if (shot(t, shots[4].from, eachTime)) {
    const a = arrive(t, shots[4].from),
      decIn = arrive(t, saidAt(s, "decisions", word("scenes.f01.scene.07"))),
      under = WIDE.axis + 26,
      bottom = under + 14;
    axes(WIDE, a);
    trace(WIDE.published(), { alpha: a });
    nameText(word("scenes.f01.scene.02"), WIDE.x0 + 14, WIDE.top - 30, { align: "left", alpha: a });
    stroke(
      () => {
        for (const x of decX) {
          ctx.moveTo(x, under);
          ctx.lineTo(x, bottom);
        }
        ctx.moveTo(decX[0], bottom);
        ctx.lineTo(decX[2], bottom);
      },
      { color: P.authority, width: WEIGHT, alpha: decIn },
    );
    nameText(word("scenes.f01.scene.08"), decX[1], bottom + 34, {
      color: P.authority,
      alpha: decIn,
    });
  }
  if (shot(t, eachTime, edge(5))) {
    const a = arrive(t, shots[4].from),
      ringIn = arrive(t, Math.min(eachTime, available)) * arrive(t, eachTime),
      ringY = WIDE.top - 48 - 18;
    axes(WIDE, a);
    trace(WIDE.published(), { alpha: a });
    nameText(word("scenes.f01.scene.02"), WIDE.x0 + 14, WIDE.top - 30, { align: "left", alpha: a });
    if (ringIn > 0)
      stroke(
        () => {
          for (const x of decX) {
            ctx.moveTo(x, ringY + 18);
            ctx.lineTo(x, WIDE.axis);
            ctx.moveTo(x + 18, ringY);
            ctx.ellipse(x, ringY, 18, 18, 0, 0, Math.PI * 2);
          }
        },
        { color: P.evidence, width: WEIGHT, alpha: ringIn, dash: [8, 7] },
      );
    nameText(word("scenes.f01.scene.09"), decX[1], ringY - 40, {
      color: P.evidence,
      alpha: ringIn,
    });
  }
  /* S5 · 今天这份更正后的序列，不能证明当时能够知道什么。 Today's corrected series, then the way refused. */
  if (shot(t, shots[5].from, then)) {
    const a = arrive(t, shots[5].from);
    axes(WIDE, a);
    correction(WIDE, a, { published: 0.62 });
    republication(WIDE, a);
    nameText(word("scenes.f01.scene.10"), 1440, 380, {
      alpha: arrive(t, today),
    });
  }
  if (shot(t, then, edge(6))) {
    const leftName = word("scenes.f01.scene.10"),
      rightName = word("scenes.f01.scene.09"),
      l = arrive(t, today),
      r = arrive(t, then);
    nameText(leftName, 820, 480, { align: "right", alpha: l });
    nameText(rightName, 1100, 480, { align: "left", alpha: r });
    const way = Math.min(l, r);
    line(832, 480, 1088, 480, { color: P.line, width: WEIGHT, alpha: way });
    cross(960, 480, 26, { alpha: way, width: WEIGHT });
  }
  /* S6 · 数据部门的工作，是把现实中的信号，变成能够解释、经得起核查、在明确的限度内可以依靠的判断、数据资产和行动。 */
  const memberAt = Math.min(explained, judgments);
  /* zh says the judgments' qualities before the outputs, en after them: one sub-shot names the qualities on their
   * marks (the thick bar 能够解释 / Explained, its plumb and datum 经得起核查 / Checked, its end plate 明确的限度 /
   * Clear limits), and the outputs hold their own sub-shots. */
  const qualities = (t) => {
    member(t, memberAt, checked, limits);
    nameText(word("scenes.f01.scene.11"), 1060, 386, {
      alpha: arrive(t, explained),
    });
    nameText(word("scenes.f01.scene.12"), 1108, 512, {
      alpha: arrive(t, checked),
    });
    nameText(word("scenes.f01.scene.13"), 1292, 436, {
      align: "left",
      alpha: arrive(t, limits),
    });
  };
  const outputs = (t, from, to, withBand, withAction) => {
    if (!shot(t, from, to)) return;
    member(t, memberAt, checked, limits, false);
    nameText(word("scenes.f01.scene.14"), 1060, 386, { alpha: arrive(t, judgments) });
    if (withBand) {
      band(t, assets);
      nameText(word("scenes.f01.scene.15"), 1060, 592, { alpha: arrive(t, assets) });
    }
    if (withAction) {
      const actIn = arrive(t, actions);
      line(
        WORK.actX,
        WORK.beamY,
        WORK.actX + (WORK.actTo - WORK.actX) * ramp(t, actions, 0.5),
        WORK.beamY,
        { color: P.line, width: 2.5, alpha: actIn },
      );
      nameText(word("scenes.f01.scene.16"), 1425, 386, { alpha: arrive(t, actions) });
    }
  };
  if (shot(t, shots[6].from, signals))
    nameText(word("scenes.f01.scene.17"), 960, 480, {
      alpha: arrive(t, shots[6].from),
      color: P.ink,
      size: LABEL,
    });
  if (en) {
    if (shot(t, signals, judgments)) {
      readings(t, arrive(t, signals));
      nameText(word("scenes.f01.scene.18"), 560, 610, {
        alpha: arrive(t, signals),
        size: NOTE,
      });
    }
    if (shot(t, judgments, assets)) {
      readings(t, 1);
      nameText(word("scenes.f01.scene.18"), 560, 610, { alpha: 1, size: NOTE });
      outputs(t, judgments, assets, false, false);
    }
    if (shot(t, assets, actions)) {
      readings(t, 1);
      nameText(word("scenes.f01.scene.18"), 560, 610, { alpha: 1, size: NOTE });
      outputs(t, assets, actions, true, false);
    }
    if (shot(t, actions, explained)) outputs(t, actions, explained, true, true);
    if (shot(t, explained, edge(7))) qualities(t);
  } else {
    if (shot(t, signals, explained)) {
      readings(t, arrive(t, signals));
      nameText(word("scenes.f01.scene.18"), 560, 610, {
        alpha: arrive(t, signals),
        size: NOTE,
      });
    }
    if (shot(t, explained, judgments)) qualities(t);
    if (shot(t, judgments, assets)) outputs(t, judgments, assets, false, false);
    if (shot(t, assets, actions)) outputs(t, assets, actions, true, false);
    if (shot(t, actions, edge(7))) outputs(t, actions, edge(7), true, true);
  }
  /* S7 · 《数据部门工作指南》帮助部门分清事实、责任、行动和证据这四者。 The guidelines' text, then each thing. */
  if (shot(t, shots[7].from, facts)) {
    const a = arrive(t, shots[7].from),
      x0 = 420,
      w = 1080,
      shares = [1, 1, 0.92, 0.74, 0.88, 1, 0.62];
    stroke(
      () => {
        shares.forEach((share, i) => {
          const y = 330 + i * 58;
          ctx.moveTo(x0, y);
          ctx.lineTo(x0 + w * share, y);
        });
      },
      { color: P.ink, width: 22, alpha: a },
    );
    nameText(
      word("framing.titles.01"),
      960,
      740,
      {
        alpha: arrive(t, guidelines),
      },
    );
  }
  // The four stand in a row from their words to the sentence's cut: facts, responsibility, action, evidence.
  if (shot(t, facts, edge(8))) {
    const xs = [420, 780, 1140, 1500];
    factMark(xs[0], 480, { alpha: arrive(t, facts), size: 1.3 });
    nameText(word("scenes.f01.scene.19"), xs[0], 590, {
      color: P.evidence,
      alpha: arrive(t, facts),
      set: "four",
    });
    personMark(xs[1], 480, {
      color: P.authority,
      alpha: arrive(t, responsibility),
      size: 1.3,
    });
    nameText(word("scenes.f01.scene.20"), xs[1], 590, {
      color: P.authority,
      alpha: arrive(t, responsibility),
      set: "four",
    });
    const actIn = arrive(t, action);
    line(xs[2] - 150, 480, xs[2] + 150, 480, {
      color: P.muted,
      width: 6,
      alpha: actIn,
      cap: "butt",
    });
    nameText(word("scenes.f01.scene.21"), xs[2], 590, { color: P.muted, alpha: actIn, set: "four" });
    recordMark(xs[3] - 45, 422, 90, 116, { alpha: arrive(t, evidence) });
    nameText(word("scenes.f01.scene.22"), xs[3], 590, {
      color: P.evidence,
      alpha: arrive(t, evidence),
      set: "four",
    });
  }
};

/* The opening's signature, drawn outside every scene as the cover's and the credits' are (playback.js), so a check
 * that weighs a scene's marks does not weigh it; it leaves as the voice begins. */
scenes["01"].outside = function (s, t) {
  const title = stageOut(t, voiceCut(s));
  if (title > 0) titleSignature(title, title);
};
