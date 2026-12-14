/* 01 purpose: a backtest that looks strong. Who ran it on what, the correction the vendor made, what the backtest needed
 * and what today's series cannot show; then the department's work and the four things the guidelines keep apart. Every
 * change stands on an anchor of the script. */

/* The department's work stage, in its own module: scene.js keeps the case, the then stage and the four things, and this
 * file keeps the beam and everything that stands with it (layout-sheet.md's workStage table). */

import { ctx } from "../../canvas.js";
import { WEIGHT, arrive } from "../../case/objects.js";
import { fill, line, labelSize, measure, path, stroke } from "../../drawing/strokes.js";
import { SCREEN, STAGE_MIDDLE, box } from "../../layout.js";
import { NAME_GAP, nameText } from "../../naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L } from "../../timeline.js";
import { at } from "../../timing/anchors.js";
import { mix, ramp } from "../../timing/easing.js";
import { STAGE_CUT } from "../../timing/stages.js";

const ids = (s, names) => names.map((v) => at(s, v));
/* A name's measured box, and a name drawn at the cell the layout gave it. */
const nameBox = (v) => box(measure(v, LABEL), labelSize(LABEL));
const nameIn = (v, cell, o = {}) =>
  nameText(v, o.align === "left" ? cell.x : cell.x + cell.w / 2, cell.y + cell.h / 2, o);

/* The department's work: its signals gather into one line, and that line carries what the department answers with.
 * Decision 4 (design-scene-01-on-its-own-marks): the qualities' clause 「能够解释、经得起核查、在明确的限度内可以依靠」 is
 * the narration's own sentence and stays with the caption; the drawn mark is the beam the line becomes. Decision 6: the
 * beam is the stage's one focus, and the whole stage is centred on the stage middle.
 *
 * Every line carries an assertion (picture-standard clause 6): the plumb says what the beam's place is measured
 * against, the end-limits say how far its warrant reaches, the record band says what stands under it, and the line at
 * its tail says what leaves. The three outputs are the film's own objects (design-language §六): 「判断」 the word over
 * the beam, 「数据资产」 the record band under it, 「行动」 the line leaving the tail. No generic icon stands for any of
 * them: the old 天平 / 表格 / 齿轮 went with the round-3 judge's B1 (rule 8: 不画通用图标……观众第一次看就该认得出它是
 * 什么). The bracket that held the stage's extent went with B2: it enclosed nothing, and the stage now holds its extent
 * with the figures it draws (clause 6: 没有断言的接触、交叉、平行，一律删). */
const WORK_SPAN = 1100, // the beam, head to tail
  WORK_FOG_H = 200, // the field of signals the line climbs out of
  // The field spans the frame's action safe, the width the picture works in. The signals cross the whole frame, and
  // the field's two ends answer each other — the fog entering at the left margin, the act's line leaving at the right —
  // so the lit box stays centred in every state of the stage: held with the beam alone, while the qualities are said,
  // and finished with the act gone out (frame audit: off_centre_builds, off_centre_held, off_centre_finished).
  WORK_FOG_LEFT = 104,
  // Each trace's start and end, as a share of the field's width: both irregular, so the field reads as signals and not
  // as a list (the owner rejected stacked lists on 2026-11-16), and paired so their lengths and centres differ.
  WORK_FOG_START = [4, 22, 10, 31, 17, 2, 26, 13, 35, 7, 19],
  WORK_FOG_END = [78, 62, 90, 71, 96, 84, 66, 92, 74, 88, 60],
  WORK_SIGNAL_GAP = 40, // the field to its name
  WORK_JUDGE_GAP = 30, // 判断 to the beam's top edge
  WORK_DROP = 96, // the beam's underside to the datum
  WORK_LIMIT = 30, // an end-limit's reach above and below the beam
  WORK_PLUMB_AT = 0.62, // where the plumb hangs along the beam, off its centre so the figure has no axis of symmetry
  WORK_THREAD = 0.8, // the line climbs from the field to the beam over this many seconds
  WORK_BEAM_RUN = 0.7, // the beam unfolds head to tail over this
  WORK_SOLID = 10, // the beam at its full weight (「加亮变实」)
  WORK_DATUM_SEED = 70, // the datum's reach each side of the plumb before the band grows along it
  WORK_BAND_H = 30, // the record band's height
  WORK_BAND_PITCH = 96, // a record's width in the band
  WORK_ASSET_GAP = 24, // the band to 数据资产
  WORK_FIELD_GAP = 96, // 数据资产 to the field
  WORK_BREAK = 34, // the break between the beam's tail and the act's line
  WORK_OUT = 104, // the act's line ends this far inside the frame's right edge: the engine's action safe is 96 px, so it
  //                   keeps 8 px clear of it, and a line past 1824 px is refused (frame gates: shapes_outside_action_safe)
  WORK_NAMES = [L("判断", "Judgments"), L("数据资产", "Data assets"), L("行动", "Actions")],
  WORK_QUALITIES = ["explained", "checked", "relied", "limits"];
/* The stage cuts in on 「信号」 / "signals", so the signal's name stands on its word (Decision 6: named on the chart
 * before the cut, the series carried two names, the corrected series' and the signal's). */
export const workCut = (s) => at(s, "signals");
export function workStage(s, t, q) {
  if (q <= 0) return;
  const [judgeName, assetName, actName] = WORK_NAMES,
    signalName = L("信号", "Signals"),
    judge = nameBox(judgeName),
    asset = nameBox(assetName),
    act = nameBox(actName),
    signal = nameBox(signalName),
    // The stage's height from 判断's top to 信号's foot, and every band on it, from one sum centred on the stage middle.
    height =
      judge.h +
      WORK_JUDGE_GAP +
      WORK_DROP +
      WORK_BAND_H +
      WORK_ASSET_GAP +
      asset.h +
      WORK_FIELD_GAP +
      WORK_FOG_H +
      WORK_SIGNAL_GAP +
      signal.h,
    top = STAGE_MIDDLE - height / 2,
    judgeY = top,
    beamY = judgeY + judge.h + WORK_JUDGE_GAP,
    bandY = beamY + WORK_DROP,
    assetY = bandY + WORK_BAND_H + WORK_ASSET_GAP,
    fogY = assetY + asset.h + WORK_FIELD_GAP,
    signalY = fogY + WORK_FOG_H + WORK_SIGNAL_GAP,
    left = Math.round(SCREEN.w / 2 - WORK_SPAN / 2),
    right = left + WORK_SPAN,
    fogX = WORK_FOG_LEFT,
    fogW = SCREEN.w - WORK_OUT - WORK_FOG_LEFT,
    plumb = left + WORK_SPAN * WORK_PLUMB_AT,
    cut = workCut(s) + STAGE_CUT,
    outs = ids(s, ["judgments", "assets", "actions"]),
    firstOut = Math.min(...outs),
    quality = ids(s, WORK_QUALITIES),
    // Each quality's own time, or -Infinity where the narration never says it, so a missing word leaves the beat to the
    // drawing. The beam is the stage's spine: it starts on 「能够解释」 when the narration says it before the first
    // output names the judgments above it, and otherwise with that output, so no name stands over a beam not yet there.
    // The three later beats take the later of their word and their drawing: English says the qualities after the
    // outputs, and without this the stage stood still for the last four seconds while she said them.
    said = (i) => (Number.isFinite(quality[i]) ? quality[i] : -Infinity),
    explained = said(0),
    beamAt = Math.max(explained < firstOut ? explained : firstOut, cut + WORK_THREAD * 0.6),
    dropAt = Math.max(beamAt + WORK_BEAM_RUN, said(1)),
    limitAt = Math.max(dropAt + 0.2, said(3)),
    solidAt = Math.max(limitAt, said(2));
  // The field of signals: faint traces opening from the left, where one line climbs out of them. It is drawn at the
  // structure tone, so the frame keeps one focus and it is the beam.
  stroke(
    () => {
      WORK_FOG_START.forEach((z0, i) => {
        const y =
            fogY + 16 + ((WORK_FOG_H - 32) * i) / (WORK_FOG_START.length - 1) + 3 * ((i * 5) % 3) - 3,
          x0 = fogX + (fogW * WORK_FOG_START[i]) / 100,
          x1 = fogX + (fogW * WORK_FOG_END[i]) / 100;
        ctx.moveTo(x0, y);
        ctx.lineTo(x1, y);
      });
    },
    { color: P.line, width: WEIGHT, alpha: 0.5 * q },
  );
  // The line the field gathers into climbs to the beam's head and becomes the beam there (「细线化成梁」).
  const threading = ramp(t, cut, WORK_THREAD);
  if (threading > 0)
    // The line climbs from the field's foot, so it stands beside the traces' own starts and the field's name reaches it.
    path(
      [
        [left, fogY + WORK_FOG_H],
        [left, beamY],
      ],
      { upto: threading, color: P.ink, width: 2.5, alpha: q },
    );
  // The beam unfolds head to tail on the clause's first quality, and on 「可以依靠」 it brightens and gains its weight
  // (「梁加亮变实」). Its tone is the film's ink: the stage's one focus (picture-standard §4).
  const beamIn = ramp(t, beamAt, WORK_BEAM_RUN),
    solid = ramp(t, solidAt, 0.5),
    beamW = mix(2.5, WORK_SOLID, solid),
    beamTip = left + WORK_SPAN * beamIn;
  if (beamIn > 0) line(left, beamY, Math.max(left + 1, beamTip), beamY, { color: P.ink, width: beamW, alpha: q });
  // The plumb falls from under the beam to the datum, and the datum opens from its foot: what the beam's place is
  // measured against (「经得起核查」). It hangs off the beam's centre, so no two strokes of the figure are collinear.
  const dropIn = ramp(t, dropAt, 0.55),
    datumIn = ramp(t, dropAt + 0.4, 0.5);
  if (dropIn > 0)
    line(plumb, beamY + beamW / 2, plumb, beamY + WORK_DROP * dropIn, {
      color: P.evidence,
      width: 2.5,
      alpha: q,
    });
  if (datumIn > 0)
    line(plumb - WORK_DATUM_SEED * datumIn, bandY, plumb + WORK_DATUM_SEED * datumIn, bandY, {
      color: P.line,
      width: WEIGHT,
      alpha: q,
    });
  // The ends of the beam stand their limits: how far its warrant reaches (「明确的限度」). They wait for the beam to
  // reach its tail, so a limit never stands over air.
  const limitIn = ramp(t, Math.max(limitAt, beamAt + WORK_BEAM_RUN), 0.5),
    reach = WORK_LIMIT * limitIn;
  if (limitIn > 0)
    stroke(
      () => {
        for (const x of [left, right]) {
          ctx.moveTo(x, beamY - reach);
          ctx.lineTo(x, beamY + reach);
        }
      },
      { color: P.evidence, width: 2.5, alpha: q },
    );
  // What stands under the beam: the record band grows from its head to its tail on 数据资产's own word, its rules
  // hanging from the datum the plumb landed on. A band of records, drawn; not an icon of one.
  const bandIn = ramp(t, outs[1], 0.8),
    bandW = WORK_SPAN * bandIn;
  if (bandW > 0) {
    fill(() => ctx.roundRect(left, bandY, bandW, WORK_BAND_H, 0), { color: P.row, alpha: q });
    stroke(
      () => {
        ctx.moveTo(left, bandY);
        ctx.lineTo(left + bandW, bandY);
        ctx.moveTo(left, bandY + WORK_BAND_H);
        ctx.lineTo(left + bandW, bandY + WORK_BAND_H);
      },
      { color: P.line, width: WEIGHT, alpha: q },
    );
    // Each record's rule fades in over 0.3 s as the band's head passes it: drawn whole with the band, each rule popped
    // in one frame, and at 0.12 s the motion audit still read seven pops on zh 41.03-41.47 at 10 to 30 levels a frame.
    for (let x = left + WORK_BAND_PITCH; x < left + bandW - 6; x += WORK_BAND_PITCH)
      line(x, bandY + 5, x, bandY + WORK_BAND_H - 5, {
        color: P.line,
        width: WEIGHT,
        alpha: q * ramp(t, outs[1] + (0.8 * (x - left)) / WORK_SPAN, 0.3),
      });
  }
  // The act leaves the beam's tail and runs out of the frame. It stands clear of the tail by a break, so it reads as
  // what leaves and never as the beam continuing: two collinear strokes would say one thing twice (clause 6, and the
  // round-3 judge's m2). It keeps the beam's ink because it is the beam's answer going out, not a second figure.
  const actIn = ramp(t, outs[2], 0.5),
    actFrom = right + WORK_BREAK,
    actTo = actFrom + (SCREEN.w - WORK_OUT - actFrom) * actIn;
  if (actIn > 0) line(actFrom, beamY, actTo, beamY, { color: P.ink, width: 2.5, alpha: q });
  // The three outputs, each named on its own word; the names take the name tone (P.muted, 71% of the focus), so the
  // beam keeps the frame's only 100% (picture-standard §4). 「判断」 is the word §六 puts over the beam.
  nameIn(judgeName, { x: SCREEN.w / 2 - judge.w / 2, y: judgeY, w: judge.w, h: judge.h }, {
    alpha: q * arrive(t, outs[0]),
  });
  nameIn(assetName, { x: SCREEN.w / 2 - asset.w / 2, y: assetY, w: asset.w, h: asset.h }, {
    alpha: q * arrive(t, outs[1]),
  });
  nameIn(actName, { x: actFrom, y: beamY - NAME_GAP - act.h, w: act.w, h: act.h }, {
    alpha: q * arrive(t, outs[2]),
  });
  nameIn(signalName, { x: SCREEN.w / 2 - signal.w / 2, y: signalY, w: signal.w, h: signal.h }, { alpha: q });
}
