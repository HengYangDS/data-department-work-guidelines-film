/* 07 form follows risk (charter.md:100-118, decide.md:49-58). The three weights of the guidelines' words with their
 * force bars; risk sets the form, not the duty; the three levels as three columns between rails, each built on its
 * words; independent review and who may fill it; no task called low risk to avoid a record; the case set at the
 * standard level and kept from the high one (an extension); the six boundaries and the four checkpoints. Every change
 * stands on an anchor of the script. */

import {
  TIER,
  WEIGHT,
  arrive,
  arriveAt,
  backtestCard,
  extensionTag,
  listArrive,
  saidAt,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { box } from "filmkit/drawing/strokes.js";
import { cross } from "../../drawing/symbols.js";
import { illustrative } from "../../framing/chapters.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { P } from "../../palette.js";
import { L } from "filmkit/timeline.js";
import { at } from "../../timing/anchors.js";
import { clamp, ramp } from "filmkit/timing/easing.js";

const ids = (s, names) => names.map((v) => at(s, v));

/* The case's level (an extension, derivation-2026-11-23.md:224): the task crosses roles and carries material
 * uncertainty, so it is standard risk; it decides only what an internal report contains, moves no funds and touches no
 * other situation of high risk, so its way to the high level is refused. The card stands at the left and the two
 * levels at the right, one above the other; the reasons stand between the two levels, each on its words: why standard
 * under the standard level, why not high over the high one. No frame (D-69, rule 2: the reasons are the case's, not a
 * set of ranks or rules): the card and the reasons stand either side of x 960 from the reasons' first word, so each
 * state of the build keeps its weight near the centre (rule 3). */
/* Each edition's places, from its own widths: the English reasons are longer, so its levels stand further left. */
// Pass r1-11b: the card stands 40 px (Chinese) and 125 px (English) nearer the centre, the ways' turn with it, and the
// levels 10 px left, so the card with its reasons does not hold the engine's mass 90 px left (it read −100 and −150 px
// for 2.75 to 3 s) and the finished state does not tip it 90 px right. The English card is 40 px narrower and its first
// not-high reason on two lines, so the ways' turn keeps 10 px from the English reasons by the headless width estimate
// and the finished box stays within 50 px of x 960.
// Second pass of 27 November: the English card 40 px narrower and the ways' turn with its edge, so the English reasons
// why not high stand on one left edge 30 px right of the way down, as the Chinese do: "Decides only what an internal
// report contains" on one line (499 px; no break of it keeps the wrapping rule) and "Touches none of the other /
// situations listed for high risk" in the setting that keeps it, and the finished stage within 50 px of x 960.
// Since the names turned muted, the English levels and their reasons why standard stand 40 px further right: the card
// with those reasons held the engine's mass at −99.0 px for 1.75 s. The card, the ways' turn and the reasons why not
// high stay, as the card and "Decides only what an internal report contains" are the finished stage's two edges; moved
// 20 px right with the card, they put that stage's box 59.9 px off x 960.
const CASE_X = L(600, 625),
  CASE_W = L(300, 200),
  TIER_X = L(1150, 1140),
  WAY_MID = L(960, 847),
  // Why not high: the reasons stand on one edge by the way to the high level, clear of the way down to it.
  NOT_HIGH = L({ x: 976, align: "left" }, { x: 877, align: "left" });

const STD = { x: TIER_X, y: 336 },
  HIGH = { x: TIER_X, y: 772 };

/* A level's tile: its outline in the line colour, gold where the case is set (`gold`), or ink as the next thought
 * names it again (`ink`); `beat` swells the gold outline once as the level is named again, as `beats` swells a ring. */
export function tierTile(name, c, alpha, gold, ink = 0, beat = 0) {
  const x = c.x - TIER.w / 2,
    y = c.y - TIER.h / 2;
  box(x, y, TIER.w, TIER.h, { fill: P.row, alpha, radius: 8 });
  box(x, y, TIER.w, TIER.h, {
    stroke: P.line,
    width: WEIGHT,
    alpha: alpha * (1 - gold) * (1 - ink),
    radius: 8,
  });
  if (ink > 0)
    box(x, y, TIER.w, TIER.h, {
      stroke: P.ink,
      width: WEIGHT,
      alpha: alpha * ink,
      radius: 8,
    });
  if (gold > 0)
    box(x, y, TIER.w, TIER.h, {
      stroke: P.authority,
      width: WEIGHT + 2.5 * beat,
      alpha: alpha * gold,
      radius: 8,
    });
  nameText(name, c.x, c.y, { alpha, size: NOTE, set: "tiers" });
}

export function caseTierStage(s, t, q) {
  if (q <= 0) return;
  const [task, , uncertainty, standard, only, funds, none] = ids(s, [
      "this-task",
      "crosses",
      "uncertainty",
      "is-standard",
      "report-only",
      "no-funds",
      "none-other",
    ]),
    lead = q * arrive(t, task);
  backtestCard(CASE_X, 440, CASE_W, 140, {
    alpha: lead,
    name: 0,
    on: 1,
    dashed: 1,
    rise: 70,
  });
  extensionTag(CASE_X + CASE_W, 414, lead);
  illustrative(lead);
  nameText(L("这项任务", "This task"), CASE_X + CASE_W / 2, 614, { alpha: lead });
  // The two levels stand unnamed until each is named; each is named on its own words.
  const set = q * arrive(t, standard),
    highAt = saidAt(s, "none-other", L("高风险档", "high risk")),
    refused = q * arrive(t, highAt);
  // Fourth pass: as the next thought names both levels again, 「标准档和高风险档」 / "Standard and high-risk", each
  // answers on its own word, the standard level's gold outline swelling once and the high level turning ink within
  // 0.15 s, so the stage does not stand still through them (the Chinese still scan read 3.71 s of speech over it; the
  // high level's 0.4 s turn was too gentle to register).
  const again = (words) => saidAt(s, "l1l2", words),
    swell = (when) => {
      const p = clamp((t - when - 0.05) / 0.5);
      return p > 0 && p < 1 ? Math.sin(Math.PI * p) : 0;
    };
  tierTile(
    L("标准档", "Standard"),
    STD,
    set,
    ramp(t, arriveAt(standard) + 0.3, 0.4),
    0,
    swell(again(L("标准档", "standard"))),
  );
  tierTile(
    L("高风险档", "High risk"),
    HIGH,
    refused,
    0,
    ramp(t, arriveAt(again(L("高风险档", "high risk"))), 0.15),
  );
  // Why standard: two reasons under the standard level, each on its words. Fourth pass: the first, 「跨了角色」 /
  // "crosses roles", comes with 「这项任务」 / "This task", the first words of its clause (0.4 to 0.8 s before its own),
  // so the card does not stand alone at the left: on the derived Chinese timing it leaned the stage 230 px for 1.6 s. The
  // second comes 0.3 s before its anchor, on 「也」 / "and", where its clause begins, so the card's weight at the left
  // does not hold the stage over 90 px off for 1.5 s (1.6 s on the derived Chinese timing).
  const reasons = [task, uncertainty - 0.3];
  [L("跨了角色", "Crosses roles"), L("有实质的不确定", "Carries material uncertainty")].forEach(
    (name, i) =>
      nameText(name, TIER_X, 404 + i * 38, {
        alpha: q * listArrive(t, reasons, i),
        size: NOTE,
        set: "reasons",
      }),
  );
  link(CASE_X + CASE_W + 20, 470, STD.x - TIER.w / 2 - 12, STD.y, {
    route: "hvh",
    mid: WAY_MID,
    width: WEIGHT,
    alpha: set,
    draw: { t, at: standard },
  });
  // Why not high: three reasons over the high level, by the way to it, which is refused.
  const notHigh = [only, funds, none];
  [
    L("只决定一份内部报告的内容", "Decides only what an internal report contains"),
    L("不动用资金", "Moves no funds"),
    // 「也不触及高风险档列出的其他情形。」 is a whole Chinese caption cue: the label drops its first word.
    L("不触及高风险档列出的其他情形", "Touches none of the other situations listed for high risk"),
  ].forEach((name, i) =>
    // In English 12 px higher than before, so the cross on the way to the high level stands over 60 px from "Touches
    // none …", now on the way's side (the crosses rule).
    // The first two 16 and 12 px higher than that, so 27 px and more stand between reasons and 14 px between the lines
    // of one (the English reading of the 0.35.0 preview, finding 5).
    // In Chinese 20 px higher, so the cross on the way down stands more than 60 px under them (below). The three stand at
    // one pitch, 38 px, the pitch of the standard level's reasons above: a third reason 14 px lower read as a group of
    // its own though the voice says three parallel clauses (round-0 review of the December edition, F2, 8 December);
    // at 634 the cross at y 740 stands 106 px under it.
    nameText(name, NOT_HIGH.x, L(558 + i * 38, [550, 600, 666][i]), {
      width: L(Infinity, 520),
      align: NOT_HIGH.align,
      color: P.muted,
      alpha: q * listArrive(t, notHigh, i),
      size: NOTE,
      set: "not-high",
    }),
  );
  link(CASE_X + CASE_W + 20, 500, HIGH.x - TIER.w / 2 - 12, HIGH.y, {
    route: "hvh",
    mid: WAY_MID,
    width: WEIGHT,
    alpha: refused,
    draw: { t, at: highAt },
  });
  // The cross on the way to the high level, more than a name's reach (60 px) under the reasons, so it refuses the way
  // to high risk and not the words "touches none …" over it. In English on the way's last level run, 71 px long; in
  // Chinese that run is 8 px, so the cross stands on the way down, 32 px over its turn, not on its end dot (the Chinese
  // reading of the 0.35.0 preview, finding 5).
  cross(L(WAY_MID, (WAY_MID + HIGH.x - TIER.w / 2 - 12) / 2), L(HIGH.y - 32, HIGH.y), 24, {
    alpha: refused,
    width: WEIGHT,
  });
}
