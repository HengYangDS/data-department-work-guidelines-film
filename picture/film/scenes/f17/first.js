/* Scene 17, sentences 1 to 4: the comparison still running and the release window near; the researcher's escalation
 * as written, the request and stop sign, the corrected values in rust and when they became knowable unverified; the
 * result that could depend on information unavailable then; the file kept exploratory and the recommendation with
 * what is obtained meanwhile. Each sentence is one shot; sub-shots cut on a word of the sentence, and names stay in a
 * window of three rows with one role colour. */

import {
  WEIGHT,
  arrive,
  arriveAt,
  backtestCard,
  builtLabel,
  chartOf,
  documentMark,
  extensionTag,
  gearMark,
  later,
  openBoard,
  opens,
  personMark,
  saidAt,
  stopMark,
  trace,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { labelSize, line, measure } from "filmkit/drawing/strokes.js";
import { illustrative } from "../../framing/chapters.js";
import { beats } from "../../naming/lists.js";
import { LEADING, nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { at, partTimes } from "../../timing/anchors.js";
import { clauseStart } from "../../timing/cues.js";
import { clamp, mix, ramp } from "filmkit/timing/easing.js";
import { voiceTime } from "filmkit/timing/pauses.js";
import { shot } from "../../timing/shots.js";
import { LINE_Y, releaseLine } from "./case.js";
import { ats, inkAgent, ring, widest } from "./parts.js";

export const NOW_X = 795,
  AGENT_X = NOW_X - 90,
  WINDOW = [1140, 1360],
  BOARD = { left: 360, right: 1560, top: 256, bottom: 800, cuts: [448, 548, 630] },
  MARK_X = 520,
  TEXT_X = 630,
  SERIES = chartOf({ x0: 1250, x1: 1530, axis: 432, cy: 374, sy: 0.36 }),
  STEP = labelSize(LABEL) * LEADING;

export function firstShots(s, t, edge) {
  // S0 — the comparison still running, the report's release window near.
  {
    const [comparison, window, near] = ats(s, ["comparison", "window", "near"]),
      running = (voiceTime(t) - voiceTime(arriveAt(comparison))) * 0.8,
      lead = Math.max(opens(t, s), arrive(t, comparison)),
      g0 = shot(t, null, edge(1));
    if (g0 > 0) {
      illustrative(g0 * lead);
      releaseLine(g0 * lead);
      inkAgent(AGENT_X, 480, { alpha: g0 * lead });
      gearMark(NOW_X, 480, 24, { alpha: g0 * lead, turn: running });
      link(NOW_X, 506, NOW_X, LINE_Y - 18, { color: P.ink, width: WEIGHT, alpha: g0 * lead, end: false });
      line(NOW_X, LINE_Y - 16, NOW_X, LINE_Y + 16, { color: P.ink, width: WEIGHT, alpha: g0 * lead });
      extensionTag(NOW_X + 90, 420, g0 * lead);
      nameText(L("比对还在进行", "Comparison is still running"), NOW_X, 652, {
        alpha: g0 * arrive(t, comparison),
      });
      const w = g0 * arrive(t, window);
      line(WINDOW[0], LINE_Y, WINDOW[1], LINE_Y, { color: P.authority, width: WEIGHT * 2, alpha: w });
      line(WINDOW[0], LINE_Y - 18, WINDOW[0], LINE_Y + 18, { color: P.authority, width: WEIGHT, alpha: w });
      line(WINDOW[1], LINE_Y - 18, WINDOW[1], LINE_Y + 18, { color: P.authority, width: WEIGHT, alpha: w });
      nameText(L("报告的发布窗口", "The report’s release window"), (WINDOW[0] + WINDOW[1]) / 2, 652, {
        alpha: w,
      });
      const n = g0 * arrive(t, near);
      link(NOW_X + 8, LINE_Y, WINDOW[0] - 8, LINE_Y, {
        color: P.ink,
        width: WEIGHT,
        alpha: n,
        draw: { t, at: near },
        end: false,
      });
      nameText(L("已经临近", "Near"), (NOW_X + WINDOW[0]) / 2, 562, { alpha: n, size: NOTE, color: P.muted });
    }
  }

  // S1 — the escalation as written: the researcher's request, the vendor's correction and the unverified knowable time.
  {
    const [writes, vendor, knowable, unverified] = ats(s, ["writes", "vendor", "knowable", "unverified"]),
      request = L(
        ["这次历史模拟，", "暂不要准入", "修订后的价格历史"],
        ["Do not admit ", "the revised price history ", "for this historical simulation yet"],
      ),
      qt = partTimes(s, "not-yet", request),
      halt = qt[L(1, 0)],
      who = L("研究员写道", "The researcher writes"),
      left = 960 - (52 + widest(who)) / 2,
      knowName = L("从何时起能够知道", "When they became knowable"),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, writes);
        illustrative(lead);
        if (has("who")) {
          personMark(left + 16, 220, { alpha: lead, size: 0.75 });
          nameText(who, left + 52, 212, { align: "left", alpha: lead });
        }
        openBoard(BOARD.left, BOARD.right, BOARD.top, BOARD.bottom, lead, BOARD.cuts);
        stopMark(MARK_X, 290, 16, { alpha: g * arrive(t, halt) });
        request.forEach((v, k) => {
          if (has("Q" + k))
            nameText(v.trim(), TEXT_X, 276 + k * STEP, {
              align: "left",
              alpha: g * arrive(t, qt[k]),
              size: LABEL,
            });
        });
        if (has("V")) {
          const v = g * arrive(t, vendor),
            [a, b] = SERIES.window;
          line(SERIES.x0, SERIES.axis, SERIES.x1, SERIES.axis, { color: P.line, width: WEIGHT, alpha: v });
          trace(SERIES.published(SERIES.x0, a), { alpha: v });
          trace(SERIES.published(a, b), { alpha: v * mix(1, 0.62, later(t, vendor, 0.3)) });
          trace(SERIES.published(b, SERIES.x1), { alpha: v });
          trace(SERIES.revised(a, b), { color: P.unknown, alpha: v, draw: { t, at: vendor + 0.3 } });
          nameText(L(["供应商改动了", "以前的数值"], ["The vendor changed", "earlier values"]), (SERIES.x0 + SERIES.x1) / 2, 278, {
            alpha: v,
            size: NOTE,
          });
        }
        if (has("know")) {
          const k = g * arrive(t, knowable);
          ring(MARK_X, 396, { alpha: k, r: 16 });
          nameText(knowName, TEXT_X, 396, { align: "left", alpha: k, size: NOTE });
        }
        if (has("unv"))
          nameText(L("还没有核实", "Has not been verified"), TEXT_X + widest(knowName, NOTE) + 40, 396, {
            align: "left",
            alpha: g * arrive(t, unverified),
            size: NOTE,
            color: P.unknown,
          });
      },
      shots = [
        [edge(1), qt[0], ["who"]],
        [qt[0], qt[1], ["who", "Q0"]],
        [qt[1], qt[2], ["who", "Q0", "Q1"]],
        [qt[2], vendor, ["Q0", "Q1", "Q2"]],
        [vendor, knowable, ["Q2", "V"]],
        [knowable, unverified, ["V", "know"]],
        [unverified, edge(2), ["know", "unv"]],
      ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S2 — the result could depend on information unavailable at the simulated decision.
  {
    const [todayFile, depend] = ats(s, ["today-file", "depend"]),
      dependent = at(s, "depend", { end: true }),
      unavailable = saidAt(s, "depend", L("还没有的信息", "unavailable at the simulated decision")),
      g = shot(t, edge(2), edge(3));
    if (g > 0) {
      const lead = g * arrive(t, todayFile),
        parts = openBoard(BOARD.left, BOARD.right, BOARD.top, BOARD.bottom, lead, BOARD.cuts),
        mid = (parts[1][0] + parts[1][1]) / 2;
      illustrative(lead);
      backtestCard(MARK_X - 56, mid - 36, 112, 72, {
        alpha: g * arrive(t, todayFile),
        name: 0,
        on: ramp(t, depend, Math.max(0.4, dependent - depend)),
        rise: 28,
      });
      beats(t, MARK_X, mid, 70, [unavailable], { alpha: g * arrive(t, todayFile), color: P.unknown });
      builtLabel(
        t,
        L(
          ["结果可能依赖模拟决策时还没有的信息"],
          ["Could make the result depend on information", "unavailable at the simulated decision"],
        ),
        [en ? depend : Math.max(todayFile, depend - 0.27), unavailable],
        TEXT_X,
        mid,
        { align: "left", alpha: g, size: LABEL },
      );
    }
  }

  // S3 — the file kept exploratory, the recommendation, and what is obtained and rechecked meanwhile.
  {
    const [exploratory, recommend, obtain, recheck] = ats(s, ["exploratory", "recommend", "obtain", "recheck"]),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, exploratory),
          parts = openBoard(BOARD.left, BOARD.right, BOARD.top, BOARD.bottom, lead, BOARD.cuts),
          mid = (parts[2][0] + parts[2][1]) / 2;
        illustrative(lead);
        const e = g * arrive(t, exploratory);
        documentMark(MARK_X - 24, mid - 31, 48, 62, { alpha: e, rows: 2 });
        if (has("expl"))
          nameText(L("仍标为探索性的", "Kept exploratory"), TEXT_X, mid, { align: "left", alpha: e });
        if (has("rec")) {
          const advise = g * arrive(t, recommend);
          let adviseX = TEXT_X;
          for (const piece of L(
            ["建议这次发布", "不含这项历史结果"],
            ["Leave this historical result out of the planned release"],
          )) {
            nameText(piece, adviseX, 668, { align: "left", alpha: advise });
            adviseX += measure(piece, LABEL);
          }
        }
        const o = g * arrive(t, obtain);
        gearMark(MARK_X, 744, 18, {
          alpha: o,
          turn: clamp((voiceTime(t) - voiceTime(arriveAt(obtain))) / 3) * (Math.PI / 2),
        });
        if (has("obt"))
          nameText(L("取得更正前的快照和更正记录", "The earlier snapshot and correction history"), TEXT_X, 724, {
            align: "left",
            alpha: o,
            size: NOTE,
          });
        if (has("recheck"))
          nameText(L("重新核对可得时间", "Availability rechecked"), TEXT_X, 764, {
            align: "left",
            alpha: g * arrive(t, recheck),
            size: NOTE,
          });
      },
      shots = [
        [edge(3), recommend, ["expl"]],
        [recommend, obtain, en ? ["expl", "rec"] : ["rec"]],
        [obtain, recheck, ["rec", "obt"]],
        [recheck, edge(4), en ? ["rec", "obt", "recheck"] : ["obt", "recheck"]],
      ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }
}
