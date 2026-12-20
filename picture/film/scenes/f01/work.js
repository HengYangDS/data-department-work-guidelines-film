/* 01's work stage: the Data Department's work, from the signals it reads to the judgment that stands on them, what that
 * judgment carries and what leaves it. scene.js keeps the case, the then stage and the four things; this file keeps
 * the judgment and everything that stands with it (layout-sheet.md's workStage table).
 *
 * One figure, read from the left: the signals enter as a fog of readings, gather to a point, and a single line climbs
 * from it and runs right — and at 解释 the same line thickens into a member, not a second object (design-language §六,
 * 数据部门: 「细线由收拢点向上爬起」, 「细线在爬升途中化成梁」). The member is laid in plies, and 可以依靠 fuses them into one
 * solid body (「梁整段加亮、变实——它承得住」); 判断 names it on its own word. It carries a plumb to its datum, a record
 * band under it, an end plate at its tail, and a thin line leaves the tail for the frame's edge.
 *
 * The round-4 judge measured the old beam at 1100 x 11 px, 0.58% of the frame, where picture-standard §5 asks a focus
 * for a short side of 48 px and 1.5% of the frame: it was 一条横杠, not a member that can carry weight. So the member
 * now has a section of 56 px and, with the climb that becomes it, is the frame's only 100% ink; the fog carries the
 * stage's opening (500 px tall, §8), and the member carries its close.
 *
 * Every line states its assertion (clause 6): the fog says what comes in, the climb says it can be followed back (解释),
 * the plumb and datum say what its place is measured against (核查), the plate says how far its warrant reaches (限度),
 * the band says what stands under it (数据资产), and the line at the tail says what leaves (行动). The member is born on
 * 解释 or on 判断, whichever the narration says first, and 可以依靠 fuses its plies. The head carries no plate — the
 * climb is its limit, and a plate there would say it twice. The qualities' clause itself stays with the caption
 * (Decision 4): the figure draws each quality as a beat of its own, never as words. */

import { ctx } from "../../canvas.js";
import { WEIGHT, arrive } from "../../case/objects.js";
import { priceAt } from "../../case/prices.js";
import { fill, line, stroke } from "filmkit/drawing/strokes.js";
import { path } from "../../drawing/strokes.js";
import { SCREEN, STAGE_MIDDLE, attach, box, boxAt, column, place } from "../../layout.js";
import { NAME_GAP } from "filmkit/naming/names.js";
import { nameBox, nameIn } from "../../naming/names.js";
import { P } from "../../palette.js";
import { L } from "filmkit/timeline.js";
import { at, ats } from "../../timing/anchors.js";
import { ease, mix, ramp } from "filmkit/timing/easing.js";
import { DRAW_PACE, drawTime, drawnShare } from "../../timing/pace.js";
import { STAGE_CUT } from "filmkit/timing/stages.js";

/* The line before it is a member, and every thin line of the figure: one stroke's weight, not a hairline. */
export const WORK_TRACE_W = 2.5;
// The fog's left edge. The lit box runs from it to the member's tail (x 1660) before the act's line and to the action
// safe (x 1824) after it, so from 180 it stands about 40 px left of the frame's centre before the line and about 42 px
// right of it after: inside the balance gate's 50 px in both states.
const WORK_FIELD_LEFT = 180,
  WORK_FIELD_W = 480, // to the gather point, where the climb starts and the member is born
  WORK_FIELD_H = 500, // tall enough to hold the stage's opening on its own (§8: 40% of the frame's height)
  WORK_FIELD_GATHER = 180, // the gather point's drop below the fog's top
  WORK_FIELD_STEP = 3, // a reading's sample step along the fog's width
  WORK_FIELD_READINGS = 20, // the readings the fog holds: one per band of the block, each its own stretch of the closes
  // The readings' one tone, in the structure colour P.line: the field tier (§4: the field comes to or under 40% of the
  // focus, one tone per tier). The structure compensation in stroke() (1 - (1 - a)^2) puts one reading at 0.75, L 90.8,
  // 39.1% of ink 232.2. All twenty readings are stroked in one call so that a crossing and the gather point, where every
  // reading meets, are painted once: as twenty separate strokes the overlapping readings built up to the line's own tone
  // (L 115.7 at 1080p, 49.8% of the focus, the round-5 judge's B2). A lower alpha for the shallower readings was the
  // alternative and cannot hold: any two tones that cross sum past 40%.
  WORK_FIELD_TONE = 0.5,
  WORK_SPAN = 1000, // the member, head to tail
  WORK_BEAM_H = 56, // its section (§5: short side 48 px, area 1.5%)
  WORK_SEAMS = 2, // the plies it is laid in, drawn as seams of ground across its section until 可以依靠 fuses them
  WORK_SEAM_W = 3.5,
  WORK_JOINT = 160, // how far each joint after the first starts and ends in from the member's ends: staggered courses
  WORK_JUDGE_GAP = 30, // 判断 to the member's top edge
  WORK_FIELD_GAP = 28, // the member's underside to the fog's top
  WORK_PLUMB_AT = 0.62, // where the plumb hangs along the member, off its centre so no two strokes are collinear
  WORK_PLUMB_DROP = 92, // the member's axis to the datum, so the plumb keeps 64 px below the member's underside
  WORK_DATUM_SEED = 90, // the datum's reach each side of the plumb
  WORK_BAND_GAP = 40, // the datum to the record band: the checking step keeps a mark of its own (round 4, M3)
  WORK_BAND_INSET = 60, // the band starts in from the head, clear of the climb it would otherwise run along
  WORK_BAND_H = 34,
  WORK_BAND_PITCH = 92, // a record's width in the band, about: the band holds the nearest whole number of even records
  WORK_RULE_IN = 0.3, // a record's rule comes in over this while the band's head runs at the film's tip pace
  WORK_ASSET_GAP = 24, // the band to 数据资产
  WORK_PLATE = 10, // the tail's end plate: its width
  WORK_PLATE_REACH = 8, // how far it stands beyond the member, each side
  WORK_SIGNAL_GAP = 30, // the fog to 信号
  WORK_BODY = 0.5, // the trace thickens into a member over this
  WORK_BREAK = 34, // the break between the member's tail and the act's line
  WORK_OUT = 96, // the act's line ends this far in from the frame's right edge, at the action safe (x 1824)
  WORK_NAMES = [L("判断", "Judgments"), L("数据资产", "Data assets"), L("行动", "Actions")],
  WORK_QUALITIES = ["explained", "checked", "relied", "limits"];

/* The stage cuts in on 「信号」 / "signals", so the signal's name stands on its word (Decision 6: named on the chart
 * before the cut, the series carried two names, the corrected series' and the signal's). */
export const workCut = (s) => at(s, "signals");

/* The fog: each reading is a stretch of the closes the case keeps, read into the block's width, laid in its own band of
 * the block's height, and pressed onto the gather point, the block's right edge at `gy`, over the block's right half;
 * each ends on that point. Each keeps its own range, so the twenty part and cross as readings do and meet only where
 * they gather. The readings depend on the block alone, so they are read once. */
const fields = new Map();
function fieldOf({ x: x0, y: y0, w, h }, gy) {
  const key = [x0, y0, w, h, gy].join();
  if (fields.has(key)) return fields.get(key);
  const x1 = x0 + w,
    n = WORK_FIELD_READINGS,
    xs = [];
  for (let x = x0; x < x1; x += WORK_FIELD_STEP) xs.push(x);
  xs.push(x1);
  const field = Array.from({ length: n }, (_, k) => {
    const a = 300 + k * 47,
      b = a + 460,
      read = xs.map((x) => [x, priceAt(a + ((x - x0) / (x1 - x0)) * (b - a))]);
    const lo = Math.min(...read.map(([, v]) => v)),
      hi = Math.max(...read.map(([, v]) => v)),
      band = y0 + (0.62 * h * k) / (n - 1),
      span = h * 0.34;
    return read.map(([x, v], i) => {
      if (i === read.length - 1) return [x1, gy];
      const u = (x - x0) / (x1 - x0),
        gather = Math.max(0, (u - 0.55) / 0.45) ** 2.4,
        natural = band + ((v - lo) / (hi - lo)) * span;
      return [x, natural + (gy - natural) * gather];
    });
  });
  fields.set(key, field);
  return field;
}
export function workStage(s, t, q) {
  if (q <= 0) return;
  const [judgeName, assetName, actName] = WORK_NAMES,
    signalName = L("信号", "Signals"),
    judge = nameBox(judgeName),
    signal = nameBox(signalName),
    // The stage's height, from 判断's top to 信号's foot, centred on the stage middle: the name, the member, the fog and
    // the fog's name, each at its own gap from the next. The fog stands at its left edge; the member runs right from
    // the fog's right edge, the gather point the climb rises from.
    stack = place(
      column([judge, box(WORK_SPAN, WORK_BEAM_H), box(WORK_FIELD_W, WORK_FIELD_H), signal], {
        gap: [WORK_JUDGE_GAP, WORK_FIELD_GAP, WORK_SIGNAL_GAP],
      }),
      { x: WORK_FIELD_LEFT, centerY: STAGE_MIDDLE },
    ),
    [, beamCell, fog] = stack.cells,
    member = boxAt(fog.x + fog.w, beamCell.y, beamCell.w, beamCell.h),
    head = member.x,
    tailX = member.x + member.w,
    beamY = member.y + member.h / 2,
    gatherY = fog.y + WORK_FIELD_GATHER,
    datumY = beamY + WORK_PLUMB_DROP,
    band = boxAt(
      head + WORK_BAND_INSET,
      datumY + WORK_BAND_GAP,
      tailX - head - WORK_BAND_INSET,
      WORK_BAND_H,
    ),
    plumb = head + WORK_SPAN * WORK_PLUMB_AT,
    cut = workCut(s) + STAGE_CUT,
    [judgedAt, assetsAt, actsAt] = ats(s, ["judgments", "assets", "actions"]),
    [explained, checked, relied, limits] = ats(s, WORK_QUALITIES),
    // The member is born where the sentence says a source can be followed back to the signals (解释), or where the
    // film calls it a judgment — whichever comes first, so English, which names the judgment before the qualities,
    // does not leave a trace standing under that name — and never before the climb has drawn up to it.
    bodyAt = Math.max(Math.min(explained, judgedAt), cut + drawTime(gatherY - beamY)),
    // 可以依靠 is the member's own word: the plies fuse on it.
    fuseAt = relied,
    dropAt = Math.max(bodyAt, checked),
    // The plate waits for the plumb, and for the member to have its body, so a limit never stands over a trace.
    limitAt = Math.max(dropAt + 0.2, limits, bodyAt + WORK_BODY);
  // The signals. They stand from the cut — the stage's opening is a picture, not a rule (§8) — and each is pressed onto
  // the gather point, so the fog is one gesture: readings entering, and becoming the judgment. Every one crosses the
  // others on the way, as readings do; none runs the frame's width, as no reading does. The cut brings them whole: a fade
  // of their own leaves 0.13 s of too little ink on a frame in speech, which the frame audit reads as a thin frame.
  // The twenty readings are one path of one stroke: a crossing and the gather point, where they all meet, take the
  // stroke once, so the fog's lightest point is one reading's tone (WORK_FIELD_TONE).
  stroke(
    () => {
      for (const points of fieldOf(fog, gatherY))
        points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    },
    { color: P.line, width: WORK_TRACE_W, alpha: q * WORK_FIELD_TONE },
  );
  // The line the fog gathers into climbs to where the member will run (「细线由收拢点向上爬起」). It draws on at its tip's
  // pace, so it neither sets off nor halts at speed.
  path(
    [
      [head, gatherY],
      [head, beamY],
    ],
    { draw: { t, at: cut }, color: P.ink, width: WORK_TRACE_W, alpha: q },
  );
  // The trace runs to the tail from the cut, so the stage's opening is never a block of fog alone at the frame's left:
  // without it the opening's lit box was the fog alone, and the balance gate refused it 702 px left of the centre (an
  // earlier attempt). At the member's birth the same line thickens into the member: one stroke, from a trace's weight
  // to a section that carries (§5). Its ends are square, so the member is a rect and not a capsule, and its width
  // grows, so nothing pops in.
  const body = ramp(t, bodyAt, WORK_BODY),
    fused = ramp(t, fuseAt, 0.5);
  line(head, beamY, tailX, beamY, {
    color: P.ink,
    width: mix(WORK_TRACE_W, WORK_BEAM_H, body),
    alpha: q,
    cap: "butt",
  });
  // The plies the member is laid in: two joints of ground across its section, which 可以依靠 fuses by dimming them into
  // the member's own ink, so the member turns one solid body with nothing appearing or vanishing at size. The joints are
  // staggered, as laminated courses are — the lower one starts and ends in from the body's ends — so the two seams are
  // not a repeated pair of the same size, each waiting for a name of its own (the seat check counts those separately and
  // one name names one of them), and the section reads as laid up, not as a bar with rules across it. The seams come
  // with the member's body, as its width grows, and have no gate of their own.
  for (let i = 1; i <= WORK_SEAMS; i++) {
    const y = beamY - WORK_BEAM_H / 2 + (i * WORK_BEAM_H) / (WORK_SEAMS + 1),
      inset = (i - 1) * WORK_JOINT;
    line(head + inset, y, tailX - inset, y, {
      color: P.ground,
      width: WORK_SEAM_W * body,
      alpha: q * body * (1 - fused),
      cap: "butt",
    });
  }
  // The plumb falls from the member's axis to the datum, and the datum opens from its foot: what the member's place is
  // measured against (「经得起核查」). The datum stands above the record band, so the checking step keeps a mark of its own,
  // and the plumb hangs off the member's centre, so no two strokes of the figure are collinear.
  const dropIn = ramp(t, dropAt, 0.55),
    datumIn = ramp(t, dropAt + 0.4, 0.5);
  if (dropIn > 0)
    line(plumb, beamY, plumb, beamY + WORK_PLUMB_DROP * dropIn, {
      color: P.evidence,
      width: WORK_TRACE_W,
      alpha: q,
    });
  if (datumIn > 0)
    line(plumb - WORK_DATUM_SEED * datumIn, datumY, plumb + WORK_DATUM_SEED * datumIn, datumY, {
      color: P.line,
      width: WEIGHT,
      alpha: q,
    });
  // The member's tail stands its limit, an end plate: how far its warrant reaches (「明确的限度」).
  const limitIn = ramp(t, limitAt, 0.5),
    reach = (WORK_BEAM_H / 2 + WORK_PLATE_REACH) * limitIn;
  if (limitIn > 0)
    fill(() => ctx.roundRect(tailX, beamY - reach, WORK_PLATE, reach * 2, 0), {
      color: P.evidence,
      alpha: q,
    });
  // What stands under the member: the record band grows from its head to its tail on 数据资产's own word, drawn on at
  // the film's tip pace, which publishes its pace to the checks. A band of records, drawn; not an icon of one. Its
  // records are even. Each record's rule comes in from the band's head as the head runs past it, eased over the way the
  // head runs in WORK_RULE_IN at its peak pace, or over what is left of the band where that is shorter, so every rule is
  // whole when the band is (drawn whole with the band, each rule popped in one frame, and at 0.12 s the motion audit
  // read seven pops on zh 41.03-41.47; faded over one record's width, a rule still showed up to 46% of its ink in its
  // first frame).
  const records = Math.round(band.w / WORK_BAND_PITCH),
    pitch = band.w / records,
    grown = drawnShare({ t, at: assetsAt }, band.w) * band.w,
    ruleIn = (x) =>
      ease((band.x + grown - x) / Math.min(DRAW_PACE * WORK_RULE_IN, band.x + band.w - x));
  if (grown > 0) {
    fill(() => ctx.roundRect(band.x, band.y, grown, band.h, 0), { color: P.row, alpha: q });
    stroke(
      () => {
        ctx.moveTo(band.x, band.y);
        ctx.lineTo(band.x + grown, band.y);
        ctx.moveTo(band.x, band.y + band.h);
        ctx.lineTo(band.x + grown, band.y + band.h);
      },
      { color: P.line, width: WEIGHT, alpha: q },
    );
    for (let k = 1; k < records; k++) {
      const x = band.x + k * pitch;
      line(x, band.y + 5, x, band.y + band.h - 5, {
        color: P.line,
        width: WEIGHT,
        alpha: q * ruleIn(x),
      });
    }
  }
  // The act leaves the member's tail and runs for the frame's edge, at structure tone so the member keeps the frame's
  // only bright weight (§7 draws what leaves at structure tone). It stands clear of the tail plate by a break, so it
  // reads as what leaves and never as the member continuing.
  const actIn = ramp(t, actsAt, 0.5),
    actFrom = tailX + WORK_PLATE + WORK_BREAK,
    actTo = actFrom + (SCREEN.w - WORK_OUT - actFrom) * actIn;
  if (actIn > 0)
    line(actFrom, beamY, actTo, beamY, { color: P.line, width: WORK_TRACE_W, alpha: q });
  // The three outputs, each named on its own word and at the name tone (P.muted, 71% of the member), so the member and
  // its climb keep the frame's only 100% (§4). 「判断」 is the word §六 puts over the member; 数据资产 names its own
  // band; 行动 its line, from the line's start.
  nameIn(judgeName, attach(member, judge, { side: "above", gap: WORK_JUDGE_GAP }), {
    alpha: q * arrive(t, judgedAt),
  });
  nameIn(assetName, attach(band, nameBox(assetName), { side: "below", gap: WORK_ASSET_GAP }), {
    alpha: q * arrive(t, assetsAt),
  });
  nameIn(
    actName,
    attach(boxAt(actFrom, beamY, SCREEN.w - WORK_OUT - actFrom), nameBox(actName), {
      side: "above",
      gap: NAME_GAP,
      align: "start",
    }),
    { alpha: q * arrive(t, actsAt) },
  );
  // 信号 stands under the fog it names, not under the frame's middle: a name reaches its own mark.
  nameIn(signalName, attach(fog, signal, { side: "below", gap: WORK_SIGNAL_GAP }), { alpha: q });
}
