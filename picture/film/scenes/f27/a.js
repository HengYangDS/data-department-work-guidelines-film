/* 27.1 to 27.4 (grow.md:171-200 at DDWG v10.0.3): evidence is a record a second assessor can open; the guidelines list
 * nine kinds; leads are not evidence; the records this period's work left are of that kind (an extension,
 * derivation-2026-11-23.md:243). Every change stands on an anchor of the script; no stage has a frame (D-69). */

import {
  WEIGHT,
  arrive,
  opens,
  documentMark,
  extensionTag,
  force,
  gearMark,
  listArrive,
  personMark,
  recordMark,
  ruleRow,
  tableMark,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { box, dot, line, measure } from "../../drawing/strokes.js";
import { illustrative } from "../../framing/chapters.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "../../naming/terms.js";
import { LABEL, P } from "../../palette.js";
import { L, en } from "../../timeline.js";
import { at } from "../../timing/anchors.js";
import { thoughtStart } from "../../timing/pauses.js";
import { early, turning } from "../f26/marks.js";

/* Each member's time: the start of its words. */
const ids = (s, names) => names.map((v) => at(s, v));
const widest = (vs, size = LABEL) => Math.max(...vs.flat().map((v) => measure(v, size)));

/* 27.1: evidence, a record (a ruled page, at the centre) that a second assessor opens (his way into it, from the right),
 * the first assessor at the left, each under his name. The stage stands lower and the first assessor carries a name
 * line's worth of mass at the left, so the settled state balances the second assessor's two-line name. */
export function evidenceStage(s, t, q) {
  if (q <= 0) return;
  const [evidence, record, second] = ids(s, ["evidence", "record", "second"]),
    lead = q * Math.max(opens(t, s), arrive(t, evidence)),
    // The English second assessor's name is one wide line (the fourth pass): the stage stands 60 px left of the Chinese.
    dx = L(0, -60);
  nameText(L("证据", "Evidence"), 960 + dx, 312, { alpha: lead });
  // The record is the evidence: it stands with the word; what it is, as it is said, under it.
  recordMark(880 + dx, 350, 160, 290, { alpha: lead, rows: 4 });
  const r = q * arrive(t, record);
  nameText(L("能够打开的记录", "A record"), 960 + dx, 684, { alpha: r, size: NOTE });
  const a = q * arrive(t, second);
  personMark(660 + dx, 490, { alpha: a * 0.62 });
  personMark(1260 + dx, 490, { alpha: a });
  nameText(L("第二位评定人", "A second assessor can open"), 1260 + dx, 560, { alpha: a, size: NOTE, valign: "top" });
  link(1226 + dx, 476, 1048 + dx, 476, { width: WEIGHT, alpha: q * arrive(t, Math.max(second, record)), draw: { t, at: Math.max(second, record) } });
}

/* 27.2: the guidelines' nine kinds of such record, a list page of nine rows at the centre (grow.md:173-179); the three
 * the narration names are written as they are said: the first over the page, by its first row; the second at the right
 * and the third at the left, each at its row's level and joined to it by a short line. A named row ends in a blue
 * point. */
/* 27.2's cut: on the count, 「九类」, in Chinese; in English on the thought's first word, since "The guidelines list"
 * comes before "nine kinds" and the evidence stage held over those words 1.09 s with no name of them (the round-1
 * check of the English review's EN-11 rule, 9 December). The page and its name come with the cut. */
export const kindsCut = (s) => (en ? thoughtStart(at(s, "nine")) : at(s, "nine"));
export function kindsStage(s, t, q) {
  if (q <= 0) return;
  const [, ...kinds] = ids(s, ["nine", "delegation-records", "states", "predictions"]),
    lead = q * arrive(t, kindsCut(s));
  // The list page drawn large (the first mark enlarged, the second pass), so the stage opens on a firm picture; its
  // nine rows stand with it from the count's words, so it never stands empty; a named row ends in a blue point on its
  // words.
  const page = { x: 790, y: 290, w: 340, h: 410 },
    rowY = (k) => page.y + 42 + k * 41;
  documentMark(page.x, page.y, page.w, page.h, { alpha: lead, rows: 0 });
  const [d, st, pr] = kinds.map((v) => q * arrive(t, v)),
    named = { 0: d, 1: st, 3: pr };
  for (let k = 0; k < 9; k++)
    line(page.x + 26, rowY(k), page.x + page.w - (k % 2 ? 76 : 50), rowY(k), { color: P.ink, width: WEIGHT, alpha: named[k] ?? lead });
  nameText(L("九类这样的记录", "Nine kinds of such record"), page.x + page.w / 2, page.y + page.h + 40, { alpha: lead });
  // The first, over the page.
  dot(page.x + page.w - 30, rowY(0), 6, { color: P.evidence, alpha: d });
  nameText(L("委托和验收记录", "Delegation and acceptance records"), page.x + page.w / 2, page.y - 36, { alpha: d, size: NOTE, set: "kinds" });
  // The second at the right, the fourth row's at the left.
  dot(page.x + page.w - 56, rowY(1), 6, { color: P.evidence, alpha: st });
  line(page.x + page.w + 14, rowY(1), page.x + page.w + 50, rowY(1), { color: P.line, width: WEIGHT, alpha: st });
  nameText(L("交付状态", "Delivery states"), page.x + page.w + 64, rowY(1), { align: "left", alpha: st, size: NOTE, set: "kinds" });
  dot(page.x + page.w - 56, rowY(3), 6, { color: P.evidence, alpha: pr });
  line(page.x - 14, rowY(3), page.x - 50, rowY(3), { color: P.line, width: WEIGHT, alpha: pr });
  nameText(L(["在结果出来之前", "记下的预测"], ["Predictions recorded", "before the result"]), page.x - 64, rowY(3), { align: "right", alpha: pr, size: NOTE, set: "kinds" });
}

/* 27.3: five leads, each a tile on its words (the last holds the narration's two kinds the member did not check),
 * gathered by one way to 「线索」 / "Leads"; and evidence, refused by its cross (as chapter 2's leads, 04.3). The
 * negated tile stands far from the cross. The tiles stand two by two and the fifth under them, each under 100 px
 * tall, so none is a frame; the way that gathers them, a spine at their left with a line under each row, stands whole
 * from the first lead's words down to the place of 「线索」 (the second pass: the mechanism the narration names shown
 * from the start, the first marks enlarged), so the stage covers its share of the band from its first words. */
export function leadsStage(s, t, q) {
  if (q <= 0) return;
  const items = ids(s, ["self", "titles", "demos", "tool-lists", "unchecked"]),
    [leads, notEvidence] = ids(s, ["leads", "not-evidence"]),
    lead = q * arrive(t, items[0]);
  const tiles = [
      L("自我描述", "Self-description"),
      L("头衔", "Titles"),
      L("演示", "Demonstrations"),
      L("工具清单", "Tool lists"),
      L(["成员没有核实的事实", "或智能体的输出"], ["Facts or Agent output", "the member did not check"]),
    ],
    w = Math.max(240, Math.max(...tiles.slice(0, 4).map((v) => widest([v], NOTE))) + 56),
    w5 = widest([tiles[4]], NOTE) + 56,
    h = 92,
    gap = 28,
    rows = [370, 482, 594],
    xs = [960 - (w + gap) / 2, 960 + (w + gap) / 2, 960 - (w + gap) / 2, 960 + (w + gap) / 2, 960],
    ys = [rows[0], rows[0], rows[1], rows[1], rows[2]],
    widths = [w, w, w, w, w5],
    left = 960 - w - gap / 2,
    spine = left - 24,
    end = 686;
  // The way: the spine and the first row's line from the first lead's words; each later row's line with its first
  // lead.
  line(spine, rows[0] - h / 2, spine, rows[0] + h / 2 + 10, { color: P.line, width: WEIGHT, alpha: lead });
  // The spine and the rows' lines are the way, not members of the list: they keep full ink once in (the members
  // step back to their second level as the next is said; the way does not).
  line(spine, rows[0] + h / 2 + 10, spine, end, { color: P.line, width: WEIGHT, alpha: lead });
  // Each row's line, from the spine under its tiles, stands with the row's first tile, which names it; the spine
  // with the first lead.
  // Each row's line runs from the spine under its row, ending at a different place in each row (the first row's
  // right edge, the second row's last tile's middle, the third row's tile's middle), so the three are not one repeated
  // shape whose members would each wait for a name of their own; each stands with its row's first lead.
  [
    [rows[0], left + 2 * w + gap, lead],
    [rows[1], xs[3], q * arrive(t, items[2] + 0.3)],
    [rows[2], 940, q * arrive(t, items[4] + 0.3)],
  ].forEach(([y, right, a]) => line(spine, y + h / 2 + 10, right, y + h / 2 + 10, { color: P.line, width: WEIGHT, alpha: a }));
  tiles.forEach((v, i) => {
    const a = q * listArrive(t, items, i);
    box(xs[i] - widths[i] / 2, ys[i] - h / 2, widths[i], h, { fill: P.row, stroke: P.line, width: WEIGHT, alpha: a });
    nameText(v, xs[i], ys[i], { alpha: a, size: NOTE, set: "leads" });
  });
  const l = q * arrive(t, leads);
  link(spine, end, L(904, 896), end, { width: WEIGHT, alpha: l, draw: { t, at: leads }, end: false });
  nameText(L("线索", "Leads"), 960, end, { alpha: l });
  // The refused word stands over 60 px below 「线索」 / "Leads", which its cross does not refuse.
  ruleRow(L("证据", "Evidence"), 960, 776, q * arrive(t, notEvidence), { kind: "refused", size: LABEL });
}

/* 27.4: the records the researcher's work left this period, each a card on two rows, drawn as the chapters that made
 * it drew it, named on its words: the delegation (chapter 6, four parts, the stop strip in rust), the escalation
 * (chapter 7, four rows with their force bars), the decision record (chapter 7, a ruled record under the gold bracket
 * of a decision), the hypothesis written down in advance (chapter 4, a record and its time before the comparison's),
 * and the check with its trial run (chapter 9, the ingestion's flag on a changed row; the trial a turning gear). They
 * are records of that kind: a blue line under them all. The period's records are the film's own
 * (derivation-2026-11-23.md:243): one tag on the row. */
// Two rows, each built from its centre outward in the order the narration names them, so every partial state stands
// balanced: the delegation, the escalation and the decision record above; the hypothesis and the check below.
// The upper row 300 px apart and its cards 150 px square, so the upper row alone covers a tenth of the band; the rows
// at 300 and 540, the heading between them, and the line of that kind under the lower row with its name set in it,
// so the finished stage stands within 50 px of y 510 and the upper row alone within 12% of the frame.
// (English: the lower row's two cards 460 px apart, so the one-line name of the hypothesis and the check's name stand
// apart, the fourth pass.)
const SHELF_X = [960, 640, 1280, L(760, 720), L(1160, 1180)],
  SHELF_Y = [L(290, 270), L(290, 270), L(290, 270), L(540, 584), L(540, 584)],
  CARD = { w: 150, h: 140 };
export function shelfStage(s, t, q) {
  if (q <= 0) return;
  const [leftBy, such, ...cards] = ids(s, ["left-by", "such", "delegation", "escalation", "decision-record", "hypothesis", "check"]),
    lead = q * arrive(t, Math.min(cards[0], leftBy));
  illustrative(lead);
  nameText(L("研究员这一时期留下的", "All left by this period’s work"), 900, L(510, 500), { alpha: q * arrive(t, leftBy) });
  extensionTag(L(1060, 1152), L(510, 500), q * arrive(t, leftBy), "left");
  const names = [
    L("委托", "The delegation"),
    L("上报", "The escalation"),
    L("决定记录", "The decision record"),
    L("事先写下的假设", "Hypothesis written down in advance"),
    L("那项检查和它的试运行", "The check with its trial run"),
  ];
  // In Chinese the heading is said first: the cards of its clause (the upper row and the hypothesis) enter early in
  // it (`early`), one by one in the order said, so the stage does not stand on its heading alone; English says the
  // cards first and keeps their words.
  // English says the cards in one clause, one every 0.8 s: the hypothesis (the lower row's first card) enters early
  // in it (`early`, within the sync audit's lead), so the stage has both rows before its third second.
  const times = cards.map((when, i) =>
    en
      ? i === 3
        ? early(s, "hypothesis", { start: true })
        : when
      : i < 4
        ? early(s, ["delegation", "escalation", "decision-record", "hypothesis"][i], { start: true })
        : when,
  );
  cards.forEach((_, i) => {
    const when = times[i],
      a = q * arrive(t, when),
      x = SHELF_X[i] - CARD.w / 2,
      y = SHELF_Y[i],
      cx = SHELF_X[i];
    const ch = CARD.h;
    box(x, y, CARD.w, ch, { fill: P.row, stroke: P.ink, width: WEIGHT, alpha: a, radius: 6 });
    if (i === 0) {
      // The delegation card: four parts, the stop conditions behind a rust strip in the fourth.
      for (const k of [1, 2, 3]) line(x + 18, y + (ch * k) / 4, x + CARD.w - 18, y + (ch * k) / 4, { color: P.line, width: WEIGHT, alpha: a });
      box(x + 22, y + (ch * 3) / 4 + 10, 8, ch / 4 - 20, { fill: P.unknown, alpha: a, radius: 2 });
    } else if (i === 1) {
      // The escalation: four rows, each with its force bar: must, should, should, must.
      ["must", "should", "should", "must"].forEach((kind, k) => {
        const ry = y + 30 + k * 30;
        force(kind, x + 30, ry, 24, a);
        line(x + 50, ry, x + (k % 2 ? 104 : 124), ry, { color: P.ink, width: WEIGHT, alpha: a });
      });
    } else if (i === 2) {
      // The decision record: a gold bracket (a decision) over rows of what was recorded.
      line(x + 24, y + 34, x + CARD.w - 24, y + 34, { color: P.authority, width: WEIGHT, alpha: a });
      line(x + 24, y + 34, x + 24, y + 50, { color: P.authority, width: WEIGHT, alpha: a });
      line(x + CARD.w - 24, y + 34, x + CARD.w - 24, y + 50, { color: P.authority, width: WEIGHT, alpha: a });
      for (const k of [0, 1, 2]) line(x + 30, y + 72 + k * 26, x + (k % 2 ? 96 : 120), y + 72 + k * 26, { color: P.evidence, width: WEIGHT, alpha: a });
    } else if (i === 3) {
      // The hypothesis written in advance: rows of the record, and its time before the comparison's on a short line.
      for (const k of [0, 1]) line(x + 30, y + 40 + k * 30, x + (k ? 96 : 120), y + 40 + k * 30, { color: P.evidence, width: WEIGHT, alpha: a });
      line(x + 22, y + 116, x + CARD.w - 22, y + 116, { color: P.line, width: WEIGHT, alpha: a });
      line(x + 52, y + 102, x + 52, y + 130, { color: P.evidence, width: WEIGHT, alpha: a });
      line(x + 108, y + 102, x + 108, y + 130, { color: P.ink, width: WEIGHT, alpha: a });
    } else {
      // The check: a table whose changed row is flagged in rust; its trial run, a turning gear.
      tableMark(x + 24, y + 26, 70, 56, { alpha: a, rows: 2, cols: 2 });
      line(x + 30, y + 54, x + 88, y + 54, { color: P.unknown, width: WEIGHT, alpha: a });
      line(x + 108, y + 28, x + 108, y + 66, { color: P.unknown, width: WEIGHT, alpha: a });
      gearMark(cx, y + 108, 18, { alpha: a, turn: turning(t, when) });
    }
    nameText(names[i], cx, y + ch + 14, { alpha: a, size: NOTE, valign: "top" });
  });
  const k = q * arrive(t, such);
  const such_ = L("这样的记录", "Records of that kind"),
    half = measure(such_, LABEL) / 2 + 18,
    ly = L(784, 812);
  line(560, ly, 960 - half, ly, { color: P.evidence, width: WEIGHT, alpha: k });
  line(960 + half, ly, 1360, ly, { color: P.evidence, width: WEIGHT, alpha: k });
  nameText(such_, 960, ly, { alpha: k, color: P.evidence });
}
