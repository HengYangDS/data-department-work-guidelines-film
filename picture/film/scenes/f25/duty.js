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
  WEIGHT,
  arrive,
  arriveAt,
  boundaryFrame,
  force,
  gearMark,
  personMark,
  recordMark,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { line } from "../../drawing/strokes.js";
import { beats } from "../../naming/lists.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "../../naming/terms.js";
import { P } from "../../palette.js";
import { L } from "../../timeline.js";
import { at } from "../../timing/anchors.js";
import { clamp } from "../../timing/easing.js";
import { voiceTime } from "../../timing/pauses.js";
import { stepMark } from "./signal.js";

/* Second pass (brief, 26 November 00:25): an entrance moved to an earlier word of its own thought: the first word of
 * segment s that starts at most `lead` s (1.3 unless given) before `own`, the entrance's own words, and never before
 * `floor`, a word of the same thought. The sync audit's limit is 1.5 s. */
const soon = (s, own, floor, lead = 1.3) => {
  const from = Math.max(floor, own - lead);
  return s.words.find((w) => w.start >= from - 1e-6)?.start ?? own;
};

const ids = (s, names) => names.map((v) => at(s, v));

/* 25.4: the first step (evolve.md:236-237): whoever discovers it, a person, within the existing authority, a small frame,
 * takes containment steps, a gear inside it, and notifies the responsible data or production owner, a gold way to a gold
 * person.
 * D-69: the discoverer and the frame stand as one pair across the middle, so the pair is balanced while it stands
 * alone; the gold way of notifying runs down from the frame to the responsible owner under it, and the step's mark
 * and name stand over the discoverer. */
// In English the discoverer stands 65 px further left (second pass of 27 November), so "Whoever discovers it" stands on
// one line (270 px; no two-line break of it keeps the wrapping rule) 50 px clear of the frame.
const FIRST = {
  person: L(840, 755),
  step: 700,
  stepY: 360,
  frame: L([960, 1240], [940, 1220]),
  top: 420,
  bottom: 630,
  owner: 720,
};

export function firstStage(s, t, q) {
  if (q <= 0) return;
  const [first, discoverer, authority, contain, notify, responsible] = ids(s, [
      "first",
      "discoverer",
      "authority",
      "contain",
      "notify",
      "responsible",
    ]),
    lead = q * arrive(t, first),
    [fl, fr] = FIRST.frame,
    fx = (fl + fr) / 2,
    py = (FIRST.top + FIRST.bottom) / 2;
  stepMark(FIRST.step, FIRST.stepY, 1, lead);
  nameText(L("第一步", "First"), FIRST.step + 40, FIRST.stepY, { align: "left", alpha: lead });
  const p = q * arrive(t, discoverer);
  personMark(FIRST.person, py, { alpha: p });
  nameText(L("发现的人", "Whoever discovers it"), FIRST.person, L(py + 70, py + 70), { alpha: p });
  // Moved: the frame and its words enter up to 1.3 s ahead of 「现有权限内」 / "within their existing authority", and the
  // gear up to 1.3 s ahead of 「先控制影响」 / "takes containment steps", never before 「发现的人」 / "whoever discovers it".
  const aAt = soon(s, authority, discoverer),
    cAt = soon(s, contain, discoverer),
    a = q * arrive(t, aAt);
  boundaryFrame(fl, FIRST.top, fr, FIRST.bottom, { alpha: a });
  // In Chinese the frame arrives before its gear, so its name stands inside it: a frame never stands empty.
  nameText(
    L("现有权限内", "Within their existing authority"),
    fx,
    L(FIRST.top + 26, FIRST.top - 30),
    { alpha: a, size: NOTE },
  );
  link(FIRST.person + 40, py, fl - 8, py, {
    width: WEIGHT,
    alpha: p,
    draw: { t, at: discoverer },
    end: false,
  });
  const c = q * arrive(t, cAt);
  gearMark(fx, L(py, py - 12), 28, {
    alpha: c,
    turn: clamp((voiceTime(t) - voiceTime(arriveAt(cAt))) / 3) * (Math.PI / 2),
  });
  nameText(L("先控制影响", "Containment steps"), fx, py + L(66, 52), { alpha: c, size: NOTE });
  const n = q * arrive(t, notify),
    r = q * arrive(t, responsible);
  link(fx, FIRST.bottom, fx, FIRST.owner - 40, {
    color: P.authority,
    width: WEIGHT,
    alpha: n,
    draw: { t, at: notify },
  });
  nameText(L("通知", "Notifies"), fx + 24, (FIRST.bottom + FIRST.owner - 40) / 2, {
    align: "left",
    alpha: n,
    size: NOTE,
    color: P.authority,
  });
  personMark(fx, FIRST.owner, { color: P.authority, alpha: r });
  // Second pass: the owner's name at the owner's left, so the way of notifying keeps its length under the frame.
  nameText(
    L("负责的数据或生产负责人", ["The responsible data", "or production owner"]),
    fx - 40,
    FIRST.owner,
    { align: "right", alpha: r },
  );
}

/* 25.5 and 25.6: the second step (evolve.md:238-241): the person responsible for the affected work, usually the task
 * lead (ink), owns the response and the follow-through, a turning gear; that person must preserve the inputs and
 * versions needed to establish the impact and verify a correction, a ruled record with two rows; when the response
 * needs more permission, a gold way up to the decision owner, with its must bar.
 * D-69, second pass: two stages, cut on 「这位负责人」 / "That person", the words that name the second's first mark. In
 * the first, the step's mark and name stand high at the left, the person low in the middle and the response's gear at
 * its right, so the three span the stage from the step's first words. In the second, the person stands at the right
 * and what it must preserve at the left, so the two are balanced while they stand alone; the escalation runs up from
 * the person to the decision owner over it. */
// In English the response's gear stands 60 px nearer the person (second pass of 27 November), so "The response and the
// follow-through" stands on one line over it (408 px; no two-line break of it keeps the wrapping rule) and the stage
// keeps within 50 px of x 960.
const SECOND = { step: [720, L(340, 320)], x: 990, y: L(545, 520), gear: L(1170, 1110) },
  // Reading of 26 November (finding 12): the record 60 px further right in Chinese and 40 px in English, and the person
  // with the escalation 40 px further right, so the rendered frames do not lean left while the record stands with the
  // person (the render read −113 px for 4 s in Chinese).
  KEEP = { person: [1160, 530], record: [L(710, 640), 460], owner: 310, side: 1186 };

/* The start of the word `n` words before anchor `id`'s first word. */
const wordsBefore = (s, id, n) => {
  const from = at(s, id),
    k = s.words.findIndex((w) => w.start >= from - 1e-6);
  return s.words[k - n].start;
};

export function secondStage(s, t, q) {
  if (q <= 0) return;
  const [second, affected, lead2, response] = ids(s, [
      "second",
      "affected-work",
      "lead",
      "response",
    ]),
    lead = q * arrive(t, second),
    [sx, sy] = SECOND.step,
    px = SECOND.x,
    py = SECOND.y;
  stepMark(sx, sy, 2, lead);
  nameText(L("第二步", "Second"), sx + 40, sy, { align: "left", alpha: lead });
  const p = q * arrive(t, affected);
  personMark(px, py, { alpha: p });
  nameText(
    L("受影响工作的负责人", ["The person responsible", "for the affected work"]),
    px,
    L(py + 70, py + 86),
    { alpha: p },
  );
  // Moved: 「任务负责人」 / "The task lead" enters on the first word of its own clause, 「通常」 / "usually".
  const lAt = wordsBefore(s, "lead", L(4, 1));
  nameText(L("任务负责人", "The task lead"), px, L(py + 114, py + 142), {
    alpha: q * arrive(t, lAt),
    size: NOTE,
    color: P.muted,
  });
  // The response and the follow-through: a turning gear at the person's right, its name over it. Moved, in Chinese: it
  // enters up to 1.3 s ahead of 「应对和后续」, never before 「受影响工作的负责人」, the start of its clause.
  const rAt = L(soon(s, response, affected), response),
    r = q * arrive(t, rAt),
    gx = SECOND.gear;
  link(px + 40, py - 10, gx - 44, py - 10, {
    width: WEIGHT,
    alpha: r,
    draw: { t, at: rAt },
    end: false,
  });
  gearMark(gx, py - 10, 26, {
    alpha: r,
    turn: clamp((voiceTime(t) - voiceTime(arriveAt(rAt))) / 3) * (Math.PI / 2),
  });
  nameText(L("应对和后续", "The response and the follow-through"), gx, L(py - 74, py - 74), {
    alpha: r,
    size: NOTE,
  });
}

export function keepStage(s, t, q) {
  if (q <= 0) return;
  const [person, preserve, inputs, versions, impact, verifyCorrection, more, escalateUp, owner] =
      ids(s, [
        "person",
        "preserve",
        "inputs",
        "versions",
        "impact",
        "verify-correction",
        "more",
        "escalate-up",
        "owner",
      ]),
    [px, py] = KEEP.person,
    p = q * arrive(t, person);
  // "That person": the same person, named as before, beating as the narration names it again.
  personMark(px, py, { alpha: p });
  nameText(
    L("受影响工作的负责人", ["The person responsible", "for the affected work"]),
    px,
    L(py + 70, py + 86),
    { alpha: p },
  );
  beats(t, px, py - 6, 42, [person], { alpha: p });
  // What that person must preserve, at the left: the inputs and versions, and under them what they are needed for.
  // Moved: the must bar, its name and the record enter with the stage, on 「这位负责人」 / "That person", the start of
  // their own clause (0.5 s before 「必须保留」 / "must preserve"), so the new stage shows a new name from its cut.
  const k = q * arrive(t, person),
    [rx, ry] = KEEP.record;
  force("must", rx - 24, ry - 40, 32, k);
  nameText(L("必须保留", "Must preserve"), rx, ry - 40, { align: "left", alpha: k, size: NOTE });
  recordMark(rx, ry, 110, 140, { alpha: k, rows: 0 });
  [inputs, versions].forEach((when, i) => {
    const a = q * arrive(t, when);
    line(rx + 18, ry + 48 + i * 46, rx + 92, ry + 48 + i * 46, {
      color: P.evidence,
      width: WEIGHT,
      alpha: a,
    });
    nameText([L("输入", "The inputs"), L("版本", "Versions")][i], rx + 130, ry + 48 + i * 46, {
      align: "left",
      alpha: a,
      set: "kept",
    });
  });
  [
    [impact, L("确定影响、", "To establish the impact")],
    [verifyCorrection, L("核验修正所需", "and verify a correction")],
  ].forEach(([when, v], i) =>
    nameText(v, rx, ry + 180 + i * 34, {
      align: "left",
      alpha: q * arrive(t, when),
      size: NOTE,
      color: P.muted,
    }),
  );
  // More permission: the gold way up from the person to the decision owner over it, with its must bar; the owner's
  // name and its condition at the owner's left.
  const m = q * arrive(t, more),
    e = q * arrive(t, escalateUp),
    o = q * arrive(t, owner),
    oy = KEEP.owner,
    wy = (py - 40 + oy + 32) / 2;
  link(px, py - 40, px, oy + 32, {
    color: P.authority,
    width: WEIGHT,
    alpha: e,
    draw: { t, at: escalateUp },
    end: false,
  });
  force("must", KEEP.side, wy, 32, e);
  nameText(L("必须上报", "Must escalate"), KEEP.side + 24, wy, {
    align: "left",
    alpha: e,
    size: NOTE,
  });
  personMark(px, oy, { color: P.authority, alpha: o });
  nameText(L("决策负责人", "The decision owner"), px - 40, oy, { align: "right", alpha: o });
  // In English the condition stands under "Must escalate", in two lines, so that it reads as the escalation's condition,
  // not as a word about the decision owner (the English reading of 26 November, finding 5); the Chinese 「…时」 says so.
  nameText(
    L("需要更多权限时", "Needs more permission"),
    L(px - 40, KEEP.side + 24),
    L(oy + 40, wy + 22),
    { align: L("right", "left"), valign: L("middle", "top"), alpha: m, size: NOTE, color: P.muted },
  );
}
