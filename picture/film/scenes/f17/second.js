/* Scene 17, sentences 5 to 7: the release proceeding with hindsight not presented as point-in-time evidence, or the
 * result rescheduled; the decision owner who must choose before the release window, evidence gathering continuing and
 * the use staying pending; and the guidelines' four parts of an escalation, each named with its force. Each sentence is
 * one shot; sub-shots cut on a word of the sentence, and names stay in a window of three rows with one role colour. */

import {
  WEIGHT,
  arrive,
  arriveAt,
  backtestCard,
  force,
  gearMark,
  later,
  openBoard,
  personMark,
  saidAt,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { cross } from "../../drawing/symbols.js";
import { labelSize, line, measure } from "filmkit/drawing/strokes.js";
import { illustrative } from "../../framing/chapters.js";
import { LEADING, nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L } from "filmkit/timeline.js";
import { voiceTime } from "filmkit/timing/pauses.js";
import { shot } from "../../timing/shots.js";
import { CARD, LINE_Y, PAGE_X, releaseLine, releaseMark, resultCard, windowMark } from "./case.js";
import { BOARD } from "./first.js";
import { ats, inkAgent, widest } from "./parts.js";

const LATER_X = 1420,
  OWNER_X = 960,
  WINDOW_2 = [1020, 1240],
  GEAR_X = L(690, 660),
  ROWS = [2, 1, 1, 3],
  STEP = labelSize(LABEL) * LEADING;

export function secondShots(s, t, edge) {
  // S4 — the release proceeds, hindsight refused as point-in-time evidence; or the result rescheduled, with its delay.
  {
    const [proceeds, hindsight, reschedule, delays, deadline] = ats(s, [
        "proceeds",
        "hindsight",
        "reschedule",
        "delays",
        "deadline",
      ]),
      asEvidence = saidAt(s, "hindsight", L("当成当时的证据", "as point-in-time evidence")),
      crossX = (CARD.x + 140 + PAGE_X - 44) / 2,
      midX = (PAGE_X + LATER_X) / 2,
      dLines = [L("代价是推迟，", "Delays it ").trim(), L("并要重新定期限", "and requires a new deadline")],
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, proceeds);
        illustrative(lead);
        releaseLine(lead);
        if (has("proceeds")) {
          releaseMark(lead);
          nameText(L("发布照常进行", "The release proceeds"), PAGE_X, 438, { alpha: lead });
        }
        if (has("hindsight")) {
          const h = g * arrive(t, hindsight);
          resultCard(h);
          nameText(L("事后的信息", "Hindsight"), CARD.x + CARD.w / 2, CARD.y - 30, { alpha: h, color: P.unknown });
        }
        if (has("asEv")) {
          const refused = g * arrive(t, asEvidence);
          link(CARD.x + 140, CARD.y + CARD.h + 4, PAGE_X - 44, 515, {
            route: "vh",
            width: WEIGHT,
            alpha: refused,
            draw: { t, at: asEvidence },
          });
          cross(crossX, 515, 26, { alpha: g * later(t, asEvidence, 0.4), width: WEIGHT });
          nameText(L("当成当时的证据", "As point-in-time evidence"), crossX, 558, { alpha: refused, size: NOTE });
        }
        if (has("resched")) {
          const r = g * arrive(t, reschedule);
          link(CARD.x + CARD.w, CARD.y + 20, LATER_X, LINE_Y - 12, {
            route: "hv",
            width: WEIGHT,
            alpha: r,
            draw: { t, at: reschedule },
          });
          nameText(L("这项结果改期发布", "Reschedule this result"), (CARD.x + CARD.w + LATER_X) / 2, CARD.y - 14, {
            alpha: r,
          });
        }
        if (has("delays")) {
          const d = g * arrive(t, delays);
          link(PAGE_X + 8, LINE_Y, LATER_X - 8, LINE_Y, {
            color: P.ink,
            width: WEIGHT,
            alpha: d,
            draw: { t, at: delays },
            end: false,
          });
          nameText(dLines[0], midX, 632, { align: "center", alpha: d, size: LABEL });
        }
        if (has("deadline")) {
          line(LATER_X, LINE_Y - 18, LATER_X, LINE_Y + 18, {
            color: P.ink,
            width: WEIGHT,
            alpha: g * arrive(t, deadline),
          });
          nameText(dLines[1], midX, 632 + STEP, { align: "center", alpha: g * arrive(t, deadline), size: LABEL });
        }
      },
      shots = [
        [edge(4), hindsight, ["proceeds"]],
        [hindsight, asEvidence, ["proceeds", "hindsight"]],
        [asEvidence, reschedule, ["proceeds", "hindsight", "asEv"]],
        [reschedule, delays, ["hindsight", "resched"]],
        [delays, deadline, ["hindsight", "resched", "delays"]],
        [deadline, edge(5), ["hindsight", "delays", "deadline"]],
      ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S5 — the decision owner must choose before the release window; evidence gathering continues; the use stays pending.
  {
    const [owner, choose, continues, pending] = ats(s, ["owner", "choose", "continues", "pending"]),
      running = (voiceTime(t) - voiceTime(arriveAt(continues))) * 0.8,
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, owner),
          c = g * arrive(t, choose);
        illustrative(lead);
        releaseLine(c);
        if (has("owner")) {
          personMark(OWNER_X, 330, { alpha: lead, color: P.authority });
          nameText(L("这项用途的决策负责人", "The decision owner for this use"), OWNER_X, 394, { alpha: lead });
          link(OWNER_X, 432, OWNER_X, LINE_Y - 20, {
            color: P.authority,
            width: WEIGHT,
            alpha: c,
            draw: { t, at: choose },
            end: false,
          });
          line(OWNER_X, LINE_Y - 16, OWNER_X, LINE_Y + 16, { color: P.authority, width: WEIGHT, alpha: c });
        }
        if (has("owner") || has("choose")) windowMark(WINDOW_2, c, { ends: false });
        if (has("choose"))
          nameText(L("要在发布窗口之前选择", "Must choose before the release window"), L(OWNER_X - 4, OWNER_X + 16), 648, {
            align: "left",
            alpha: c,
          });
        if (has("cont")) {
          const g2 = g * arrive(t, continues);
          inkAgent(GEAR_X - 80, 520, { alpha: g2 });
          gearMark(GEAR_X, 520, 22, { alpha: g2, turn: running });
          link(GEAR_X, 544, GEAR_X, LINE_Y - 4, { color: P.ink, width: WEIGHT, alpha: g2, end: false });
          nameText(
            L("证据收集在现有委托内继续", ["Evidence gathering continues", "within the existing delegation"]),
            GEAR_X,
            648 - labelSize(LABEL) / 2,
            { alpha: g2, valign: "top" },
          );
        }
        if (has("pending")) {
          const p = g * arrive(t, pending);
          backtestCard(1360, 420, 160, 90, { alpha: p, name: 0, on: 0, rise: 36 });
          nameText(L("保持待定", "The use stays pending"), 1440, 546, { alpha: p });
        }
      },
      shots = [
        [edge(5), choose, ["owner"]],
        [choose, continues, ["owner", "choose"]],
        [continues, pending, ["choose", "cont"]],
        [pending, edge(6), ["cont", "pending"]],
      ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S6 — the guidelines' four parts of an escalation, each named with its force.
  {
    const [fourParts, risk, impact, containment, options, should, decides] = ats(s, [
        "four-parts",
        "risk",
        "impact",
        "containment",
        "options",
        "should",
        "decides",
      ]),
      [first, , last] = BOARD.cuts,
      cuts = [first, (first + last) / 2, last],
      edges = [BOARD.top, ...cuts, BOARD.bottom],
      parts = edges.slice(0, -1).map((y, i) => [y, edges[i + 1]]),
      PART_MID = parts.map(([y0, y1]) => (y0 + y1) / 2),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g,
          mid = (i) => PART_MID[i],
          shouldBar = g * arrive(t, should),
          rows = [
            ["risk", L("风险", "The risk"), mid(0), risk, "must"],
            ["impact", L("影响", "The impact"), mid(1), impact, "should"],
            ["contain", L("已做的控制", "The containment attempted"), mid(2), containment, "should"],
            ["options", L("方案和建议", "The options and the recommendation"), mid(3) - 26, options, "should"],
            ["decides", L("由谁在何时之前决定", "Who must decide, by when"), mid(3) + 26, decides, "must"],
          ],
          rowKeys = [["risk"], ["impact"], ["contain"], ["options", "decides"]];
        if (has("head")) {
          openBoard(BOARD.left, BOARD.right, BOARD.top, BOARD.bottom, lead, cuts);
          nameText(
            L("指南给上报定的四个部分", "The four parts the guidelines set for an escalation"),
            960,
            212,
            { alpha: lead },
          );
        }
        parts.forEach(([y0, y1], k) => {
          if (!rowKeys[k].some(has)) return;
          const n = ROWS[k],
            a = g * arrive(t, [risk, impact, containment, options][k]);
          for (let r = 0; r < n; r++) {
            const ry = (y0 + y1) / 2 + (r - (n - 1) / 2) * 40;
            line(1040, ry, r % 2 ? 1320 : 1460, ry, { color: P.ink, width: WEIGHT, alpha: a * 0.3 });
          }
        });
        for (const [key, name, y, word, kind] of rows) {
          if (!has(key)) continue;
          const a = g * arrive(t, word);
          force(kind, BOARD.left + 96, y, 30, kind === "must" ? a : Math.min(a, shouldBar));
          nameText(name, BOARD.left + 120, y, { align: "left", alpha: a });
        }
      },
      shots = [
        [edge(6), risk, ["head"]],
        [risk, impact, ["head", "risk"]],
        [impact, containment, ["head", "risk", "impact"]],
        [containment, options, ["risk", "impact", "contain"]],
        [options, decides, ["impact", "contain", "options"]],
        [decides, null, ["contain", "options", "decides"]],
      ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }
}
