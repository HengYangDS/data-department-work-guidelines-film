/* Stage split out of scene.js on 10 December 2026, when the declared formatter took that file past the 500-line ceiling. */

import {
  WEIGHT,
  arrive,
  arriveAt,
  builtNote,
  completes,
  documentMark,
  force,
  later,
  listArrive,
  tile,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import {
  box,
  line,
} from "../../drawing/strokes.js";
import {
  check,
  cross,
} from "../../drawing/symbols.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "../../naming/terms.js";
import { P } from "../../palette.js";
import {
  L,
  en,
} from "../../timeline.js";
import { at } from "../../timing/anchors.js";
import { clauseStart } from "../../timing/cues.js";
import { glide } from "../../timing/pace.js";
import { ids } from "./stage.js";

export function admissionStage(s, t, q) {
  if (q <= 0) return;
  const [kinds, practice, establish, require] = ids(s, [
      "kinds",
      "practice",
      "establish",
      "require",
    ]),
    grounds = ids(s, ["problem", "risk", "obligation"]),
    needs = ids(s, ["trial", "owner", "benefit"]),
    lead = q * arrive(t, kinds),
    dx = ADM.away * (1 - glide(t, arriveAt(practice), ADM.away)),
    gx = ADM.gx + dx;
  const block = builtNote(
    t,
    s,
    [
      "kinds",
      L(
        ["规则、", "模板、", "工具、", "智能体工作流", "或平台机制"],
        ["A rule, ", "template, ", "tool, ", "Agent workflow ", "or platform mechanism"],
      ),
    ],
    ADM.kx + dx,
    // The kinds stand under the way, which starts at their left edge (below).
    ADM.y + L(36, 48),
    // In English the kinds take 430 px, where the shared setter keeps the wrapping rule with its break before "or",
    // not inside "Agent workflow" (27 November; the English reading of the 0.35.0 preview, item 5).
    // In both editions the five items join one by one on their own words, as the narration lists them. They stand under
    // the way, which starts at their left edge, so the way and the gate are named by the first item from the stage's
    // first words (the engine's seat check, 0.6 s). Joined whole on 「规则」, the Chinese stage stood still for 3.9 s while
    // they were said (the engine's motion audit, 536.20-540.10 s; the retaken timeline of 27 November). Until 035t
    // (item 7) the English lines joined whole on "A rule" and "or", so "tool," and "Agent workflow" stood 0.66 s and
    // 1.14 s before their words; built item by item at that place, left of the way, the way stood 0.7 s unnamed (the
    // seat check) and the stage leaned up to +205 px (cells), then +101 to +104 for 0.5 s. Under the way, the
    // English stage opens on the way, the gate, the tile and "A rule," and leans +100 px (cells) for 0.2 s until
    // "template," joins (504.15-504.30 s), where the whole first line leaned +40 px (cells) and +99 px (lit pixels) for
    // 1.8 s (504.15-505.95 s).
    { valign: "middle", width: L(ADM.kw, 430), alpha: q, wholeLines: false },
  );
  // The way to department practice and its gate stand with the stage, so it opens whole; the practice's name joins on
  // its words, with its tile (below).
  const p = q * arrive(t, practice);
  link(ADM.kx + dx, ADM.y, gx, ADM.y, { width: WEIGHT, alpha: lead, end: false });
  // The gate stands tall, from the grounds' row to the requirements', so the opening row fills its share of the band.
  line(gx, ADM.y - ADM.gate, gx, ADM.y + ADM.gate, { color: P.ink, width: WEIGHT, alpha: lead });
  // In Chinese the tile and its name enter together at the opening of their clause (above, ADM): entered so at the
  // earlier places, the opening's box ran from the kinds to the gate alone and read −130 px for the 4.3 s the name
  // waits (the engine's off_centre_builds, ch6-11 zh 535.93-540.23 s), and with the kinds and the gate 110 px right and
  // the gate 192 px tall it covered 7.4 % of the band (thin_runs). In English the tile, its last 40 px of way and its
  // name come together on "department practice", as the row glides to its place (above, ADM).
  if (en) {
    link(gx, ADM.y, gx + 40, ADM.y, { width: WEIGHT, alpha: p, end: false });
    box(gx + 40, ADM.y - 48, ADM.bw, 96, {
      fill: P.row,
      stroke: P.ink,
      width: WEIGHT,
      alpha: p,
      radius: 8,
    });
    nameText(["Department", "practice"], gx + 40 + ADM.bw / 2, ADM.y, { alpha: p });
  } else {
    const tileIn = q * arrive(t, clauseStart(practice));
    link(gx, ADM.y, gx + 24, ADM.y, { width: WEIGHT, alpha: tileIn, end: false });
    tile("部门的做法", gx + 24 + ADM.bw / 2, ADM.y, ADM.bw, tileIn, { edge: P.ink });
  }
  const est = q * arrive(t, establish);
  force("must", ADM.bar, GROUND_Y[1], 120, est);
  // Both must lines in ink, as every must line of the film stands (second pass of 27 November). English since the
  // round-1 sheet: "Only once established", one line of two parts, each on its own words, as the sentence says "only
  // once" before the grounds and "is established" after them. Broken after "Only once" it left one of its three words
  // on the last line (the engine's wrapping rule, 9 December); on one line it ends 32 px clear of the grounds' line.
  if (en)
    builtNote(t, s, ["establish", ["Only once ", "established"]], ADM.bar + 24, GROUND_Y[1], {
      valign: "middle",
      alpha: q,
      wholeLines: false,
    });
  else nameText("必须先确立", ADM.bar + 24, GROUND_Y[1], { align: "left", alpha: est, size: NOTE });
  [
    L("已观察到的问题", "An observed problem"),
    L("有依据的实质风险", "A substantiated material risk"),
    L("适用的义务", "An applicable obligation"),
  ].forEach((name, i) =>
    nameText(name, ADM.list, GROUND_Y[i], {
      align: "left",
      alpha: q * listArrive(t, grounds, i),
      set: "grounds",
    }),
  );
  line(ADM.list - 30, GROUND_Y[0], ADM.list - 30, GROUND_Y[2], {
    color: P.line,
    width: WEIGHT,
    alpha: q * arrive(t, grounds[0]),
  });
  const req = q * arrive(t, require),
    reqName = L("并要求", "Also required");
  force("must", ADM.bar, NEED_Y[1], 120, req);
  nameText(reqName, ADM.bar + 24, NEED_Y[1], { align: "left", alpha: req, size: NOTE });
  [
    L("有边界的试行", "A bounded trial"),
    L("负责人", "A responsible owner"),
    L("净收益的证据", "Evidence of net benefit"),
  ].forEach((name, i) =>
    nameText(name, ADM.list, NEED_Y[i], {
      align: "left",
      alpha: q * listArrive(t, needs, i),
      set: "needs",
    }),
  );
  line(ADM.list - 30, NEED_Y[0], ADM.list - 30, NEED_Y[2], {
    color: P.line,
    width: WEIGHT,
    alpha: q * arrive(t, needs[0]),
  });
  // Both sets lead to the gate before department practice: the grounds from above, the requirements from below. Each
  // way leaves its middle item and is drawn with it, so it never leads out of empty space (it stood 2.5 s from x 1013,
  // 306 px from its heading, before 「有依据的实质风险」 entered: the Chinese reading of the 035n preview, finding 4).
  const upper = q * arrive(t, grounds[1]),
    lower = q * arrive(t, needs[1]),
    // In English the grounds' way leaves 20 px right of their widest name and runs right to the gate, not from right of
    // the gate (the English reading of the 0.35.0 preview, item 9). In Chinese each way leaves 20 px right of the item it
    // joins: the lower one started under the upper, 166 px right of 「负责人」, and read as the set's way rather than the
    // owner's (the Chinese reading of the 035o preview, finding 4).
    wx = L(1013, 1125);
  link(wx, GROUND_Y[1], gx, ADM.y - ADM.gate - 2, {
    route: "hv",
    width: WEIGHT,
    alpha: upper,
    draw: { t, at: grounds[1] },
    end: false,
  });
  link(L(867, 1062), NEED_Y[1], gx, ADM.y + ADM.gate + 2, {
    route: "hv",
    width: WEIGHT,
    alpha: lower,
    draw: { t, at: needs[1] },
    end: false,
  });
  // The details' page. Chinese still says where they are (「细目见原文」); English, since the round-1 sheet, does not, so
  // its page takes 24.9's own last words, "are also required", and follows them within the thought.
  const d = q * (en ? completes(t, require, 0.25) : arrive(t, at(s, "details")));
  documentMark(gx + L(140, 60), 640, 60, 76, { alpha: d, rows: 3 });
  nameText(L("见原文", "Practice and Evolution"), gx + L(170, 90), 756, { alpha: d, size: NOTE });
}

/* 24.10: necessary safeguards do not wait for an incident or for practice admission (evolve.md:39-42): the safeguard
 * with its must bar, a time line with the incident (rust) and the admission (gold) later on it, the way to them refused;
 * the trial, a gear, chooses and verifies a proportionate implementation, and the narration's own negation set muted
 * under it, with no cross near it.
 * D-69: the safeguard stands over the middle from its first word; the time line runs under it, and the refused way drops
 * from the safeguard to the incident's tick, its cross on the way and the words at its left; the trial and its
 * implementation stand as one row under all. */

const ADM = {
    y: 530,
    kx: L(640, 550),
    kw: L(500, 330),
    gx: L(1190, 1210),
    bw: L(160, 200),
    list: L(760, 730),
    bar: L(560, 400),
    gate: L(140, 120),
    away: L(0, 80),
  },
  GROUND_Y = [340, 390, 440],
  NEED_Y = [640, 690, 740].map((y) => y + L(0, 12));
