/* 29 back to the backtest (charter.md:31-42, 157-159 at DDWG v10.0.3). The backtest as it now stands, narrowed and
 * accepted (an extension, as chapter 9 drew it); a task's three outcomes, drawn from the case as three marks, not
 * three reports; reasoning from evidence with the least structure, revised when the evidence changes, and old ways
 * not outranking new facts; rules serve judgment, and reading the guidelines or watching the film proves no
 * adoption: the work alone shows it. Every change stands on an anchor of the script; no stage has a frame (D-69). */

import {
  WEIGHT,
  arrive,
  backtestCard,
  balanceMark,
  documentMark,
  extensionTag,
  factMark,
  filmMark,
  force,
  gearMark,
  later,
  opens,
  personMark,
  tile,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { box, dot, line, measure } from "filmkit/drawing/strokes.js";
import { check, cross } from "../../drawing/symbols.js";
import { illustrative } from "../../framing/chapters.js";
import { beats } from "../../naming/lists.js";
import { nameText, wrapName } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { P } from "../../palette.js";
import { L } from "filmkit/timeline.js";
import { ats } from "../../timing/anchors.js";
import { stageIn, stageOut } from "filmkit/timing/stages.js";
import { turning } from "../f26/marks.js";
import { scenes } from "filmkit/scenes/registry.js";

/* The backtest as chapter 9 left it (24.6): its card dashed (the film's own), accepted (a gold tick), and its dates as a
 * band, covered in blue either side of the unproved ones in rust, placed by chapter 8's rule (the second half of the
 * corrected window, 35.4 to 58.5 % of the band). */
function acceptedCard(x, y, w, h, alpha, { band = true } = {}) {
  backtestCard(x, y, w, h, { alpha, name: 0, dashed: 1, rise: h - 80 });
  check(x + w - 46, y + 44, 34, { color: P.authority, alpha, width: WEIGHT });
  if (!band) return;
  const by = y + h + 22,
    a = x + w * 0.354,
    b = x + w * 0.585;
  line(x, by, a - 10, by, { color: P.evidence, width: WEIGHT * 2, alpha });
  line(a, by, b, by, { color: P.unknown, width: WEIGHT * 2, alpha });
  line(b + 10, by, x + w, by, { color: P.evidence, width: WEIGHT * 2, alpha });
}

/* 29.1 and 29.2: back to the backtest, as it now stands (the chapter's first stage, whole on its first word, at the
 * centre); a task should (the hollow bar) have three outcomes, each a mark from the case round it, under its name: the
 * problem resolved (the gold tick of acceptance, at the left), the judgment and its limits tested (a balance over the
 * covered and unproved dates, at the right), the system better able to catch the next occurrence (chapter 9's measure:
 * a turning gear on the ingestion's way, its rust flag, below); three outcomes, not three required reports (refused). */
const CARD = { x: 760, y: 340, w: 400, h: 280 },
  SYSTEM_X = 640;
function outcomesStage(s, t, q) {
  if (q <= 0) return;
  const [back, should, resolve, test, system] = ats(s, [
      "back",
      "should",
      "resolve",
      "test",
      "system",
    ]),
    lead = q * Math.max(opens(t, s), arrive(t, back));
  illustrative(lead);
  acceptedCard(CARD.x, CARD.y, CARD.w, CARD.h, lead);
  extensionTag(CARD.x + CARD.w, CARD.y - 46, lead);
  nameText(L("这份回测", "The backtest"), 960, 690, { alpha: lead });
  const r = q * arrive(t, resolve),
    j = q * arrive(t, test),
    m = q * arrive(t, system);
  check(520, 470, 44, { color: P.authority, alpha: r, draw: { t, at: resolve }, width: WEIGHT });
  // The should bar, on 「应当」 / "should", which the new sentence still says, stands 24 px before the first outcome's name,
  // the words it governs first: it stood before 「三种结果」 / "Three distinct outcomes", which went (v10.1.3).
  const resolveName = L("解决问题", "Resolve the problem");
  // The bar stands on the centre line of the name (which starts at 524): it stood at 547, about 10 px low for 17.7 s (the coordinator finding of 27 November, item 1).
  force("should", 520 - measure(resolveName, NOTE) / 2 - 24, 537, 30, q * arrive(t, should));
  // On the same baseline as 「检验判断及其限度」 / "The judgment and its limits" (524, valign top): they stood 10 px apart
  // (the Chinese reading of the 85ea26e9 preview, finding 6).
  nameText(resolveName, 520, 524, { alpha: r, size: NOTE, valign: "top" });
  balanceMark(1400, 456, { alpha: j });
  line(1350, 500, 1390, 500, { color: P.evidence, width: WEIGHT, alpha: j });
  line(1394, 500, 1416, 500, { color: P.unknown, width: WEIGHT, alpha: j });
  line(1420, 500, 1450, 500, { color: P.evidence, width: WEIGHT, alpha: j });
  nameText(L("检验判断及其限度", "The judgment and its limits"), 1400, 524, {
    alpha: j,
    size: NOTE,
    valign: "top",
  });
  // The gear and its flag at the left of their name, the name one line beside them (no break keeps the wrapping rule
  // inside no phrase: 「让工作体系下次」/「更能发现或应对」/「同类情况」 ends at 0.571, "Leave the system better able / to
  // recognize or handle / the next occurrence" holds its second line at 0.773). Centred under them it read as a second
  // caption (the 035j readers); beside them at x 850 the Chinese line held the mass 91 px right for 3 s.
  const gx = SYSTEM_X;
  line(gx - 50, 790, gx + 90, 790, { color: P.line, width: WEIGHT, alpha: m });
  gearMark(gx, 760, 20, { alpha: m, turn: turning(t, system) });
  line(gx + 60, 736, gx + 60, 786, { color: P.unknown, width: WEIGHT, alpha: m });
  box(gx + 60, 736, 30, 20, { fill: P.unknown, alpha: m, radius: 2 });
  nameText(
    L(
      "让工作体系下次更能发现或应对同类情况",
      "Leave the system better able to recognize or handle the next occurrence",
    ),
    gx + 120,
    766,
    {
      align: "left",
      alpha: m,
      size: NOTE,
    },
  );
  // 「三种结果」 / "Three distinct outcomes" and the refused 「三份必交的报告」 / "Three required reports" went with
  // their words (v10.1.3, the owner's D-74).
}

/* 29.3: reasoning should start from evidence (a fact's way to a balance, the hollow bar, across the middle); the least
 * structure a sound decision needs must be used (three joined points over the middle, the solid bar and its words at
 * their left), and revised when the evidence changes (a new fact joins it, the link it replaces steps back to 0.62 of
 * its ink); old approaches, tools and sunk costs (three muted tiles in a row below) do not outrank new facts: their way
 * on to a new fact, at the row's right, is refused.
 * Every mark arrives with its name. */
function reasonStage(s, t, q) {
  if (q <= 0) return;
  const [reason, minimum, revise, old, tools, sunk, outrank, newFacts] = ats(s, [
      "reason",
      "minimum",
      "revise",
      "old",
      "tools",
      "sunk",
      "outrank",
      "new-facts",
    ]),
    lead = q * arrive(t, reason);
  // The first pass's arrangement 65 px lower: the least structure over the heading, the heading over the way from
  // evidence to reasoning, so the heading still names the structure's lower right point (its column); the old ways'
  // row under the way, its refused way across to a new fact at the row's right (the second pass: one row instead of a
  // way down), so every state stands within rule 3.
  const Y = 570;
  factMark(560, Y, { alpha: lead });
  link(598, Y, 1300, Y, { width: WEIGHT, alpha: lead, draw: { t, at: reason } });
  balanceMark(1360, Y, { alpha: lead });
  const why = L("依据证据推理", "Start from evidence"),
    ww = measure(why);
  force("should", 960 - ww / 2 - 24, Y - 40, 30, lead);
  nameText(why, 960, Y - 40, { alpha: lead });
  // The least structure, over it, and its revision.
  const st = q * arrive(t, minimum),
    rv = q * arrive(t, revise),
    kept = 1 - 0.38 * arrive(t, revise);
  for (const [x, y] of [
    [960, 350],
    [910, 420],
    [1010, 420],
  ])
    dot(x, y, 10, { color: P.ink, alpha: st });
  line(960, 360, 912, 410, { color: P.ink, width: WEIGHT, alpha: st });
  line(960, 360, 1008, 410, { color: P.ink, width: WEIGHT, alpha: st * kept });
  // In English the shared setter breaks the phrase in its place, 300 px wide (the wrapping rule).
  const need = L(
      ["作出可靠决定", "所需的最少结构"],
      "The minimum structure a sound decision needs",
    ),
    needW = L(Infinity, 300),
    nw = Math.max(...wrapName(need, needW, NOTE).map((v) => measure(v, NOTE)));
  force("must", 870 - nw - 22, 386, 52, st);
  nameText(need, 870, 386, { align: "right", alpha: st, size: NOTE, width: needW });
  // English: its words on one line beside the fact (the fourth pass: they were two lines, the second one word), the
  // fact 10 px nearer the structure so the wider line keeps the state within 50 px of the centre.
  const fx = L(1110, 1100);
  factMark(fx, 360, { alpha: rv });
  line(fx - 34, 372, 1020, 414, { color: P.ink, width: WEIGHT, alpha: rv });
  nameText(L("证据变了", "When the evidence changes"), fx + 50, 360, {
    align: "left",
    alpha: rv,
    size: NOTE,
  });
  nameText(L("修正", "Revised"), 1050, 450, {
    align: "left",
    alpha: rv,
    size: NOTE,
    color: P.muted,
  });
  // Old approaches, tools and sunk costs, in a row under the way; their refused way across to a new fact at the
  // row's right.
  [
    [L("旧的做法", "Old approaches"), old],
    [L("工具", "Tools"), tools],
    [L("沉没成本", "Sunk costs"), sunk],
    // In English 200 px wide at their 230 px pitch, so they stand 26 px apart, not 6 (the English reading of the 0.35.0
    // preview, item 11).
  ].forEach(([v, when], i) =>
    tile(v, L(660, 640) + i * L(210, 230), 695, L(190, 200), q * arrive(t, when), {
      h: 50,
      size: NOTE,
      color: P.muted,
      set: "old",
    }),
  );
  // The row stands 40 px right of the evidence's ring, so its first name does not reach the ring (a ring the new
  // fact leaves unnamed would wait for that name: a seat).
  const o = q * arrive(t, outrank),
    f = q * arrive(t, newFacts);
  link(L(1189, 1204), 695, L(1330, 1350), 695, {
    width: WEIGHT,
    alpha: o,
    draw: { t, at: outrank },
  });
  cross(L(1258, 1282), 695, 26, { alpha: q * later(t, outrank, 0.3), width: WEIGHT });
  factMark(L(1370, 1390), 695, { alpha: f });
  nameText(L("压过新的事实", "Outrank new facts"), L(1258, 1282), 755, { alpha: f, size: NOTE });
}

/* 29.4, first: rules serve judgment (a page's way to a balance); the guidelines read whole (the eight pages' map, every
 * tile inked) and this film watched (the film's mark) both lead to adoption, and that way is refused. */
function readStage(s, t, q) {
  if (q <= 0) return;
  const [rules, reading, watching, proves] = ats(s, ["rules", "reading", "watching", "proves"]),
    lead = q * arrive(t, rules);
  documentMark(700, 290, 72, 92, { alpha: lead, rows: 3 });
  nameText(L("规则", "Rules"), 736, 412, { alpha: lead });
  link(790, 336, 1150, 336, { width: WEIGHT, alpha: lead, draw: { t, at: rules } });
  balanceMark(1210, 340, { alpha: lead });
  nameText(L("判断", "Judgment"), 1210, 412, { alpha: lead });
  // The guidelines read whole (the eight pages' map, every tile inked), at the left; this film watched, at the right;
  // their ways meet at adoption, under them, refused. The map stands 40 px nearer the centre than the second pass's, so
  // the state with the film's mark is within 90 px by the mass (the third pass); in Chinese 8 px further right still,
  // since the names turned muted and the map, its ink the same, held the state −90.9 px for six samples. The map's
  // name and the way from it to adoption are placed from the map's left edge, so they move with it.
  const r = q * arrive(t, reading),
    mapX = L(523, 515);
  for (let i = 0; i < 8; i++) {
    const x = mapX + (i % 4) * 62,
      y = 520 + Math.floor(i / 4) * 44;
    box(x, y, 52, 34, { fill: P.row, stroke: P.ink, width: WEIGHT, alpha: r, radius: 4 });
  }
  nameText(L("读过指南", "The guidelines"), mapX + 122, 640, { alpha: r, size: NOTE });
  const w = q * arrive(t, watching);
  filmMark(1360, 560, { alpha: w });
  nameText(L("看过这部影片", "Watching this film"), 1360, 640, { alpha: w, size: NOTE });
  const p = q * arrive(t, proves);
  link(mapX + 225, 560, 940, 700, {
    width: WEIGHT,
    alpha: p,
    draw: { t, at: proves },
    route: "hv",
  });
  link(1320, 560, 980, 700, { width: WEIGHT, alpha: p, draw: { t, at: proves }, route: "hv" });
  cross(960, 720, 26, { alpha: q * later(t, proves, 0.3), width: WEIGHT });
  nameText(L("证明已经采用", "Adoption"), 960, 770, { alpha: p });
}

/* 29.4, last: adoption is shown only through real work: the work alone, the researcher and the backtest as it stands,
 * its way up to adoption. The film ends on it. */
function workStage(s, t, q) {
  if (q <= 0) return;
  const [adoption, realWork] = ats(s, ["adoption", "real-work"]),
    lead = q * arrive(t, adoption),
    w = q * arrive(t, realWork);
  illustrative(lead);
  nameText(L("采用", "Adoption"), 980, 290, { alpha: lead });
  personMark(680, 500, { alpha: lead });
  acceptedCard(800, 380, 400, 230, lead, { band: false });
  // Its way up from the backtest to adoption (the third pass: the sheet says it, the second pass's picture did not draw
  // it; the Chinese reader of the 0.34.0 preview, finding 5).
  link(980, 380, 980, 324, { width: WEIGHT, alpha: lead, draw: { t, at: adoption } });
  extensionTag(1240, 344, lead);
  nameText(L("真实的工作", "Real work"), 980, 690, { alpha: w });
  beats(t, 1000, 495, 150, [realWork], { alpha: w });
}

scenes["29"] = function (s, t) {
  const [reason, rules, adoption] = ats(s, ["reason", "rules", "adoption"]);
  outcomesStage(s, t, stageOut(t, reason));
  reasonStage(s, t, stageIn(t, reason) * stageOut(t, rules));
  readStage(s, t, stageIn(t, rules) * stageOut(t, adoption));
  workStage(s, t, stageIn(t, adoption));
};
