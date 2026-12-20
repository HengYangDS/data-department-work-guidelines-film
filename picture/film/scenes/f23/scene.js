/* 23 why it was not caught in time (decide.md:115-124; evolve.md:65-76). The rerun still awaits verification; the
 * researcher asks why the deliveries of that period were not archived and why the vendor's revision went unnoticed. A
 * failure is explained twice, by its direct cause and by the gap in the system; here the vendor changed historical
 * values, no delivery of that period was archived and no check flagged a change to history. Containment, direct repair
 * and prevention of recurrence are distinct layers; the first two alone are no systemic fix; prevention takes the
 * lightest measure sufficient for the risk and improves an existing asset before creating another. The researcher's
 * measure goes into the existing ingestion, with an owner and a review date (an extension). Every change stands on an
 * anchor of the script. This is the skeleton: four stages and their cuts, drawn in as each stage is written. */

import {
  WEIGHT,
  arrive,
  backtestCard,
  builtLabel,
  builtNote,
  completes,
  documentMark,
  extensionTag,
  force,
  gearMark,
  later,
  neededRing,
  opens,
  personMark,
  recordMark,
  saidAt,
  tableMark,
  tile,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { box, labelSize, line, measure } from "filmkit/drawing/strokes.js";
import { cross } from "../../drawing/symbols.js";
import { illustrative } from "../../framing/chapters.js";
import { listLevel } from "../../naming/lists.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { at } from "../../timing/anchors.js";
import { cue } from "../../timing/cues.js";
import { stageIn, stageOut } from "filmkit/timing/stages.js";
import { scenes } from "filmkit/scenes/registry.js";

const ids = (s, names) => names.map((v) => at(s, v));
/* Build-up pass (26 November): an entrance moved to the first word that starts at most `lead` s before `own`, the
 * entrance's own words, and never before `floor`, a word of the same thought. The sync audit's limit is 1.5 s. */
const soon = (s, own, floor, lead = 1.3) => {
  const from = Math.max(floor, own - lead);
  return s.words.find((w) => w.start >= from - 1e-6)?.start ?? own;
};
/* 23.1: the rerun still awaits verification (its checks have not passed: a rust edge); the researcher asks two things,
 * each an open place on its own row (an answer needed and not held, design.md §1): why the deliveries of that period
 * were not archived, and why the vendor's revision was not detected in time. Each name arrives on its words; the
 * chapter's first stage stands whole from its first word. */
/* D-69: the rerun stands in the middle from the chapter's first word, its state under it, so the stage is balanced
 * before the researcher arrives; he stands under them and his two questions open to either side of him, the first to
 * his left, the second to his right, so the row grows from the middle. */
const ASK = { x: 960, card: 220, w: 560, h: 240, person: 696 };
function askStage(s, t, q) {
  if (q <= 0) return;
  const [rerun, awaiting, researcher, deliveries, notArchived, revision, notDetected] = ids(s, [
      "rerun",
      "awaiting",
      "researcher",
      "deliveries",
      "not-archived",
      "revision",
      "not-detected",
    ]),
    lead = q * Math.max(opens(t, s), arrive(t, rerun));
  illustrative(lead);
  // The rerun and its state.
  backtestCard(ASK.x - ASK.w / 2, ASK.card, ASK.w, ASK.h, { alpha: lead, name: 0, rise: 150 });
  nameText(L("重新运行的回测", "The rerun"), ASK.x, ASK.card + ASK.h + 32, {
    alpha: q * arrive(t, rerun),
  });
  const state = q * arrive(t, awaiting);
  link(ASK.x, ASK.card + ASK.h + 60, ASK.x, ASK.card + ASK.h + 84, {
    width: WEIGHT,
    alpha: state,
    draw: { t, at: awaiting },
    end: false,
  });
  tile(L("等待核验", "Awaiting verification"), ASK.x, ASK.card + ASK.h + 116, 360, state, {
    edge: P.unknown,
    set: "state",
  });
  // The researcher and the two questions, one to each side.
  const r = q * arrive(t, researcher);
  personMark(ASK.x, ASK.person, { alpha: r });
  nameText(L("研究员", "The researcher"), ASK.x, ASK.person + 64, { alpha: r });
  [
    [
      deliveries,
      notArchived,
      L("那段时间的交付", "The deliveries of that period"),
      L("没有存档", "were not archived"),
    ],
    [
      revision,
      notDetected,
      L("供应商的修订", "The vendor’s revision"),
      L("没有被及时发现", "was not detected in time"),
    ],
  ].forEach(([name, note, v, n], i) => {
    const side = i ? 1 : -1,
      y = ASK.person,
      align = i ? "left" : "right",
      a = q * arrive(t, name);
    link(ASK.x + side * 36, y, ASK.x + side * 174, y, {
      width: WEIGHT,
      alpha: a,
      draw: { t, at: name },
      end: false,
    });
    neededRing(ASK.x + side * 200, y, { alpha: a });
    nameText(v, ASK.x + side * 244, y - 18, { align, alpha: a, set: "asked" });
    nameText(n, ASK.x + side * 244, y + 22, {
      align,
      alpha: q * arrive(t, note),
      size: NOTE,
      color: P.muted,
    });
  });
  // The researcher's questions are the film's (derivation-2026-11-23.md:239): one tag on them, from the first, at the
  // top right of their row.
  extensionTag(L(1400, 1580), ASK.person - 76, q * arrive(t, deliveries));
}

/* 23.2 and 23.3: a failure is explained twice, by its direct cause and by the gap in the system. The failure, a tile
 * with a rust edge, branches to the two: the direct cause, here the vendor's change to historical values, a data
 * table with one row struck in rust; and the existing system, which did not prevent or detect it in time, here the
 * period's deliveries and a check, each an open place (a thing needed and not held, design.md §1). What to preserve,
 * reproduce and recheck is the guidelines' own, a pointer. No cross: nothing here is refused. */
/* D-69: the failure stands at the foot of the stage, centred, with the way up from it to the two explanations that
 * hang from one bar across the top, so the stage is balanced from its first word: the direct cause at the left, the
 * gap in the system at the right. 「必须既讲」 stands to the failure's right and the pointer to its left. */
const WHY = { bar: 300, left: L(500, 480), right: 1440, fy: L(680, 710), gap: 480, name: 594 };
function explainStage(s, t, q) {
  if (q <= 0) return;
  const [failure, explain, directCause, systemGap, changed, missed, noArchive, noCheck] = ids(s, [
      "failure",
      "explain",
      "direct-cause",
      "system-gap",
      "changed",
      "missed",
      "no-archive",
      "no-check",
    ]),
    // Chinese says what to preserve and where it is (「保留症状、复现和复查的要求，见原文」); English, since the round-1
    // sheet, says neither, so its pointer and page take 23.2's own last words, "must be explained".
    [preserve, inGuidelines] = en ? [explain, null] : ids(s, ["preserve", "in-guidelines"]),
    lead = q * arrive(t, failure),
    // The failure's kinds on one line in Chinese and three in English, in a box under 60,000 px² (with its stroke), so
    // it is not read as a container to fill.
    w = L(620, 420),
    h = L(64, 136),
    fl = 960 - w / 2,
    fr = 960 + w / 2;
  // The failure, its kinds joining the tile as each is said.
  box(fl, WHY.fy - h / 2, w, h, {
    fill: P.row,
    stroke: P.unknown,
    width: WEIGHT,
    alpha: lead,
    radius: 8,
  });
  builtNote(
    t,
    s,
    [
      "failure",
      L(
        ["事故、", "异常、", "延迟、", "质量问题", "或反复的争议"],
        ["An incident, ", "anomaly, ", "delay, ", "quality problem ", "or recurring dispute"],
      ),
    ],
    960,
    WHY.fy,
    // Each part joins on its own words in both editions (035t: the English lines joined whole on their first words, so
    // "anomaly," stood 0.44 s and "quality problem" 0.40 s before them).
    {
      align: "center",
      centred: L(false, true),
      wholeLines: false,
      valign: "middle",
      width: L(Infinity, 380),
      size: LABEL,
      alpha: q,
    },
  );
  // The way up from the failure to the bar the two explanations hang from.
  link(960, WHY.fy - h / 2, 960, WHY.bar, {
    width: WEIGHT,
    alpha: lead,
    draw: { t, at: failure },
    end: false,
  });
  line(WHY.left, WHY.bar, WHY.right, WHY.bar, { color: P.line, width: WEIGHT, alpha: lead });
  // What must be explained of it, at its right.
  // Reading of 26 November (finding 4): in Chinese 「必须既讲」 stands at the box's right a little under its foot, 100 px
  // under the archive's name; in English it stays at the box's right, under its centre.
  const must = q * arrive(t, explain),
    mustName = L("必须既讲", "Must be explained"),
    my = WHY.fy + L(h / 2 + 28, 40),
    mx = fr + 54;
  force("must", mx - 24, my, 36, must);
  // In ink, as every must line of the film stands (second pass of 27 November; the Chinese reading of the 0.35.0
  // preview: this one, 24.9's two and 25.9's stood muted).
  nameText(mustName, mx, my, { align: "left", alpha: must, size: NOTE });
  const a = q * arrive(t, directCause),
    b = q * arrive(t, systemGap);
  link(WHY.left, WHY.bar, WHY.left, WHY.bar + 26, {
    width: WEIGHT,
    alpha: a,
    draw: { t, at: directCause },
    end: false,
  });
  nameText(L("直接原因", "The direct cause"), WHY.left, WHY.bar + 56, { alpha: a, set: "lanes" });
  link(WHY.right, WHY.bar, WHY.right, WHY.bar + 26, {
    width: WEIGHT,
    alpha: b,
    draw: { t, at: systemGap },
    end: false,
  });
  nameText(L("现有体系", "The existing system"), WHY.right, WHY.bar + 56, {
    alpha: b,
    set: "lanes",
  });
  // In English its second line joins on its own words (pass 041e: with "The existing system" it stood 1.8 s before
  // them, over the film's lead of 1.5 s within a clause).
  builtLabel(
    t,
    L(["没能及时防止或发现"], ["did not prevent", "or detect it in time"]),
    [systemGap, ...(en ? [saidAt(s, "system-gap", "or detect it in time")] : [])],
    WHY.right,
    WHY.bar + L(96, 110),
    { alpha: q, size: NOTE, color: P.muted },
  );
  // The direct cause: the vendor's table, one row changed.
  const c = q * arrive(t, changed);
  illustrative(c);
  link(WHY.left, WHY.bar + 88, WHY.left, WHY.bar + 110, {
    width: WEIGHT,
    alpha: c,
    draw: { t, at: changed },
    end: false,
  });
  tableMark(WHY.left - 60, WHY.bar + 114, 120, 84, { alpha: c });
  line(WHY.left - 48, WHY.bar + 156, WHY.left + 48, WHY.bar + 156, {
    color: P.unknown,
    width: WEIGHT,
    alpha: q * later(t, changed, 0.6),
  });
  nameText(
    L("供应商改动了历史数值", ["The vendor’s change", "to historical values"]),
    WHY.left,
    WHY.bar + L(238, 246),
    { alpha: c },
  );
  // The gap in the system: the period's deliveries, an archive and a check, each needed and not held.
  // Moved: the gap's way and its row enter on the first word at most 1.4 s before 「体系没能发现」 / "the system missed
  // it", in the same thought, so the stage does not lean on the direct cause's table for two seconds (in English since
  // the rendered frames of 26 November read −103 px for 2.0 s there).
  const mAt = soon(s, missed, changed, 1.4),
    m = q * arrive(t, mAt),
    d = q * arrive(t, noArchive),
    r = q * later(t, noArchive, 0.7),
    k = q * arrive(t, noCheck),
    // In English the deliveries stand 85 px further left (second pass of 27 November), so "That period's deliveries"
    // stands on one line (304 px; no two-line break of it keeps the wrapping rule) apart from "Archive" by the film's
    // faces and by the engine's estimate (the derived rest check).
    // In Chinese the deliveries 8 px further left, so 「那段时间的交付」 and 「存档」 stand 1.5 em and more apart (pass
    // 041e: 39 px, 1.34 em, under 0.41.0's row floor).
    xs = [L(1262, 1185), 1440, 1590];
  link(WHY.right, WHY.bar + L(132, 154), WHY.right, WHY.gap, {
    width: WEIGHT,
    alpha: m,
    draw: { t, at: mAt },
    end: false,
  });
  line(xs[0], WHY.gap, xs[2], WHY.gap, { color: P.line, width: WEIGHT, alpha: m });
  line(xs[0], WHY.gap, xs[0], WHY.gap + 22, { color: P.line, width: WEIGHT, alpha: d });
  documentMark(xs[0] - 38, WHY.gap + 32, 52, 66, { alpha: d, rows: 2 });
  documentMark(xs[0] - 14, WHY.gap + 24, 52, 66, { alpha: d, rows: 2 });
  nameText(L("那段时间的交付", "That period’s deliveries"), xs[0], WHY.name, {
    alpha: d,
    valign: "top",
  });
  line(xs[1], WHY.gap, xs[1], WHY.gap + 30, { color: P.line, width: WEIGHT, alpha: r });
  neededRing(xs[1], WHY.gap + 56, { alpha: r });
  nameText(L("存档", "Archive"), xs[1], WHY.name, { alpha: r, valign: "top" });
  line(xs[2], WHY.gap, xs[2], WHY.gap + 30, { color: P.line, width: WEIGHT, alpha: k });
  neededRing(xs[2], WHY.gap + 56, { alpha: k });
  nameText(L("检查", "Check"), xs[2], WHY.name, { alpha: k, valign: "top" });
  // That no delivery of that period was archived is the film's (derivation-2026-11-23.md:237, 239): one tag on the gap.
  extensionTag(1290, WHY.gap - 40, d);
  // Reading of 26 November (finding 4): the check's alert centred under 「检查」 / "Check", in two lines (three in English,
  // 16 px lower, so its first line is not in one row with "What to preserve," and judged against its case), one em under the
  // names' row, so it is read as the check's and not the archive's.
  nameText(L("历史数值被改动时提示", "flagged a change to history"), xs[2], WHY.name + L(56, 72), {
    valign: "top",
    alpha: q * later(t, noCheck, 0.5),
    size: NOTE,
    color: P.muted,
  });
  // What to preserve, reproduce and recheck is the guidelines' own: a pointer at the failure's left.
  const pv = q * arrive(t, preserve),
    // In English the page follows the pointer within the thought, whole before its last word ends.
    gd = q * (en ? completes(t, explain, 0.25) : arrive(t, inGuidelines)),
    pr = fl - 30,
    guide = L("见原文", "Analysis and Decisions");
  nameText(
    L("保留症状、复现和复查的要求", "What to preserve, reproduce and recheck"),
    pr,
    WHY.fy - 6,
    { align: "right", valign: "bottom", alpha: pv, size: NOTE, color: P.muted },
  );
  documentMark(pr - measure(guide, NOTE) - 46, WHY.fy + 10, 30, 40, { alpha: gd, rows: 2 });
  nameText(guide, pr, WHY.fy + 30, { align: "right", alpha: gd, size: NOTE });
}

/* 23.4: containment, direct repair and prevention of recurrence as three bands (design.md §2, row 9), each named on its
 * words, the should bar as "should be distinct layers" is said; the first two alone, a bracket over them, and their way
 * to a systemic fix refused (the cross on 「系统性的修复」 / "Systemic fix", words without a negation). Prevention takes
 * the lightest measure sufficient for the risk (must), and an existing asset improved or linked before another is
 * created (must): two tiles in that order, the existing one in ink, the new one in line, the later of the two. */
/* D-69: the three bands stand in the middle, wide enough to fill a tenth of the band from their third word, 「应当分三层」
 * over them; the first two's line and name stand at their right, and the refused way runs from that line down to the
 * systemic fix under band 3's right end; prevention's way leaves band 3's left end down to its name (in Chinese under
 * band 3's left end, reaching out to its left); the existing asset and the new one stand as one row under all, so each state stands centred as it builds. */
const BAND = { x: 670, w: 500, h: 92, y: [330, 436, 542] };
function layersStage(s, t, q) {
  if (q <= 0) return;
  const [layers, firstTwo, systemic, prevent2, must, lightest, existing, created] = ids(s, [
      "three-layers",
      "first-two",
      "systemic",
      "prevent-2",
      "must",
      "lightest",
      "existing",
      "new",
    ]),
    bands = ids(s, ["contain", "repair", "prevent"]),
    right = BAND.x + BAND.w,
    foot = BAND.y[2] + BAND.h;
  [
    L("控制影响", "Containment"),
    L("直接修复", "Direct repair"),
    L("防止复发", "Prevention of recurrence"),
  ].forEach((name, i) => {
    const a = q * arrive(t, bands[i]);
    tile(name, BAND.x + BAND.w / 2, BAND.y[i] + BAND.h / 2, BAND.w, a * listLevel(t, bands, i), {
      edge: i === 2 ? P.ink : P.line,
      h: BAND.h,
      set: "layers",
    });
  });
  const should = q * arrive(t, layers);
  force("should", BAND.x - 30, (BAND.y[0] + foot) / 2, foot - BAND.y[0], should);
  nameText(L("应当分三层", "Should be distinct layers"), BAND.x + BAND.w / 2, BAND.y[0] - 30, {
    alpha: should,
    size: NOTE,
    color: P.muted,
  });
  // The first two alone, and their way to a systemic fix refused.
  const two = q * arrive(t, firstTwo),
    sys = q * arrive(t, systemic),
    bx = right + 24,
    low = BAND.y[1] + BAND.h - 10,
    sx = 1250,
    sy = foot + L(56, 50);
  line(bx, BAND.y[0] + 10, bx, low, { color: P.line, width: WEIGHT, alpha: two });
  // In English one line over the line's top, on the row of the should bar's words and ending over the systemic fix's
  // right edge (the 0.35.0 brief, item 21: "The first / two alone" broke the phrase). At the line's right, as Chinese
  // stands, the one line ran the stage's box 71.7 px right of the middle for the 9.4 s it stands, and no two-line break
  // of it keeps the wrapping rule (1.000/0.443 and 0.797/1.000 as tried).
  nameText(L("只做前两层", "The first two alone"), L(bx + 26, sx + 100), BAND.y[0] + L(4, -30), {
    align: L("left", "right"),
    alpha: two,
    size: NOTE,
  });
  // Reading of 26 November (finding 2): the systemic fix stands under band 3's right corner, out to its right; the way
  // leaves the line's foot across to it, then down, 80 px clear of band 3, and the cross stands on the way down, 69 px
  // from band 3's edge and nearer the tile than any band, with no name within 60 px (the crosses test: this cross
  // refuses the way, not a name).
  link(bx, low, sx, sy - 34, { route: "hv", width: WEIGHT, alpha: sys, draw: { t, at: systemic } });
  cross(sx, sy - 90, 22, { alpha: q * later(t, systemic, 0.4), width: WEIGHT });
  tile(L("系统性的修复", "Systemic fix"), sx, sy, 200, sys, { edge: P.ink, set: "fix" });
  // Prevention: the lightest sufficient measure, from band 3's left end down to its name.
  const p = q * arrive(t, prevent2),
    light = q * arrive(t, lightest),
    mustA = q * arrive(t, must),
    // In Chinese one line under band 3, as English stands (second pass of 27 November): 「足以应对风险的最轻措施」 has no
    // break that keeps the wrapping rule, and at band 3's left, on one line, it leaned the stage 97 px left.
    lightName = L("足以应对风险的最轻措施", ["The lightest measure", "sufficient for the risk"]),
    px = BAND.x + 30;
  // The way runs down from band 3 and turns in to its must bar, so it ends at what it names (second pass of 27
  // November; the English reading of the 0.35.0 preview: it stopped 20 px over the name, a loose stub).
  link(px, foot, px + 16, sy, {
    route: "vh",
    width: WEIGHT,
    alpha: p,
    draw: { t, at: prevent2 },
    end: false,
  });
  force("must", px + 24, sy, L(36, 72), mustA);
  nameText(lightName, px + 48, sy, { align: "left", alpha: light });
  // An existing asset improved or linked before another is created: one row under all.
  const e = q * arrive(t, existing),
    n = q * arrive(t, created),
    ry = sy + L(100, 96);
  if (L(true, false)) {
    force("must", 576, ry, 36, e);
    tile("先改进或链接现有的资产", 770, ry, 340, e, { edge: P.ink, set: "assets" });
    link(944, ry, 1010, ry, { width: WEIGHT, alpha: n, draw: { t, at: created } });
    tile("再考虑新建", 1150, ry, 260, n, { set: "assets" });
  } else {
    // "before another is created." is a whole English caption cue, so the English is one name over it and the cue
    // before, broken so that no line is a cue: "An existing asset must be improved / or linked before another is
    // created". It keeps "before" (reading-ch9.md findings 7e and 8). Each part joins on its own words (035t: joined
    // whole on "or", "before another is created" stood 0.40 s before its words).
    const parts = [
        "An existing asset must be improved ",
        "or linked ",
        "before another is created",
      ],
      wide = Math.max(measure(parts[0], NOTE), measure(parts[1] + parts[2], NOTE)) + 2,
      cx = 900,
      left = cx - (wide + 60) / 2;
    force("must", left - 24, ry, 36, e);
    box(left, ry - 48, wide + 60, 96, {
      fill: P.row,
      stroke: P.ink,
      width: WEIGHT,
      alpha: e,
      radius: 8,
    });
    builtNote(
      t,
      s,
      [
        ["existing", parts.slice(0, 2)],
        ["new", parts.slice(2)],
      ],
      cx,
      ry,
      { centred: true, wholeLines: false, valign: "middle", width: wide, alpha: q, set: "assets" },
    );
  }
}

/* 23.5 and 23.6: the researcher's measure (an extension, derivation-2026-11-23.md:239), in the existing ingestion: a
 * line of deliveries entering it; at each delivery the ingestion keeps the snapshot with its availability time (a ruled
 * record with a blue tick) and flags any change to historical values (a rust flag on the row that changed). Under the
 * measure, its owner (a person) and its review date (a tick on a time line), each on its words. */
/* D-69: the measure is a gear on the ingestion's way in the middle of the stage, its name over it; the way's name
 * stands over its start at the left, and the deliveries move along it past the measure, as before; the snapshot hangs
 * under the way at the left and the flagged change stands over it at the right; the owner stands under the gear and
 * the review date at the owner's left. */
const FLOW_Y = 520;
function measureStage(s, t, q) {
  if (q <= 0) return;
  const [measure, ingestion, snapshot, availability, changedValues, flag, owner, review] = ids(s, [
      "measure",
      "ingestion",
      "snapshot",
      "availability",
      "changed-values",
      "flag",
      "owner",
      "review",
    ]),
    lead = q * arrive(t, measure);
  illustrative(lead);
  // The measure: a gear, the researcher's own act, named on its words with the extension tag.
  gearMark(960, FLOW_Y, 50, { alpha: lead });
  nameText(L("研究员选的措施", "The researcher’s measure"), 960, FLOW_Y - 96, { alpha: lead });
  // The tag 7 px lower than before, so that, lifted 12 px by the component, it keeps 10 px from 「历史数值一旦被改动」 /
  // "Any change to historical values" above it and from the measure's name below.
  extensionTag(L(1150, 1040), FLOW_Y - 139, lead);
  // The existing ingestion: a long way the deliveries move along, through the measure.
  const ing = q * arrive(t, ingestion);
  link(500, FLOW_Y, 904, FLOW_Y, {
    width: WEIGHT,
    alpha: ing,
    draw: { t, at: ingestion },
    end: false,
  });
  link(1016, FLOW_Y, 1500, FLOW_Y, { width: WEIGHT, alpha: ing, draw: { t, at: ingestion } });
  // Named over the way's start, so the way is named while it draws. Since the round-1 sheet the name says whose
  // ingestion it is, on its own first words (「研究部」 is said before the anchor's 「现有的」); in two lines in both
  // editions, broken at the phrase, its last line where one line stood, so it keeps clear of the measure's name beside
  // it: in one line the Chinese name ended 11 px before that name on the same baseline, and the two read as one run in
  // the reverse of the spoken order (round 4 of the December edition's review, N24).
  nameText(
    L(["研究部现有的", "数据接入流程"], ["The research team’s", "existing ingestion"]),
    420,
    FLOW_Y - 96 + labelSize(LABEL) / 2,
    {
      align: "left",
      valign: "bottom",
      alpha:
        q * arrive(t, cue(s, "研究部现有的数据接入流程", "the research team’s existing ingestion")),
    },
  );
  [L(1170, 1110), L(1250, 1190)].forEach((x, i) =>
    documentMark(x - 26, FLOW_Y - 34, 52, 68, {
      alpha: q * later(t, ingestion, 0.3 + 0.25 * i),
      rows: 2,
    }),
  );
  // What it keeps at each delivery: the snapshot and its availability time.
  const k = q * arrive(t, snapshot),
    av = q * arrive(t, availability),
    // Chinese: the record 120 px further right, under the way's left segment's end, so the cluster is centred in
    // its own column (the audit of 11 December: at 700 the snapshot and the availability time held the lit mass
    // 128 px left of x 960 for 1.75 s, 1180.75 to 1182.50). English stands where it stood; its table enters early
    // enough to take the weight.
    sx = L(820, 760);
  link(sx, FLOW_Y + 4, sx, FLOW_Y + 56, {
    width: WEIGHT,
    alpha: k,
    draw: { t, at: snapshot },
    end: false,
  });
  recordMark(sx - 48, FLOW_Y + 60, 96, 110, { alpha: k });
  nameText(L("快照", "Snapshot"), sx, FLOW_Y + 212, { alpha: k });
  // Chinese: the availability time is the record's own field, its name under the snapshot's; at the record's left
  // the label was the farthest ink left of x 960. English keeps the tick and the name at the record's left.
  if (L(true, false))
    nameText(L("可得时间", ""), sx, FLOW_Y + 252, { alpha: av, color: P.evidence });
  else {
    line(sx - 80, FLOW_Y + 120, sx - 80, FLOW_Y + 160, {
      color: P.evidence,
      width: WEIGHT,
      alpha: av,
    });
    nameText(L("", "Availability time"), sx - 104, FLOW_Y + 140, {
      align: "right",
      alpha: av,
      color: P.evidence,
    });
  }
  // What it flags: a change to historical values, over the way.
  // Moved, in English: the table of historical values and its name enter on the first word at most 1.0 s before their
  // words, in the same clause, so the stage keeps a right-hand mass while the availability time is said.
  // 1.7 s before its words since the English audit of 9 December: at 1.0 s the snapshot and the availability time stood
  // alone at the left for 2.0 s, the lit mass 128 px left of x 960 (rule 3 as this release's engine applies it); 1.7 s
  // keeps the table in the same clause and inside the sync audit's 1.5 s lead of legible ink.
  const chAt = L(changedValues, soon(s, changedValues, availability, 1.55)),
    ch = q * arrive(t, chAt),
    // The flag 0.9 s ahead of its words since the English audit of 9 December: with the table alone the snapshot and the
    // availability time held the mass 128 px left for 1.5 s; the flag's ink at the right ends the run inside 1.4 s, and
    // its name stands well inside the sync audit's 1.5 s lead.
    f = q * arrive(t, en ? Math.min(flag, changedValues - 1.4) : flag),
    cx = 1240;
  tableMark(cx - 60, FLOW_Y - 154, 120, 84, { alpha: ch });
  line(cx - 48, FLOW_Y - 112, cx + 48, FLOW_Y - 112, {
    color: P.unknown,
    width: WEIGHT,
    alpha: ch,
  });
  nameText(L("历史数值一旦被改动", "Any change to historical values"), cx, FLOW_Y - 200, {
    alpha: ch,
    size: NOTE,
  });
  link(cx, FLOW_Y - 4, cx, FLOW_Y - 62, {
    width: WEIGHT,
    alpha: ch,
    draw: { t, at: chAt },
    end: false,
  });
  line(cx + 80, FLOW_Y - 158, cx + 80, FLOW_Y - 94, { color: P.unknown, width: WEIGHT, alpha: f });
  box(cx + 80, FLOW_Y - 158, 40, 26, { fill: P.unknown, alpha: f, radius: 2 });
  nameText(L("就提示", "Flags"), cx + 140, FLOW_Y - 144, {
    align: "left",
    alpha: f,
    color: P.unknown,
  });
  // Its owner and its review date (23.6), under the measure.
  const o = q * arrive(t, owner),
    r = q * arrive(t, review);
  link(960, FLOW_Y + 70, 960, FLOW_Y + 110, {
    width: WEIGHT,
    alpha: o,
    draw: { t, at: owner },
    end: false,
  });
  personMark(960, FLOW_Y + 146, { alpha: o });
  nameText(L("负责人", "An owner"), 960, FLOW_Y + 212, { alpha: o });
  // Reading of 26 November (finding 9): the review date's line and name 20 px lower than at first, so its name stands a
  // line apart from the availability time's; 40 px lower took the stage's last state past the engine's box y limit
  // (+51.6 px).
  line(380, FLOW_Y + 256, 620, FLOW_Y + 256, { color: P.line, width: WEIGHT, alpha: r });
  line(500, FLOW_Y + 238, 500, FLOW_Y + 274, { color: P.ink, width: WEIGHT, alpha: r });
  nameText(L("复查的日期", "A review date"), 500, FLOW_Y + 210, { alpha: r });
}

scenes["23"] = function (s, t) {
  const [failure, contain, measure] = ids(s, ["failure", "contain", "measure"]);
  askStage(s, t, stageOut(t, failure));
  explainStage(s, t, stageIn(t, failure) * stageOut(t, contain));
  layersStage(s, t, stageIn(t, contain) * stageOut(t, measure));
  measureStage(s, t, stageIn(t, measure));
};
