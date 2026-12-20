/* 14 before acting (deliver.md:14-23, 32-50). Before the comparison starts: the commitment, owner and completion
 * condition made visible first, the form that may shrink with risk, the chain of trust that skips no link; the six
 * things checked before a change, and a blocker on the critical path said aloud; a material change of scope or risk
 * taken back to the authorized decision owner, the change and its decision written into the existing work record; and
 * the five questions to answer before acting, on the delivery page. Every change stands on an anchor of the script. */

import {
  WEIGHT,
  arrive,
  boundaryFrame,
  chainMark,
  documentMark,
  force,
  gearMark,
  later,
  opens,
  personMark,
  recordMark,
  saidAt,
  tile,
} from "../../case/objects.js";
import { ctx } from "../../canvas.js";
import { link } from "../../drawing/links.js";
import { box, line, measure, stroke } from "filmkit/drawing/strokes.js";
import { check, cross } from "../../drawing/symbols.js";
import { illustrative } from "../../framing/chapters.js";
import { beats, listLevel } from "../../naming/lists.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { at } from "../../timing/anchors.js";
import { mix } from "filmkit/timing/easing.js";
import { stageIn, stageOut } from "filmkit/timing/stages.js";
import { scenes } from "filmkit/scenes/registry.js";

const ids = (s, names) => names.map((v) => at(s, v));
const widest = (v, size = LABEL) => Math.max(...[v].flat().map((x) => measure(x, size)));

/* Before the comparison starts (14.1, the case) and before acting (14.2): a time line, the comparison's start a tick
 * under its gear; the stretch before it is what comes first. Above it, the commitment, owner and completion condition,
 * each on its words, with the must bar as "must be made visible" is said; the form, a page that shrinks as "may shrink
 * with risk" is said; the chain of trust, six rings in one stroke (the six steps of deliver.md:22-23), and a way that
 * skips a ring, refused. The time line stands at the middle of the stage, so the chapter's first stage stands centred
 * while only the line and its start are there (D-69 rule 3). The start stands 160 px further right, the three 140 px,
 * the must bar and the form 200 px, the chain's rings 104 px apart from x 1030, the line ending 40 px sooner, so the
 * stage does not lean left while the things that come first and the form are said (rule 3's build-ups as the films
 * session measures them, 26 November); in Chinese the stretch before the start enters on 「之前」, the word it shows,
 * 1 s before its name, so the start does not stand alone at the right for 1.5 s. */
// The Chinese stage 30 px further left than the English, so its opening, the start and the stretch before it, does not
// stand right of 90 px by the engine's mass (+106 px for 1.5 s on 26 November).
const ITEM_X = L([610, 850, 1090], [640, 880, 1120]),
  TIME_Y = 572,
  START_X = L(1270, 1300),
  // In Chinese the line, and the stretch before the start, reach 20 px further left.
  TIME_LEFT = L(400, 420),
  TIME_RIGHT = 1500,
  // The must bar and the form over the first of the three.
  FIRST_LEFT = L(590, 620),
  // The English chain 20 px further right, so "May shrink with risk" keeps 10 px from its first ring by the estimate of
  // English widths.
  CHAIN_X = L([1030, 1134, 1238, 1342, 1446, 1550], [1050, 1154, 1258, 1362, 1466, 1570]),
  // The line and its start stay where the opening is centred; what stands over them sits low enough that the stage
  // stands within 50 px of y 510 once the form and the chain stand over it. The 035j readers (28 November) found it 46
  // to 54 px high, the rings 22 to 26 px over the third and the chain's name 22 px over the gear, read as its name. So
  // the three stand 12 px lower (the English ones 84 px high, the two lines of "Completion condition" still 16 px from
  // their edges), the must bar and the form with them; the rings 40 px and more over the third; the chain's name under
  // its end, flush with its last ring, 12 px under the rings and right of the gear; the skipping way's name beside the
  // way's top instead of over it, so the chain needs no row above the way. In English the three, the must bar, the form
  // and the chain stand 22 px lower again, on stems 16 px long, so the finished stage stands 26 px over y 510, not 38
  // (the 035l reader: still high, the rows under the names empty); the opening, the line and its start, keeps its place.
  ITEM_Y = TIME_Y - L(78, 62),
  TILE_H = L(64, 84),
  STEM_TOP = ITEM_Y + TILE_H / 2,
  MUST_Y = TIME_Y - L(142, 136),
  FORM_FOOT = TIME_Y - L(170, 165),
  CHAIN_Y = TIME_Y - L(174, 170);
function beforeStage(s, t, q) {
  if (q <= 0) return;
  const [comparison, first, visible, , form, shrink, chain, skip] = ids(s, [
      "comparison",
      "first",
      "visible",
      "commitment",
      "form",
      "shrink",
      "chain",
      "skip",
    ]),
    items = ids(s, ["commitment", "owner", "completion"]),
    lead = q * Math.max(opens(t, s), arrive(t, comparison));
  illustrative(lead);
  // The comparison's start on a time line, and the stretch before it.
  line(TIME_LEFT, TIME_Y, TIME_RIGHT, TIME_Y, { color: P.line, width: WEIGHT, alpha: lead });
  // The comparison's gear and tick stand with the stage, so the chapter opens whole; the name joins on its words.
  gearMark(START_X, TIME_Y - 70, 24, { alpha: lead });
  line(START_X, TIME_Y - 16, START_X, TIME_Y + 16, { color: P.ink, width: WEIGHT, alpha: lead });
  nameText(L("比对开始", "The comparison starts"), START_X, TIME_Y + 46, {
    alpha: q * arrive(t, comparison),
  });
  const before = q * arrive(t, first),
    // In Chinese the stretch stands from the stage's first word, 0.5 s before 「之前」, the word it shows, so the start
    // does not stand alone at the right (the engine's mass, 26 November: +106 px for 1.5 s when it came on 「之前」).
    stretch =
      q *
      arrive(
        t,
        L(
          () => comparison,
          () => first,
        )(),
      );
  line(TIME_LEFT, TIME_Y, START_X - 40, TIME_Y, { color: P.ink, width: WEIGHT, alpha: stretch });
  nameText(
    L("几件事要先做到", "A few things come first"),
    (TIME_LEFT + START_X - 40) / 2,
    TIME_Y + 46,
    { alpha: before },
  );
  // What is made visible first, each on its words, standing over the stretch before the start.
  [
    L("承诺", "The commitment"),
    L("负责人", "Owner"),
    L("完成条件", ["Completion", "condition"]),
  ].forEach((name, i) => {
    const a = q * arrive(t, items[i]);
    line(ITEM_X[i], STEM_TOP, ITEM_X[i], TIME_Y - 4, { color: P.line, width: WEIGHT, alpha: a });
    tile(name, ITEM_X[i], ITEM_Y, 220, a, {
      edge: P.ink,
      h: TILE_H,
      size: L(LABEL, NOTE),
      set: "visible",
    });
  });
  // Made visible first: the must bar and its words, over the three.
  const vis = q * arrive(t, visible);
  force("must", FIRST_LEFT + 26, MUST_Y, 32, vis);
  nameText(L("必须先讲明", "Must be made visible"), FIRST_LEFT + 50, MUST_Y, {
    align: "left",
    alpha: vis,
  });
  // The form, which may shrink with risk: a page that shrinks to three fifths about its foot. Its names stand 14 px
  // lower and the page is 8 px shorter, so the finished stage, whose top they are, stands lower (the 035k readers: still
  // 36 to 44 px high at rest); its gloss keeps 23 px over the must line.
  const f = q * arrive(t, form),
    k = mix(1, 0.6, later(t, shrink, 0.15, 0.8)),
    w = 80 * k,
    h = 96 * k,
    foot = FORM_FOOT;
  documentMark(FIRST_LEFT + 60 - w / 2, foot - h, w, h, { alpha: f, rows: 3 });
  nameText(L("形式", "The form"), FIRST_LEFT + 124, foot - 56, { align: "left", alpha: f });
  nameText(L("可以随风险缩小", "May shrink with risk"), FIRST_LEFT + 124, foot - 18, {
    align: "left",
    alpha: q * arrive(t, shrink),
    size: NOTE,
    color: P.muted,
  });
  // The chain of trust, and a way that skips one of its rings, refused.
  const c = q * arrive(t, chain),
    xs = CHAIN_X,
    cy = CHAIN_Y;
  chainMark(xs, cy, 20, { alpha: c });
  // Under the chain's end, flush with its last ring: nearer the rings than the gear, and right of the third tile.
  nameText(L("信任链", "The chain of trust"), xs[5] + 20, cy + 44, { align: "right", alpha: c });
  // The way that skips the second ring, its name beside the way's top, right of it.
  const sk = q * arrive(t, skip);
  link(xs[0], cy - 22, xs[2], cy - 22, {
    route: "vhv",
    mid: cy - 48,
    width: WEIGHT,
    alpha: sk,
    draw: { t, at: skip },
    end: false,
  });
  cross(xs[1], cy - 48, 26, { alpha: q * later(t, skip, 0.4), width: WEIGHT });
  nameText(L("跳过任何一环", "Skip a link"), xs[2] + 20, cy - 48, {
    align: "left",
    alpha: sk,
    size: NOTE,
  });
}

/* Before a change (14.3): the six things checked, each ticked as it is said, in three centred rows under the
 * heading and the must bar, one, three and two; under them the critical path, its stations, and a blocker on it, rust across its way, said
 * aloud with the must bar, its name under the path. The path and its stations, two marks, stand with the heading from
 * the stage's first word, so the stage opens on three firm marks (the second pass). The six stand in three rows, no
 * longer one column at the left, so the stage does not lean left while they are said (rule 3's build-ups as the films
 * session measures them, 26 November), and the stage stands within 50 px of y 510 once the blocker is said. */
// The first, the longest, alone in its row: said alone for 1.4 s, it stands centred.
const CHECK_ROWS = [[0], [1, 2, 3], [4, 5]],
  CHECK_Y = [380, 436, 492],
  CHECK_GAP = 56,
  HEAD_Y = 306,
  // The path stands more than 90 px under the last row's names, so no name reaches it before the blocker's (the
  // engine's seat check: an unnamed path is structure, a path named late a seat).
  PATH = { left: 700, right: 1220, y: 616 },
  BLOCK_X = 1020;
function checksStage(s, t, q) {
  if (q <= 0) return;
  const [change, checked, blocker, exposed] = ids(s, ["change", "checked", "blocker", "exposed"]),
    items = ids(s, ["location", "version", "environment", "state", "concurrent", "recovery"]),
    lead = q * arrive(t, change),
    head = L("改动之前", "Before a change"),
    mustName = L("必须核对", "Must be checked"),
    headLeft = 960 - (widest(head) + 64 + widest(mustName)) / 2;
  // The heading stands over the whole stage, the checks under it and the path under them.
  nameText(head, headLeft, HEAD_Y, { align: "left", alpha: lead });
  const must = q * arrive(t, checked);
  force("must", headLeft + widest(head) + 40, HEAD_Y, 36, must);
  nameText(mustName, headLeft + widest(head) + 64, HEAD_Y, { align: "left", alpha: must });
  const names = [
      L("实际的目标位置", "The actual target location"),
      L("版本", "Version"),
      L("环境", "Environment"),
      L("当前状态", "Current state"),
      L("并行的工作", "Concurrent work"),
      L("恢复路径", "Recovery path"),
    ],
    // Each item is its tick, 40 px, and its name.
    itemW = names.map((v) => 40 + measure(v, NOTE)),
    rowW = (row) => row.reduce((w, i) => w + itemW[i], 0) + CHECK_GAP * (row.length - 1);
  CHECK_ROWS.forEach((row, r) => {
    let x = 960 - rowW(row) / 2;
    for (const i of row) {
      check(x + 13, CHECK_Y[r], 26, {
        alpha: q * arrive(t, items[i]),
        draw: { t, at: items[i] },
        width: WEIGHT,
      });
      nameText(names[i], x + 40, CHECK_Y[r], {
        align: "left",
        alpha: q * arrive(t, items[i]) * listLevel(t, items, i),
        size: NOTE,
        set: "checks",
      });
      x += itemW[i] + CHECK_GAP;
    }
  });
  // The critical path, structure standing with the stage; its blocker, said aloud.
  const b = q * arrive(t, blocker);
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
  box(BLOCK_X - 6, PATH.y - 36, 12, 72, { fill: P.unknown, alpha: b, radius: 3 });
  // Under the blocker's beat (52 px), clear of it by 10 px and more.
  nameText(L(["关键路径上的阻碍"], ["A critical-path blocker"]), BLOCK_X, PATH.y + 86, {
    alpha: b,
  });
  const e = q * arrive(t, exposed),
    said = L("必须讲出来", "Must be exposed");
  beats(t, BLOCK_X, PATH.y, 52, [exposed], { alpha: b, color: P.unknown });
  force("must", BLOCK_X - widest(said) / 2 - 24, PATH.y + 136, 36, e);
  nameText(said, BLOCK_X, PATH.y + 136, { alpha: e });
}

/* A material change of scope or risk (14.4): a small frame, the task's scope, round a gear, at the centre, named over
 * it; it widens as "materially changes" is said, the words under it; the way back, gold, from it to the authorized
 * decision owner at the top right, with the must bar on the owner's name; the change and the decision that resolves
 * it, each named on its words, written into the existing work record at the top left as it is said. The stage is cut
 * on 「实质改变」 / "materially", the scope's words just said, so the scope never stands alone and thin for 2 s; it
 * stands at the centre, so each later state stands centred too (D-69 rule 3 and the engine's gates, the second pass). */
// The English names at the left are longer, so its stage stands further right; 12 px since the whole check of
// 9 December, whose review read the build 91.3 px right (the limit 90).
const DX = L(0, 12),
  SCOPE = { x: 960 + DX, y: 590 },
  // 16 px higher, and the decision's name 60 px under the owner's, so the two names, both right-aligned, stand a full
  // em and more apart (the English reading of chapters 6 to 11, finding 10).
  OWNER = { x: L(1180, 1250), y: 344 },
  RECORD = { left: L(700, 660), top: 290, w: 96, h: 120 };
export const scopeOpen = (s) => at(s, "changes");
function scopeStage(s, t, q) {
  if (q <= 0) return;
  const [scope, changes, back, owner, theChange, resolves, record] = ids(s, [
      "scope-risk",
      "changes",
      "return",
      "decision-owner",
      "the-change",
      "resolves",
      "record",
    ]),
    lead = q * arrive(t, changes);
  const grow = later(t, changes, 0.15, 0.9),
    hw = mix(120, 160, grow),
    hh = mix(70, 92, grow);
  boundaryFrame(SCOPE.x - hw, SCOPE.y - hh, SCOPE.x + hw, SCOPE.y + hh, { alpha: lead });
  gearMark(SCOPE.x, SCOPE.y, 24, { alpha: lead });
  // Its name is keyed to its own words, said just before the cut, so it stands whole as the stage opens.
  nameText(L("范围或风险", "Scope or risk"), SCOPE.x, SCOPE.y - 122, {
    alpha: q * arrive(t, scope),
  });
  nameText(L("实质改变", "Materially changes"), SCOPE.x, SCOPE.y + 126, {
    alpha: lead,
    color: P.muted,
  });
  // Back to the authorized decision owner.
  const o = q * arrive(t, owner),
    w = q * arrive(t, Math.min(back, owner)),
    ownerName = L("经授权的决策负责人", "The authorized decision owner"),
    nameRight = OWNER.x - 40,
    size = NOTE;
  link(SCOPE.x + 164, SCOPE.y - 30, OWNER.x, OWNER.y + 34, {
    route: "hv",
    color: P.authority,
    width: WEIGHT,
    alpha: w,
    draw: { t, at: Math.min(back, owner) },
  });
  personMark(OWNER.x, OWNER.y, { color: P.authority, alpha: o });
  force("must", nameRight - widest(ownerName, size) - 24, OWNER.y, 32, o);
  nameText(ownerName, nameRight, OWNER.y, { align: "right", alpha: o, size });
  // The change and the decision that resolves it, written into the existing work record.
  const c = q * arrive(t, theChange),
    dec = q * arrive(t, resolves),
    rec = q * arrive(t, record),
    decision = L("解决它的决定", "The decision that resolves it"),
    rx = RECORD.left + RECORD.w / 2;
  nameText(decision, nameRight, OWNER.y + 60, { align: "right", alpha: dec, size });
  nameText(L("改变", "The change"), rx - 14, SCOPE.y - 60, {
    align: "right",
    alpha: c,
    size: NOTE,
  });
  link(SCOPE.x - 164, SCOPE.y, rx, RECORD.top + RECORD.h + 8, {
    route: "hv",
    width: WEIGHT,
    alpha: rec,
    draw: { t, at: record },
  });
  // The gold way from the decision runs along its row to the record's right side, clear of the names over it.
  link(
    nameRight - widest(decision, size) - 12,
    OWNER.y + 60,
    RECORD.left + RECORD.w + 8,
    OWNER.y + 60,
    {
      width: WEIGHT,
      alpha: rec,
      draw: { t, at: record },
      color: P.authority,
    },
  );
  recordMark(RECORD.left, RECORD.top, RECORD.w, RECORD.h, { alpha: rec });
  nameText(L("现有的工作记录", ["The existing", "work record"]), rx, RECORD.top - L(28, 48), {
    alpha: rec,
  });
}

/* The five questions to answer before acting (14.5), on the delivery page: one list page with as many rows as the
 * questions, its rows drawn on one after another, named under it; the page's tile as the map draws it, gold, over it.
 * The questions themselves are not named: the narration sends the viewer to the page, and the stage stands under 5 s.
 * The stage opens on 「问题」 / "acting", the last words of the list's name, so the page waits alone under a second
 * before its tile is named (the second pass). English, since the round-1 sheet, names no page: its tile takes the
 * list's own words and comes with the stage. */
export const questionsOpen = (s) => saidAt(s, "five", L("问题", "acting"));
function questionsStage(s, t, q) {
  if (q <= 0) return;
  const page = en ? at(s, "five") : at(s, "page"),
    open = questionsOpen(s),
    lead = q * arrive(t, open);
  documentMark(870, 392, 180, 236, { alpha: lead, rows: 0 });
  for (let k = 0; k < 5; k++) {
    const ry = 392 + 66 + k * 34;
    line(898, ry, 898 + (k % 2 ? 80 : 112), ry, {
      color: P.ink,
      width: WEIGHT,
      alpha: q * later(t, open, 0.1 + 0.15 * k),
    });
  }
  nameText(L("动手前要回答的五个问题", "Five questions before acting"), 960, 664, { alpha: lead });
  const p = q * arrive(t, page);
  tile(L("执行与交付", "Execution and Delivery"), 960, 300, 384, p, {
    edge: P.authority,
    h: 96,
    set: "pages",
  });
  link(960, 348, 960, 394, { width: WEIGHT, alpha: p, draw: { t, at: page }, end: false });
}

scenes["14"] = function (s, t) {
  const change = at(s, "change"),
    scope = scopeOpen(s),
    questions = questionsOpen(s);
  beforeStage(s, t, stageOut(t, change));
  checksStage(s, t, stageIn(t, change) * stageOut(t, scope));
  scopeStage(s, t, stageIn(t, scope) * stageOut(t, questions));
  questionsStage(s, t, stageIn(t, questions));
};
