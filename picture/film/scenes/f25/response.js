/* 25 signals, emergencies and management (evolve.md:55-64, 97-126, 163-169, 200-229, 231-257). The practice page lists
 * four conditions that require prevention before a failure, three periodic reviews and eight hard risks; high-risk
 * signals are escalated when observed; for a data error, production failure or breach, responsibility falls in two
 * steps: containment by whoever finds it, then the response and follow-through by the person responsible for the
 * affected work, who preserves inputs and versions and escalates when more permission is needed; urgency makes no
 * uncertain result reliable and grants no authority; containment comes before the record when recording first would
 * delay it; the correction is then verified, and repeated exceptions are a mechanism problem; managers protect those who
 * expose problems and may not penalize honest uncertainty, make one person's rescue the norm, or use the guidelines for
 * fault-finding, ceremony or micromanagement; the management system is repaired before a member's capability is blamed.
 * Every change stands on an anchor of the script. This is the skeleton: ten stages and their cuts, drawn in as each
 * stage is written. */

import {
  PAGES,
  PLACE,
  WEIGHT,
  arrive,
  arriveAt,
  boundaryFrame,
  builtNote,
  completes,
  documentMark,
  force,
  gearMark,
  later,
  listArrive,
  personMark,
  recordMark,
  sealMark,
  tile,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { box, line, measure } from "filmkit/drawing/strokes.js";
import { check, cross } from "../../drawing/symbols.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { at } from "../../timing/anchors.js";
import { cue } from "../../timing/cues.js";
import { clamp } from "filmkit/timing/easing.js";
import { voiceTime } from "filmkit/timing/pauses.js";

/* Second pass (brief, 26 November 00:25): an entrance moved to an earlier word of its own thought: the first word of
 * segment s that starts at most `lead` s (1.3 unless given) before `own`, the entrance's own words, and never before
 * `floor`, a word of the same thought. The sync audit's limit is 1.5 s. */
const soon = (s, own, floor, lead = 1.3) => {
  const from = Math.max(floor, own - lead);
  return s.words.find((w) => w.start >= from - 1e-6)?.start ?? own;
};

const ids = (s, names) => names.map((v) => at(s, v));

/* 25.7: urgency does not make an uncertain result reliable, and it grants no authority to act (evolve.md:245-246):
 * urgency, a rust beat on a clock; an uncertain result, a rust ring, its way to "reliable" refused; a seal for authority
 * to act, its way from urgency refused. Labels that hold a negation stand clear of every cross. */
export function urgencyStage(s, t, q) {
  if (q <= 0) return;
  // D-69: the clock stands at the middle from its first word, its name at its left; the uncertain result hangs from it
  // at the left and its way to reliable runs right; the way to authority leaves the clock to the right, the seal's name
  // under the seal.
  const [urgency, uncertain, reliable, grants] = ids(s, [
      "urgency",
      "uncertain",
      "reliable",
      "grants",
    ]),
    lead = q * arrive(t, urgency),
    // In Chinese the stage 20 px further left than before and in English 10, as the engine refused the mass of their
    // last states at +90.9 px and +98.5 px.
    dx = L(-20, -10),
    cx = 1000 + dx,
    cy = 340,
    ux = 740 + dx,
    uy = 600;
  box(cx - 40, cy - 40, 80, 80, { stroke: P.unknown, width: WEIGHT, alpha: lead, radius: 40 });
  line(cx, cy, cx, cy - 26, { color: P.unknown, width: WEIGHT, alpha: lead });
  line(cx, cy, cx + 22, cy, { color: P.unknown, width: WEIGHT, alpha: lead });
  nameText(L("紧急", "Urgency"), cx - 60, cy, { align: "right", alpha: lead });
  const u = q * arrive(t, uncertain),
    r = q * arrive(t, reliable);
  // Solid: dashes keep their two meanings (design.md §1), and an uncertain result is held, not missing.
  box(ux - 30, uy - 30, 60, 60, { stroke: P.unknown, width: WEIGHT, alpha: u, radius: 30 });
  // This name and the seal's leave with their marks at the cut: held over the next stage's first words, 「授予行动的权限」
  // stood under its condition and read as its answer (the readings of the 0.35.0 preview, Chinese finding 1 and
  // English finding 1). A cut is not a fade, so neither stands faint.
  // 80 px under the ring since the English audit of 9 December: at 70 the thought's picture stood 785 by 385 px, under
  // the engine's 388.8 px fill; the name is its lowest mark, and nothing stands below it.
  nameText(L("不确定的结果", "An uncertain result"), ux, uy + 78, { alpha: u });
  link(cx, cy + 44, ux, uy - 38, { route: "vh", mid: null, width: WEIGHT, alpha: u, end: false });
  link(ux + 40, uy, 1072 + dx, uy, { width: WEIGHT, alpha: r, draw: { t, at: reliable } });
  cross(980 + dx, uy, 26, { alpha: q * later(t, reliable, 0.4), width: WEIGHT });
  tile(L("变得可靠", "Reliable"), 1200 + dx, uy, 240, r, { edge: P.evidence });
  const g = q * arrive(t, grants);
  const sx = L(1260, 1300) + dx;
  link(cx + 44, cy, sx - 38, cy, { width: WEIGHT, alpha: g, draw: { t, at: grants } });
  cross(1080 + dx, cy, 26, { alpha: q * later(t, grants, 0.4), width: WEIGHT });
  sealMark(sx, cy, 30, { alpha: g });
  nameText(L("授予行动的权限", "Authority to act"), sx, cy + 64, { alpha: g, color: P.authority });
}

/* 25.8: contain first, record after (evolve.md:248-251): when recording first would delay the response, a muted
 * condition; a time line, containment a gear on it first, with its must bar, the record after it; the record must then
 * state who decided what, on which facts and authority, and holds more, whose names the guidelines give: the measure's
 * expiry, the takeover owner and the rollback condition (picture words, fit §3 B), muted rows under their heading.
 * D-69: the time line runs across the middle under the condition, so the stage is balanced from its first words; the
 * gear stands on its left part and the record on its right part, each with its names under it; the rest of the record
 * hangs under the record's names. */
// The stage is shorter, so it can stand lower: the opening, the condition, the line and the record alone, stood 74 to
// 88 px over y 510 for 3.4 to 4.3 s while the finished record reached 48 px under it (the 035i to 035k readers), and no
// place of the same stage keeps both within 50 px. The record's statement stands in the row of 「必须先控制影响」 /
// "Containment", under the record, which is 14 px shorter; the rest of the record holds its three names in one row under
// its heading. The finished stage is thus about 90 px shorter, and the line stands 38 px (zh) and 44 px (en) lower; the
// record stays centred on its line (the 035j reader). The gear stands 60 px (zh) and 120 px (en) further left, so its
// name and the statement keep 90 px and 60 px between them in their row, and the Chinese mass stays within 50 px while
// the gear and the record stand alone. The three names stand 40 px apart in both editions, 1.5 em and more (pass
// 041e: in English they stood 28 px, 1.14 em, apart, their row 663 px, under 0.41.0's row floor).
const REC = { line: 490, gear: L(710, 650), record: 1130, row: 84 },
  REC_TOP = REC.line - 96;

export function recordStage(s, t, q) {
  if (q <= 0) return;
  const [recordingFirst, containFirst, write, whoDecided, rest] = ids(s, [
      "recording-first",
      "contain-first",
      "write",
      "who-decided",
      "rest-of-record",
    ]),
    lead = q * arrive(t, recordingFirst),
    y = REC.line,
    rx = REC.record;
  nameText(L("先记录会拖慢应对时", "Recording first would delay the response"), 960, REC_TOP, {
    alpha: lead,
    color: P.muted,
    size: NOTE,
  });
  line(520, y, 1400, y, { color: P.line, width: WEIGHT, alpha: lead });
  const c = q * arrive(t, containFirst),
    first = L("必须先控制影响", "Containment");
  gearMark(REC.gear, y, 26, {
    alpha: c,
    turn: clamp((voiceTime(t) - voiceTime(arriveAt(containFirst))) / 3) * (Math.PI / 2),
  });
  // 「必须先控制影响」 / "Containment" at the size and with the bar of the statement in its row, 「事后必须写明」 / "The
  // record must then state", so the two must lines read as one even row (the 035l reader: 30 and 26 px side by side).
  force("must", REC.gear - measure(first, NOTE) / 2 - 24, y + REC.row, 32, c);
  nameText(first, REC.gear, y + REC.row, { alpha: c, size: NOTE });
  const w = q * arrive(t, write),
    must = L("事后必须写明", "The record must then state");
  link(REC.gear + 50, y, rx - 63, y, {
    width: WEIGHT,
    alpha: w,
    draw: { t, at: write },
    end: false,
  });
  // The record stands on the line from the thought's first words, 「先记录」 / "Recording first", which name it, so the
  // stage opens with its own marks now that 25.7's names leave with theirs at the cut (the readings of the 0.35.0
  // preview, Chinese finding 1, English finding 1). It entered with 「事后必须写明」 / "the record must then state".
  // One left edge for the record's block: the must line's bar, its statement and the rest of the record all stand on
  // the statement's left edge (the English reading of the 85ea26e9 preview: the bar stood 140 px right of it).
  const who = L("谁凭哪些事实和权限决定了什么", "Who decided what, on which facts and authority"),
    whoLeft = rx - measure(who) / 2;
  recordMark(rx - 55, y - 58, 110, 116, { alpha: lead, rows: 2 });
  force("must", whoLeft - 24, y + REC.row, 32, w);
  nameText(must, whoLeft, y + REC.row, { align: "left", alpha: w, size: NOTE });
  const whoY = y + REC.row + 46;
  nameText(who, rx, whoY, { alpha: q * arrive(t, whoDecided) });
  // The rest of the record, by the guidelines' names (picture words), under its names.
  const rr = q * arrive(t, rest),
    // The rest of the record closer under the record's names and its rows closer, as the engine refused the stage's last
    // state at box y +55 (zh) and +65.6 px (en); the list was its lowest mark (pass on proto-r1-11b). In Chinese its
    // head stands 24 px under the record's statement, not 6, the room taken from its own rows (the Chinese reading of
    // the 0.35.0 preview, finding 2).
    top = whoY + 56,
    head = L(32, 34),
    // The three names in one row under their heading, each joining in turn: as a column they made the stage 60 px
    // taller than its opening allows (above). Each is whole before the thought's last word ends (`completes`): since
    // the round-0 sheet the English heading's words close the thought, and on the voice's clock the third name stood
    // faint into the cut (the English geometry check of 9 December, 1276.83 s).
    gap = 40,
    // The list shares the statement's left edge (second pass of 27 November; the English reading of the 0.35.0
    // preview, item 10: the statement, the list and the record's name stood on three left edges).
    lx = whoLeft;
  nameText(L("记录的其余内容", "What else the record must hold"), lx, top, {
    align: "left",
    alpha: rr,
    size: NOTE,
  });
  // English, since the round-1 sheet, names no page aloud: the practice page, as 23.2 points to a page, its name with a
  // small page before it, at the heading's left in its row, short of the list's bar.
  if (en) {
    const pr = lx - 52,
      page = PAGES[6][1];
    documentMark(pr - measure(page, NOTE) - 46, top - 20, 30, 40, { alpha: rr, rows: 2 });
    nameText(page, pr, top, { align: "right", alpha: rr, size: NOTE });
  }
  let ix = lx;
  [
    L("措施的期限", "The measure’s expiry"),
    L("接手的负责人", "Takeover owner"),
    L("回滚的条件", "Rollback condition"),
  ].forEach((name, i) => {
    nameText(name, ix, top + head, {
      align: "left",
      alpha: q * completes(t, rest, 0.35 * (i + 1)),
      size: NOTE,
      color: P.muted,
      set: "record",
    });
    ix += measure(name, NOTE) + gap;
  });
  line(lx - 24, top + 22, lx - 24, top + head + 14, { color: P.line, width: WEIGHT, alpha: rr });
}

/* 25.9: once the risk is controlled, the correction must be verified on affected data and dependent uses; repeated
 * emergency exceptions of one kind must be handled as a mechanism problem (evolve.md:251-253): the correction ticked
 * on the two, with its must bar; three rust marks of one kind in a row, gathered into a gear, the mechanism, with its
 * must bar.
 * D-69: the controlled risk and its name stand over the middle, the correction and its two tiles under them, and the
 * mechanism's row under those, each centred, so the stage is balanced at every step. */
const VER = { top: 360, fix: 440, tiles: 520, mech: 680 };

export function verifyStage(s, t, q) {
  if (q <= 0) return;
  const [controlled, mustVerify, affected, downstream, fix, repeated, mustMech, mechanism] = ids(
      s,
      [
        "controlled",
        "must-verify",
        "affected-data",
        "downstream",
        "verify-fix",
        "repeated",
        "must-mech",
        "mechanism",
      ],
    ),
    lead = q * arrive(t, controlled);
  const ctl = L("风险控制住之后", "Once the risk is controlled"),
    cw = 60 + 24 + measure(ctl, LABEL),
    // English: the title block and the correction's name stand 70 px right of centre, and the first tile 120 px
    // right of where it stood, so the tile's lone stretch is itself within the 90 px band (the audit of
    // 11 December read 1288.75-1290.25 at −152 px; the mass rule counts six samples at the quarter second).
    TITLE = L(0, 70),
    cl = 960 - cw / 2 + TITLE;
  boundaryFrame(cl, VER.top - 24, cl + 60, VER.top + 24, { alpha: lead });
  box(cl + 21, VER.top - 9, 18, 18, { fill: P.unknown, alpha: lead, radius: 4 });
  nameText(ctl, cl + 84, VER.top, { align: "left", alpha: lead });
  // Moved: 「核验修正」 enters up to 1.3 s ahead of its words, never before 「必须」; the two the correction is verified on
  // enter up to 1.3 s ahead of theirs, the first never before 「必须」 / "the correction", the second never before the first.
  const fAt = L(soon(s, fix, mustVerify), fix),
    // In English the first tile enters on "correction", 1.36 s before "affected data" (its own word would leave the
    // stage bare past the sparse gate's 1.5 s); the stage stands 70 px right of centre instead, so the tile's lone
    // stretch is balanced (the audit of 11 December read −152 px for 1.5 s, 1288.75 to 1290.25). Chinese keeps 1.3 s.
    aAt = soon(s, affected, L(mustVerify, fix), L(1.3, 1.4)),
    dAt = soon(s, downstream, aAt),
    f = q * arrive(t, fAt);
  nameText(L("核验修正", "The correction"), 960 + TITLE, VER.fix, { alpha: f });
  // The must bar before the two the correction is verified on, from the first of them.
  force("must", L(600, 600), VER.tiles, 64, q * arrive(t, Math.max(mustVerify, aAt)));
  [
    [aAt, L("受影响的数据", "Affected data"), L(790, 820)],
    [dAt, L("下游使用", "Dependent uses"), L(1130, 1220)],
  ].forEach(([when, name, x]) => {
    const a = q * arrive(t, when);
    tile(name, x, VER.tiles, 300, a, { edge: P.ink, set: "verified" });
    check(x, VER.tiles + 64, 30, { alpha: a, draw: { t, at: when }, width: WEIGHT });
  });
  // Repeated exceptions of one kind: a mechanism problem, one row under them.
  const r = q * arrive(t, repeated),
    dx = L(0, -40),
    gx = 1130 + dx;
  [710, 790, 870].forEach((x, i) =>
    box(x + dx - 14, VER.mech - 14, 28, 28, {
      fill: P.unknown,
      alpha: q * later(t, repeated, 0.3 * i),
      radius: 4,
    }),
  );
  nameText(
    L("同类的紧急例外反复出现", "Repeated emergency exceptions of one kind"),
    790 + dx,
    L(VER.mech + 56, VER.mech + 70),
    { alpha: r, size: NOTE },
  );
  // The correction's own two acts, said after its name (the whole check of 9 December: the stage held still 3.7 s while
  // 「核验修正、补全记录、复查原因」 was said, and the name above can lead its clause by no more than 0.3 s): a muted
  // line under 「核验修正」, on its words.
  if (!en)
    nameText("补全记录、复查原因", 960, VER.tiles + 58, {
      alpha: q * arrive(t, cue(s, "补全记录", "complete the record")),
      size: NOTE,
      color: P.muted,
    });
  const m = q * arrive(t, mustMech),
    mech = q * arrive(t, mechanism),
    mechName = L("机制问题", "A mechanism problem");
  link(900 + dx, VER.mech, gx - 44, VER.mech, {
    width: WEIGHT,
    alpha: m,
    draw: { t, at: mustMech },
    end: false,
  });
  gearMark(gx, VER.mech, 26, { alpha: mech });
  // In ink, as every must line of the film stands (second pass of 27 November). One left edge for the block, as 25.8's
  // record stands: the must words and the mechanism's name both start after the bar, and the bar stands beside the must
  // words, on their words (the 035h reader, 28 November: 「必须当作」 started 24 px left of 「机制问题」 under it).
  nameText(L("必须当作", "Must be handled"), gx + 84, VER.mech - 18, {
    align: "left",
    alpha: m,
    size: NOTE,
  });
  force("must", gx + 60, VER.mech - 18, 32, m);
  nameText(mechName, gx + 84, VER.mech + 22, { align: "left", alpha: mech });
}

/* 25.10: managers protect people who honestly expose problems (evolve.md:207-211): the manager, gold, the person who
 * exposes the problem, ink, a gold way between them; what managers must not do, a list under one must bar, each on its
 * words. No cross: the items hold negations of their own.
 * D-69: the manager and the person they protect stand as one pair over the middle, low enough that the pair is centred
 * while it stands alone, the two far apart so that the pair spans the stage; the five things managers must not do stand
 * under it in two columns (the first three and the last two), under one must bar with 「不得」 at its left. */
const MGR = { y: L(460, 445), x: L([480, 1440], [530, 1270]) };

export function managersStage(s, t, q) {
  if (q <= 0) return;
  const [managers, protect, exposers, mustNot] = ids(s, [
      "managers",
      "protect",
      "exposers",
      "must-not",
    ]),
    items = ids(s, ["punish", "rescue", "fault", "ceremony", "micro"]),
    lead = q * arrive(t, managers),
    [mx, ex] = MGR.x,
    y = MGR.y;
  personMark(mx, y, { color: P.authority, alpha: lead, size: 1.33 });
  nameText(L("管理者", "Managers"), mx, y + 50, { alpha: lead, valign: "top" });
  const p = q * arrive(t, protect),
    e = q * arrive(t, exposers);
  link(mx + 40, y, ex - 40, y, {
    color: P.authority,
    width: WEIGHT,
    alpha: p,
    draw: { t, at: protect },
    end: false,
  });
  nameText(L("保护", "Protect"), (mx + ex) / 2, y - 56, {
    alpha: p,
    size: NOTE,
    color: P.authority,
  });
  personMark(ex, y, { alpha: e, size: 1.33 });
  nameText(L("如实暴露问题的人", ["People who honestly", "expose problems"]), ex, y + 50, {
    alpha: e,
    valign: "top",
  });
  const n = q * arrive(t, mustNot),
    names = [
      L("惩罚诚实的不确定", "Penalize honest uncertainty"),
      L("让一个人的反复补救成为部门的常态", [
        "Make one person’s repeated rescue",
        "the department’s normal way of working",
      ]),
      L("把指南用来事后挑错", "Use these guidelines for retrospective fault-finding"),
      L("做流于形式的评审", "Ceremonial review"),
      L("事无巨细地管控", "Micromanagement"),
    ],
    width = (v) => Math.max(...[v].flat().map((w) => measure(w, NOTE))),
    head = L("不得", "Must not"),
    wa = Math.max(...names.slice(0, 3).map(width)),
    wb = Math.max(...names.slice(3).map(width)),
    hw = measure(head, LABEL),
    gap = 60,
    two = true,
    whole = hw + 16 + 8 + 22 + (two ? wa + gap + wb : Math.max(wa, wb)),
    left = 960 - whole / 2,
    bar = left + hw + 16,
    colA = bar + 30,
    colB = two ? colA + wa + gap : colA,
    // English: 14 px between items, 7 px between a wrapped item's lines, the second column level with the first lines of
    // the first column's second and third items, so it stands 39 px under the protected person's name (the English
    // reading of 26 November, finding 2).
    // Second pass of 27 November: the third item 14 px under the second, as the second stands under the first, and level
    // with the second column's second item (the English reading of the 0.35.0 preview, item 10: 40 then 57 px, the
    // columns 16 px off).
    rows = L(
      [y + 120, y + 164, y + 208, y + 120, y + 164],
      [y + 130, y + 186.5, y + 243, y + 170, y + 243],
    ),
    last = two ? rows[2] : rows[4];
  force("must", bar, (rows[0] + last) / 2, last - rows[0] + 40, n);
  nameText(head, bar - 16, (rows[0] + last) / 2, { align: "right", alpha: n });
  names.forEach((name, i) =>
    nameText(name, i < 3 ? colA : colB, rows[i], {
      align: "left",
      alpha: q * listArrive(t, items, i),
      size: NOTE,
      set: "not",
    }),
  );
}

/* 25.11: in some situations the management system should be repaired before a member's capability is blamed
 * (evolve.md:213-215). Chinese names three, goals conflict, resources run short or decisions stall, as rust tiles on
 * their words, and the guidelines' two other cases by name, muted (picture words, fit §3 B); English, since the round-1
 * sheet, names all five, each a rust tile on its words. The way from the cases to the management system, with its
 * should bar; blame on a member's capability in the line colour.
 * D-69, second pass: the cases stand over the middle, the first two side by side from the first word and the rest under
 * them, so the opening fills its share of the band; the way runs down from the middle of the last row to the
 * management system.
 * Since the round-1 sheet the Chinese says 「在归咎于成员的能力之前，应当先修复管理体系」: the two stand as the voice says
 * them, blame at the left on its words and the management system at the way's foot on its own, with no line between
 * them (the line from the repair to the blame drew the order the sheet removed); the other cases stand at the third's
 * right, so the stage keeps its balance with blame at the left. English says the rule first, "In five situations, the
 * management system should be repaired before a member's capability is blamed", then the five: its stage cuts in on
 * "the management system" (scene 25's cuts), the five tiles' places stand at PLACE from the cut, two over three in the
 * order said, each coming to full ink with its name, and the way is drawn as the first case is named. */
const CASE = L(
    { x: [720, 1200, 960], y: [410, 410, 524], w: 290 },
    { x: [815, 1105, 670, 960, 1250], y: [410, 410, 524, 524, 524], w: 260 },
  ),
  CASE_H = 84,
  REP = { x: 960, repair: 670 },
  /* Where the way down to the management system leaves the cases: the foot of the middle tile of the last row, whose
   * row the stage rules from its cut, so the picture covers the sparse gate's 4 % of the band before the first case is
   * named (the English audit of 9 December read 3.5 % for 3.5 s). */
  WAY_TOP = CASE.y.at(-1) + CASE_H / 2;

export function repairStage(s, t, q) {
  if (q <= 0) return;
  const [conflict, short, stall, should, repair, blame] = ids(s, [
    "conflict",
    "short",
    "stall",
    "should",
    "repair",
    "blame",
  ]);
  if (en) {
    const named = [conflict, at(s, "drift"), short, stall, at(s, "mislead")];
    [
      "Goals conflict",
      "Priorities drift",
      "Resources run short",
      "Decisions stall",
      "Interfaces mislead",
    ].forEach((name, i) => {
      const x = CASE.x[i],
        y = CASE.y[i],
        a = q * arrive(t, named[i]);
      // The placeholders stay under the film's place ink: at half ink they were firm marks waiting 4 s for their names.
      box(x - CASE.w / 2, y - CASE_H / 2, CASE.w, CASE_H, {
        stroke: P.ink,
        width: WEIGHT,
        alpha: q * PLACE * (1 - a),
        radius: 8,
      });
      tile(name, x, y, CASE.w, a, { edge: P.unknown, set: "cases", h: CASE_H });
    });
  } else {
    // Moved: 资源不足 enters with 目标冲突; 决定停滞 up to 1.3 s ahead of its words, never before 资源不足's.
    const further = at(s, "further");
    [
      [conflict, "目标冲突"],
      [soon(s, short, conflict), "资源不足"],
      [soon(s, stall, short), "决定停滞"],
    ].forEach(([when, name], i) =>
      tile(name, CASE.x[i], CASE.y[i], CASE.w, q * arrive(t, when), {
        edge: P.unknown,
        set: "cases",
        h: CASE_H,
      }),
    );
    // The guidelines' other cases, by name (picture words), at the right of the third case. The films session set
    // 「优先级反复变动」 and 「接口让人误判」 (27 November): 「优先级漂移」 was judged a calque that fails 達 by two independent
    // readers (the Chinese reading of the 85ea26e9 preview, and the sheets' reader), and 「接口误导」 read as the interface
    // doing the misleading. 25.11 ends the chapter: both stand within the words of 「原文还列了其他情形」, before the
    // chapter's fade.
    const fx = CASE.x[2] + CASE.w / 2 + 25;
    nameText("其他情形", fx, CASE.y[2] - 30, {
      align: "left",
      alpha: q * arrive(t, further),
      size: NOTE,
    });
    ["优先级反复变动", "接口让人误判"].forEach((name, i) =>
      nameText(name, fx, CASE.y[2] + 12 + i * 38, {
        align: "left",
        alpha: q * later(t, further, 0.15 * (i + 1)),
        size: NOTE,
        color: P.muted,
        set: "further",
      }),
    );
  }
  // The management system; and, before it is repaired, no blame on a member's capability.
  const r = q * arrive(t, repair),
    sh = q * arrive(t, should),
    b = q * arrive(t, blame),
    wayAt = L(repair, conflict);
  // The row's rule, from the stage's cut: the five cases stand in two rows on it, so the stage's opening covers the
  // sparse gate's 4 % of the band before the first case is named (3.5 % for 3.5 s, the English audit of 9 December).
  const row = CASE.x.slice(2),
    rowLeft = Math.min(...row) - CASE.w / 2,
    rowRight = Math.max(...row) + CASE.w / 2;
  line(rowLeft, WAY_TOP, rowRight, WAY_TOP, { color: P.line, width: WEIGHT, alpha: q });
  link(REP.x, WAY_TOP, REP.x, REP.repair - L(40, 56), {
    width: WEIGHT,
    alpha: q * arrive(t, wayAt),
    draw: { t, at: wayAt },
  });
  if (!en) {
    // Blame at the left, said first; the management system at the way's foot with its should bar, said after it.
    tile("归咎于成员的能力", REP.x - 340, REP.repair, 280, b, { set: "blame" });
    force("should", REP.x - 130 - 30, REP.repair, 64, sh);
    tile("先修复管理体系", REP.x, REP.repair, 260, r, { edge: P.ink });
  } else {
    // "the management system should be repaired" is a whole English caption cue, so the English is one name over it
    // and the next cue, broken so that no line is a cue: "The management system / should be repaired before a member’s
    // capability is blamed", the second line joining as its words reach "before" (reading-ch9.md finding 8).
    // The English reading of 26 November (finding 9) found the two lines uneven (0.44): three lines now, "The
    // management system should / be repaired before a member’s / capability is blamed", none of them a cue.
    // Second pass of 27 November: one line, so that no line was a whole cue. Pass 035q (the echo-cuts sheet, row 20,
    // approved 29 November, D-90): the same words in two lines, broken where the two cues meet, "The management system
    // should be repaired / before a member’s capability is blamed", each line centred and whole on its first words, as
    // 23.4's two-line box stands (left-aligned, the frame audit refused the lines as a ragged column on the axis, offsets
    // 0 and -28.5); the box fits the wider line with 24 px each side and is as high as two lines, centred where the one
    // line stood, and the way down ends 8 px over it. Pass 035t: each part joins on its own words, the lines unchanged
    // (whole on the first line's first words, "should" stood 0.70 s and "be repaired" 0.94 s before them).
    const parts = [
        "The management system ",
        "should ",
        "be repaired",
        " before a member’s ",
        "capability is blamed",
      ],
      first = measure(parts.slice(0, 3).join(""), NOTE),
      wide = Math.max(first, measure(parts.slice(3).join("").trim(), NOTE)) + 2,
      left = REP.x - (wide + 48) / 2;
    force("should", left - 30, REP.repair, 64, sh);
    box(left, REP.repair - 48, wide + 48, 96, {
      fill: P.row,
      stroke: P.ink,
      width: WEIGHT,
      alpha: r,
      radius: 8,
    });
    builtNote(
      t,
      s,
      [
        ["repair", parts.slice(0, 1)],
        // "before" is said between the two anchors: it joins on its own word, read from the "should" anchor's run (the
        // 035k English reader: taken from "blame", it reached half contrast 0.38 s after "before", while the cue yields).
        ["should", parts.slice(1, 4)],
        ["blame", parts.slice(4)],
      ],
      REP.x,
      REP.repair,
      { centred: true, wholeLines: false, valign: "middle", width: first + 2, alpha: q },
    );
  }
}
