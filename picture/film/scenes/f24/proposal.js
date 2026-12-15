/* Stage split out of scene.js on 10 December 2026, when the declared formatter took that file past the 500-line ceiling. */

import {
  PLACE,
  WEIGHT,
  arrive,
  extensionTag,
  force,
  gearMark,
  listArrive,
  neededRing,
  personMark,
  refusedName,
  tile,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { box, line, measure } from "../../drawing/strokes.js";
import { illustrative } from "../../framing/chapters.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "../../naming/terms.js";
import { P } from "../../palette.js";
import { L } from "../../timeline.js";
import { ahead } from "../f26/marks.js";
import { ids } from "./stage.js";

/* 24.8: someone proposes making the archiving of every delivery a department rule (an extension,
 * derivation-2026-11-23.md:242): a person, the archiving, and the proposed rule, a dashed tile with its tag; one anomaly,
 * a single rust point on a time line, refused as a trend; its pattern, impact and direction must be checked first, three
 * open places on their words, before the remedy, a gear. */
/* D-69: the person who proposes stands over the middle from the first word, the archiving under its left and the
 * proposed rule beside it at the right, both entering on the archiving's words, so the opening stands centred; the anomaly and its refused trend stand at the lower
 * left, and what must be checked first, with the remedy, at the lower right. */
export function proposalStage(s, t, q) {
  if (q <= 0) return;
  const [someone, every, rule, anomaly, trend, mustCheck, remedy] = ids(s, [
      "someone",
      "archive-every",
      "dept-rule",
      "anomaly",
      "trend",
      "must-check",
      "remedy",
    ]),
    looks = ids(s, ["pattern", "impact", "direction"]),
    lead = q * arrive(t, someone),
    tw = L(380, 460),
    ty = 530;
  illustrative(lead);
  personMark(960, 390, { alpha: lead });
  // In English the name stands over the person, centred, so the person and the name stand on the middle before the archiving.
  nameText(L("有人提议", "Someone proposes"), L(1000, 960), L(386, 330), {
    align: L("left", "center"),
    alpha: lead,
  });
  const e = q * arrive(t, every),
    ax = L(770, 730),
    rx = 1190;
  link(960, 436, ax, ty - 40, { route: "vh", width: WEIGHT, alpha: e, draw: { t, at: every } });
  tile(L("每次交付都存档", "The archiving of every delivery"), ax, ty, tw, e, { edge: P.ink });
  // Moved: the department rule enters up to 1.3 s ahead of 「部门的规则」 / "a department rule", never before the archiving,
  // nor before its own clause opens (`ahead`): since the round-0 sheet 「并定为部门的规则」 is a clause of its own, and on the
  // archiving's words the rule stood before it (the Chinese picture check of 9 December, 1233.90 s). In Chinese its
  // tile stands at PLACE from the archiving's words, so the stage's box holds its extent while the name waits for its
  // clause: with the tile on its clause alone the stage stood thin 2.1 s (the stretch's audit of the same day).
  // Since the role colours dimmed to 72% of focus, authority at PLACE reads under the lit floor (grey 45.3 of 48) and
  // the stage stood thin 2.1 s again, this time without its box holding the tile: the placeholder stands at LIT_PLACE,
  // still under the firm-mark floor of 0.35, so the tile's extent counts while its name waits (grey 48.6).
  const LIT_PLACE = L(0.34, PLACE),
    rAt = Math.max(soon(s, rule, every), ahead(s, "dept-rule", 1.3)),
    r = q * arrive(t, rAt),
    placed = L(Math.max(e * LIT_PLACE, r), r);
  link(ax + tw / 2, ty, rx - 178, ty, { width: WEIGHT, alpha: r, draw: { t, at: rAt } });
  // The tile's own marks (forms.js `tile`, dashed), its ground and edge at the tile's place and its name on its words.
  box(rx - 170, ty - 32, 340, 64, { fill: P.row, alpha: placed, radius: 8 });
  box(rx - 170, ty - 32, 340, 64, {
    stroke: P.authority,
    width: WEIGHT,
    alpha: placed,
    radius: 8,
    dash: [10, 8],
  });
  nameText(L("部门的规则", "A department rule"), rx, ty, { alpha: r, size: NOTE });
  extensionTag(rx + 170, ty - 66, r);
  // One anomaly is not yet a trend, at the lower left.
  // The anomaly's time line runs across the stage, so the stage keeps its extent while the rest arrives.
  // The time line and the dot lead their name by 0.45 s, inside the seat check's 0.6 s: on the retaken English timing
  // (27 November, 11:10) the proposal stood alone over the middle for 2.3 s, its box 70.6 px high.
  const a = q * arrive(t, anomaly),
    am = q * arrive(t, anomaly - 0.45),
    ay = 720;
  line(300, ay, 1620, ay, { color: P.line, width: WEIGHT, alpha: am });
  box(418, ay - 12, 24, 24, { fill: P.unknown, alpha: am, radius: 12 });
  // The anomaly's name over its dot, not under the line, and the refused trend 44 px further right: the stage's last state
  // stood at box y +60.4 px for the engine, its lowest mark this name (pass on proto-r1-11b).
  nameText(L("一次异常", "One anomaly"), 430, ay - 40, { alpha: a });
  refusedName(L("当作趋势", "A trend"), 560, ay - 64, {
    align: "left",
    alpha: q * arrive(t, trend),
    size: NOTE,
  });
  // Checked first: its pattern, impact and direction; then the remedy, at the lower right.
  const m = q * arrive(t, mustCheck),
    checkName = L("必须先看清", "Must be checked");
  // The rings' row 74 px over the time line, so their names keep 10 px from it.
  const ry = ay - 74;
  force("must", 1020 - measure(checkName, NOTE) / 2 - 24, ry - 48, 30, m);
  nameText(checkName, 1020, ry - 48, { alpha: m, size: NOTE });
  // The three about the must line's centre, x 1020; in English 132 px apart, not 120, so "Impact" and "Direction"
  // stand 1.5 em and more apart (pass 041e: 29.9 px, 1.22 em, under 0.41.0's row floor).
  const pitch = L(120, 132);
  [L("规律", "Pattern"), L("影响", "Impact"), L("走向", "Direction")].forEach((name, i) => {
    const x = 1020 + (i - 1) * pitch,
      w = q * arrive(t, looks[i]);
    neededRing(x, ry, { alpha: w });
    nameText(name, x, ry + 48, { alpha: q * listArrive(t, looks, i), size: NOTE, set: "looks" });
  });
  const g = q * arrive(t, remedy);
  link(1060 + pitch, ry, 1360, ry, { width: WEIGHT, alpha: g, draw: { t, at: remedy } });
  gearMark(1400, ry, 26, { alpha: g });
  nameText(L("补救的办法", "A remedy"), 1460, ry, { align: "left", alpha: g });
}

/* 24.9: before a rule, template, tool, Agent workflow or platform mechanism becomes department practice (evolve.md:15-19,
 * 28-38): the kinds, one name; the way to department practice through a gate; at the gate, with its must bar, one of
 * three grounds must be established (an observed problem, a substantiated material risk, an applicable obligation, each
 * on its words), and, with its must bar, all three requirements (a bounded trial, a responsible owner, evidence of net
 * benefit), each on its words; the details in the guidelines, a page. */
/* D-69: the kinds, the way through the gate and department practice stand as one row across the middle, so the stage
 * is balanced while the kinds are said; the three grounds stand over the row and the three requirements under it, each
 * set with its must bar at the left and its way to the gate, one from above and one from below. */
// Second pass of 27 November: the Chinese kinds take 500 px, so 「规则、模板、工具、智能体工作流或平台机制」 stands on one
// line (491 px; no break at its marks keeps the wrapping rule); in English the must bars stand further left, so the
// first must line ("Must be established" until the round-1 sheet, now "Only once established" on one line, 244 px)
// ends 32 px clear of the grounds' line, as the grounds stand 30 px right of it (the bars stood at 420 until 9 December,
// which left it 12 px).
// In Chinese the tile enters with its name, at the opening of its own clause (「要成为部门的做法之前」), so it never stands
// empty (it stood empty 3.8 s: the 035k reader), and the way ends at the gate until then, its last 24 px to the tile
// drawn with the tile (it ran 32 px past the gate into nothing: the 035l reader). The tile is a note-size tile 160 px
// wide, as the film's other tiles, 24 px past the gate; the kinds stand 40 px from the gate. So the stage without the
// tile stands within 50 px of x 960 (box -44 px) and leans less when the tile lands: at the 035l places, with a
// label-size name in a 200 px tile 40 px past the gate, the mass read -69 to -84 px for 2.5 s, then +92 px for 1.25 s
// (the kinds 40 px further right: -2 to +50, then +131). The two must bars stand left of the kinds (560), so the
// finished stage stands within 50 px too. In English the requirements stand 12 px lower, so the kinds' second line,
// under the way, stands 33 px clear of "A bounded trial", not 21 px (035t, item 7).
// In English no tile and no last part of the way stand before "department practice": the tile stood from the stage's
// first words, empty, then at PLACE, 3.1 s before its name (round 1 of the December edition's review, EN-10). While it
// is to come, the kinds, the way and the gate stand `away` px further right, so the row is centred without the tile (its
// box stood 80 px left), and they glide to their places as the tile comes with its name; the English gate stands 24 px
// taller either way, so the row alone covers a tenth of the band (it read 8.5 %, the thin-runs gate).

const soon = (s, own, floor, lead = 1.3) => {
  const from = Math.max(floor, own - lead);
  return s.words.find((w) => w.start >= from - 1e-6)?.start ?? own;
};
