/* 16 delegation transfers work, not duty (human-agent.md:54-77, 116-180; data.md:168-169). What an Agent may do within
 * its delegation, and the use-admission decision it cannot make; the person who calls an Agent owns its context,
 * permissions, verification and result; submitting Agent-assisted work means the member understood and checked it and
 * answers for its consequences: the work moves to the Agent, that duty does not; and the collaboration page's lists,
 * each named with what the narration says of it under the page itself, the five kinds of situation that stop the
 * affected action among them. Every change stands on an anchor of the script. */

import {
  WEIGHT,
  agentMark,
  arrive,
  arriveAt,
  boundaryFrame,
  builtLabel,
  builtNote,
  documentMark,
  force,
  gearMark,
  later,
  personMark,
  saidAt,
  stopMark,
  tile,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { ahead, early } from "../f26/marks.js";
import { line, measure } from "filmkit/drawing/strokes.js";
import { check, cross } from "../../drawing/symbols.js";
import { illustrative } from "../../framing/chapters.js";
import { listLevel } from "../../naming/lists.js";
import { nameText, wrapName } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { at } from "../../timing/anchors.js";
import { clamp } from "filmkit/timing/easing.js";
import { voiceTime } from "filmkit/timing/pauses.js";
import { stageIn, stageOut } from "filmkit/timing/stages.js";
import { scenes } from "filmkit/scenes/registry.js";

const ids = (s, names) => names.map((v) => at(s, v));
const widest = (v, size = LABEL) => Math.max(...[v].flat().map((x) => measure(x, size)));
/* The first word of segment s that starts no more than `lead` seconds before `word` (as in f11): a mark keyed to it
 * enters within the owner's allowance of 1.5 s before its words, its entrance ramping from 0.15 s before. */
const within = (s, word, lead = 1.3) =>
  s.words.find((w) => w.start >= word - lead - 1e-6)?.start ?? word;

/* What the Agent may do within its delegation (16.1, the case): the Agent in a small frame, its delegation, at the
 * centre; its three acts, gears hanging from one line under it, each on its words and named under its gear; the way from
 * the frame out, up and back to the use-admission decision, a gold tile over it, refused beside the frame. The frame
 * enters within 1.5 s before its own words (「委托范围」 / "within its delegation"), with the Agent in Chinese, where
 * they follow it, and named from its entrance by the Agent it holds (the films session, 26 November 18:15: the second
 * pass had it 3.5 s early in English). */
// The English acts 275 px apart from x 710, so the first one or two, said before the frame comes, do not hold the
// stage left for 1.5 s (rule 3's build-ups). Pass 041e: 290 px apart from the same x, so their names stand 1.5 em and
// more apart (275 px apart they stood 1.35 and 1.19 em, under 0.41.0's row floor).
const ACT_X = L([720, 960, 1200], [710, 1000, 1290]),
  // The English acts 16 px higher: before its frame comes, the English stage would sit more than 50 px low.
  ACT_Y = L(666, 650),
  FRAME = { left: 840, right: 1080, top: 340, bottom: 520 },
  // The way to the decision runs out to the right and back, so its cross stands beyond a name's reach of the
  // decision's own words, which it does not negate.
  WAY_X = L(1300, 1360);
function mayStage(s, t, q) {
  if (q <= 0) return;
  const [agent, scope, admission] = ids(s, ["agent", "scope", "admission"]),
    acts = ids(s, ["locate", "compare", "replay"]),
    lead = q * arrive(t, agent);
  illustrative(lead);
  const cx = (FRAME.left + FRAME.right) / 2;
  boundaryFrame(FRAME.left, FRAME.top, FRAME.right, FRAME.bottom, {
    alpha: q * arrive(t, Math.max(agent, within(s, scope))),
  });
  agentMark(cx, 416, { alpha: lead, size: 1.2 });
  nameText(L("智能体", "An Agent"), cx, 482, { alpha: lead });
  nameText(L("委托范围", "Within its delegation"), cx, FRAME.bottom + 32, {
    alpha: q * arrive(t, scope),
  });
  // The acts hang from one line under the frame's name; the line enters with the frame, as a stage takes its width from
  // its first member (design.md §1), so the stage opens centred and wide enough before the first act is said.
  const ins = acts.map((v) => arrive(t, v)),
    hang = ACT_Y - 30;
  link(cx, FRAME.bottom + 62, cx, hang, { width: WEIGHT, alpha: lead, end: false });
  line(ACT_X[0] - 40, hang, ACT_X[2] + 40, hang, { color: P.line, width: WEIGHT, alpha: lead });
  [
    L("查找快照", "Locate snapshots"),
    L("比对修订", "Compare revisions"),
    L("做重放检查", "Run replay checks"),
  ].forEach((name, i) => {
    const a = q * ins[i];
    gearMark(ACT_X[i], ACT_Y, 20, {
      alpha: a,
      turn: clamp((voiceTime(t) - voiceTime(arriveAt(acts[i]))) / 3) * (Math.PI / 4),
    });
    nameText(name, ACT_X[i], ACT_Y + 56, { alpha: a * listLevel(t, acts, i), set: "acts" });
  });
  // The use-admission decision over the frame: the way from the frame out to the right, up and back into it, refused.
  const d = q * arrive(t, admission),
    tw = L(340, 460);
  link(FRAME.right + 4, FRAME.top + 40, cx + tw / 2 + 4, 266, {
    route: "hvh",
    mid: WAY_X,
    width: WEIGHT,
    alpha: d,
    draw: { t, at: admission },
  });
  cross(WAY_X, (FRAME.top + 40 + 266) / 2, 26, {
    alpha: q * later(t, admission, 0.45),
    width: WEIGHT,
  });
  tile(L("作出用途准入的决定", "Make the use-admission decision"), cx, 266, tw, d, {
    edge: P.authority,
  });
}

/* The person who calls an Agent owns it (16.2): the caller and the Agent in one row, the way between them; the four
 * things the caller owns, each a tile on its words, in a row under them, gathered by a line under the tiles; the gold
 * way from them back up to the caller, as "owns" is said, its name over its last run. The row reaches from the gold
 * way to the Agent, so it stands centred before the four are said (English says "owns" first). The English stage
 * stands 50 px further right and the Chinese row of four 30 px, so the gold way and "Owns" at its left, said before the four, do not hold it left for
 * 1.5 s (rule 3's build-ups as the films session measures them, 26 November). */
const CALLER_X = L(700, 810),
  CALLED_X = L(1350, 1450),
  CALL_Y = 420,
  OWN_X = L([630, 870, 1110, 1350], [690, 930, 1170, 1410]),
  OWN_Y = 600;
function callerStage(s, t, q) {
  if (q <= 0) return;
  const [caller, owns] = ids(s, ["caller", "owns"]),
    four = ids(s, ["context", "permissions", "verification", "result"]),
    lead = q * arrive(t, caller);
  personMark(CALLER_X, CALL_Y, { alpha: lead });
  nameText(L("调用智能体的人", "The person who calls an Agent"), CALLER_X, CALL_Y + 66, {
    alpha: lead,
  });
  link(CALLER_X + 40, CALL_Y, CALLED_X - 40, CALL_Y, {
    width: WEIGHT,
    alpha: lead,
    draw: { t, at: caller },
  });
  agentMark(CALLED_X, CALL_Y, { alpha: lead });
  nameText(L("智能体", "Agent"), CALLED_X, CALL_Y + 66, { alpha: lead });
  const gathered = q * arrive(t, four[0]);
  line(OWN_X[0] - 100, OWN_Y + 64, OWN_X[3] + 40, OWN_Y + 64, {
    color: P.line,
    width: WEIGHT,
    alpha: gathered,
  });
  [
    L("背景", "Context"),
    L("权限", "Permissions"),
    L("核验", "Verification"),
    L("结果", "Result"),
  ].forEach((name, i) => {
    const a = q * arrive(t, four[i]);
    link(OWN_X[i], OWN_Y + 32, OWN_X[i], OWN_Y + 64, { width: WEIGHT, alpha: a, end: false });
    tile(name, OWN_X[i], OWN_Y, 200, a * listLevel(t, four, i), { edge: P.ink, set: "owned" });
  });
  // Owned by the caller: a gold way from what it owns back up to the caller.
  const o = q * arrive(t, owns);
  // The way leaves the gathering line's left end, runs left of the caller's name and meets the caller from the left.
  link(OWN_X[0] - 100, OWN_Y + 64, CALLER_X - 40, CALL_Y, {
    route: "hvh",
    mid: CALLER_X - 250,
    color: P.authority,
    width: WEIGHT,
    alpha: o,
    draw: { t, at: owns },
  });
  nameText(L("负责", "Owns"), CALLER_X - 266, CALL_Y + 66, {
    align: "right",
    color: P.authority,
    alpha: o,
  });
}

/* Submitting Agent-assisted work (16.3): the work, submitted, the Agent under it; the member, ticked as "understood and
 * checked" is said; the member answers for its consequences, gold under the member. The member joins at the work's
 * left, so the stage balances as it builds (D-69 rule 3). */
// The Agent stands under the work it helped with, its diamond the work's small mark drawn large, named at its right,
// joining on the words that name it (「智能体」 / "Agent-assisted"): at the stage's right, with no part in it, it read as
// an orphan (the 035h and 035k readers, 28 November), and a way at the work's height or foot read as the line v10.1.3
// row 5 removed (the 035j readers). No line joins it to the work or the document (v10.1.3 row 5). In both editions the
// member's way to the work is 132 px, so the gold note under the member keeps 40 px or more from the Agent; the English
// work is as tall as the Chinese and its gold note 16 px higher, so the note and the Agent's name do not stand in one row.
// The Chinese heading ends 30 px inside the work's right edge, over the member's place and the work, so the heading, the
// work and the Agent cover 10.8 % of the band for the 2.2 s before the member joins on 「成员」: centred over the work,
// that column covered 8.2 % (thin through 104.07-106.70 s, the 035l draws). The English heading, longer, stands on the
// work's left edge (11 %).
const MEMBER_X = L(770, 630),
  WORK_X = L(950, 810),
  WAY_Y = 497;
function dutyStage(s, t, q) {
  if (q <= 0) return;
  const [submit, member, checked, consequences] = ids(s, [
      "submit",
      "member",
      "checked",
      "consequences",
    ]),
    lead = q * arrive(t, submit);
  // The work, submitted, with an Agent's small mark at its corner; its name over it.
  documentMark(WORK_X, 416, 100, 200, { alpha: lead, rows: 3 });
  agentMark(WORK_X - 18, 416, { alpha: lead, size: 0.55 });
  // The Agent the work was done with, under the work, on its words (above).
  const helper = q * arrive(t, saidAt(s, "submit", L("智能体", "Agent-assisted"))),
    foot = 416 + 200 + 70;
  agentMark(WORK_X + 50, foot, { alpha: helper, size: 1.2 });
  nameText(L("智能体", "Agent"), WORK_X + 92, foot, { align: "left", alpha: helper });
  nameText(
    L("提交借助智能体完成的工作", "Submitting Agent-assisted work"),
    WORK_X + L(70, 20),
    376,
    { align: L("right", "left"), alpha: lead },
  );
  // In Chinese the member and the checked note enter as their clause 「意味着成员理解并检查过结果」 opens (`early`), the
  // way and the tick drawing on their own words: on 「成员」 and 「理解」 the heading, the work and the Agent stood still
  // 60 px left of centre through 2.2 s (the opening box, 672-1127 px). In English each keeps its words.
  const opens = en ? null : early(s, "member", { start: true });
  const ok = q * arrive(t, en ? checked : opens);
  check(WORK_X + 130, 545, 30, { alpha: ok, draw: { t, at: checked }, width: WEIGHT });
  nameText(L("理解并检查过结果", "Has understood and checked the result"), WORK_X + 166, 553, {
    align: "left",
    alpha: ok,
    size: NOTE,
  });
  // The member, and the duty that stays.
  const m = q * arrive(t, en ? member : opens);
  personMark(MEMBER_X, 505, { alpha: m });
  nameText(L("成员", "The member"), MEMBER_X, 571, { alpha: m });
  link(MEMBER_X + 40, WAY_Y, WORK_X - 8, WAY_Y, {
    width: WEIGHT,
    alpha: m,
    draw: { t, at: member },
    end: false,
  });
  const dt = q * arrive(t, consequences);
  // Its left edge on the member's name's (the English reading of chapters 6 to 11, finding 9: they stood 43 px apart).
  const memberLeft = MEMBER_X - widest(L("成员", "The member")) / 2;
  // In English its second line joins on "for its consequences", its own words: whole on "accepts responsibility", the
  // stage stood still for 4.1 s until the pages' cut (the engine's motion audit on the retaken timeline, 103.80-107.90 s).
  if (en) {
    const parts = ["Accepts responsibility ", "for its consequences"];
    builtNote(t, s, [["consequences", parts]], memberLeft, 628, {
      valign: "middle",
      width: Math.max(...parts.map((v) => measure(v.trim(), NOTE))) + 2,
      alpha: q,
      color: P.authority,
    });
  } else
    nameText("为后果负责", memberLeft, 628, {
      align: "left",
      alpha: dt,
      color: P.authority,
      size: NOTE,
    });
  // The way from the work to the Agent, the refused gold way and 「这份责任」 / "That duty" went with their words
  // (v10.1.3, the owner's D-74).
}

/* The collaboration page (16.4, 16.5): four list pages, two by two, on either side of one upright line, each named
 * with what the narration says of it, beside it on the outer side; the page itself, its tile as the map draws it, gold,
 * over the line, joined to it as it is named. In Chinese the stage opens on 「保留」, the first list's last words, with
 * the first two pages and the line: the second list is said within 1.5 s, in the same clause, so the stage never stands
 * on one page at its side (D-69 rule 3, the second pass); in English it opens on the thought's first words (round 0,
 * EN-11), and the second name enters ahead of its words (below). A page holds as many rows as its list has items where
 * the count is said or the source lists one (five roles, five things the Agent confirms, five kinds of situation); the
 * parallel conditions, which have no clean count, are a plain page. Under the grid, the rule with its must bar and the
 * stop sign. */
// Second pass of 27 November: in English the first two names stand on one line each, and the spine 10 px right of
// x 960, so the opening pair does not hold the engine's mass 90 px left (at x 955 it read −96 px for 3 s). Pass 035q
// (the echo-cuts sheet, row 9, approved 29 November, D-90): the first two names are written in full, as the narration
// says them ("What each of five roles may do and retain", "What an Agent must confirm before it acts"), each on one
// line in a place 470 px wide (in 410 px the second would take three lines, "What an Agent / must confirm / before it
// acts"); the lower two keep their places of 410 px, so their lines stand as before.
const SPINE_X = L(960, 970),
  PAGE_W = 90,
  PAGE_H = 124,
  PAGE_GAP = 24,
  ROW_TOP = [400, 560],
  SPINE = { top: 400, bottom: 684 },
  PLACE_W = L([Infinity, Infinity, Infinity, Infinity], [470, 470, 410, 410]);
const PAGE_NAMES = L(
  [
    ["五种角色各自", "能做和保留的事"],
    ["智能体动手前", "必须确认的事项"],
    ["什么条件下才可以", "并行使用多个智能体"],
    ["五类情况"],
  ],
  [
    "What each of five roles may do and retain",
    "What an Agent must confirm before it acts",
    "Conditions without which several Agents must not work in parallel",
    ["Five kinds", "of situation"],
  ],
);
export const pagesOpen = (s) => (en ? at(s, "page") : saidAt(s, "roles", "保留"));
function pageStage(s, t, q) {
  if (q <= 0) return;
  const [page, stopEscalate] = ids(s, ["page", "stop-escalate"]),
    [roles, parallel, fiveKinds] = ids(s, ["roles", "parallel", "five-kinds"]),
    open = pagesOpen(s),
    first = L(open, roles),
    lists = [first, first, parallel, fiveKinds],
    // In English the stage opens on "The collaboration page" (round 0, EN-11), the tile and spine with it, and the
    // first two pages on "what each of five roles"; the second name joins its page 1.2 s ahead of its own words, "What
    // an Agent must confirm", within its clause (`ahead`), so the stage never stands long on one page's name at its side.
    // Joined on its words (pass 035r, after the English reading of 035q, finding 4), it left the first name holding the
    // box 188 px left for 2.2 s once the stage opened on its first words (the English picture check of 9 December,
    // 780.23 s). In Chinese the stage opens on 「保留」 and the two names, one clause, enter together.
    named = [first, L(open, ahead(s, "confirm", 1.2)), parallel, fiveKinds];
  const spine = q * arrive(t, open);
  line(SPINE_X, SPINE.top, SPINE_X, SPINE.bottom, { color: P.line, width: WEIGHT, alpha: spine });
  const p = q * arrive(t, page);
  tile(L("人与人工智能的协作", "Human–AI Collaboration"), SPINE_X, 328, 384, p, {
    edge: P.authority,
    h: 96,
    set: "pages",
  });
  link(SPINE_X, 376, SPINE_X, SPINE.top, {
    width: WEIGHT,
    alpha: p,
    draw: { t, at: page },
    end: false,
  });
  PAGE_NAMES.forEach((name, i) => {
    const a = q * arrive(t, lists[i]),
      right = i % 2 === 1,
      x = right ? SPINE_X + PAGE_GAP : SPINE_X - PAGE_GAP - PAGE_W,
      y = ROW_TOP[Math.floor(i / 2)],
      cy = y + PAGE_H / 2,
      // The source lists five things an Agent must first confirm (human-agent.md:118-119); the parallel conditions
      // have no count, so that page is plain.
      rows = [5, 5, 0, 5][i];
    line(right ? SPINE_X : SPINE_X - PAGE_GAP, cy, right ? SPINE_X + PAGE_GAP : SPINE_X, cy, {
      color: P.line,
      width: WEIGHT,
      alpha: a,
    });
    documentMark(x, y, PAGE_W, PAGE_H, { alpha: a, rows: 0 });
    for (let k = 0; k < rows; k++) {
      const ry = y + 34 + (k * 80) / rows;
      line(x + 16, ry, x + (k % 2 ? 54 : 72), ry, { color: P.ink, width: WEIGHT, alpha: a });
    }
    // Its lines are the shared setter's, in its place (the wrapping rule, 27 November). They join with the name, the
    // second page's later lines on their own words (pass 041e: in Chinese 「必须确认的事项」 stood 1.7 s before them on
    // 「保留」, over the film's lead of 1.5 s within a clause), and in English the third page's too, so the picture
    // changes again before 16.5 (it stood still 4.4 s from "the conditions": the English picture check of 9 December).
    const lines = wrapName(name, PLACE_W[i], NOTE),
      own = [null, "confirm", L(null, "parallel"), null][i];
    builtLabel(
      t,
      lines,
      lines.map((v, k) => (own && k ? saidAt(s, own, v) : named[i])),
      right ? x + PAGE_W + 20 : x - 20,
      cy,
      { align: right ? "left" : "right", alpha: q, size: NOTE, set: "lists" },
    );
  });
  // The fifth: in any of the five kinds, the Agent must stop the affected action and escalate.
  const halt = q * arrive(t, stopEscalate),
    rule = L("必须停下受影响的行动并上报", "Must stop the affected action and escalate"),
    w = widest(rule),
    left = 960 - (w + 100) / 2;
  stopMark(left + 24, 742, 24, { alpha: halt });
  force("must", left + 72, 742, 32, halt);
  nameText(rule, left + 96, 742, { align: "left", alpha: halt });
}

scenes["16"] = function (s, t) {
  const [caller, submit] = ids(s, ["caller", "submit"]),
    pages = pagesOpen(s);
  mayStage(s, t, stageOut(t, caller));
  callerStage(s, t, stageIn(t, caller) * stageOut(t, submit));
  dutyStage(s, t, stageIn(t, submit) * stageOut(t, pages));
  pageStage(s, t, stageIn(t, pages));
};
