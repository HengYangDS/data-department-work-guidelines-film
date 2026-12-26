/* Scene 15, sentences 1 to 3: within a delegated boundary the Agent extends people's investigation, reasoning and
 * action, while people keep direction, authorization, decisions and responsibility; the earlier snapshots come from
 * the vendor's past deliveries as the research team archived them; and the researcher's delegation, written into the
 * delegation card's parts. Each sentence is one shot; sub-shots cut on a word of the sentence, and names stay in a
 * window of three rows with one role colour. */

import {
  WEIGHT,
  archiveMark,
  arrive,
  boundaryFrame,
  builtLabel,
  chartOf,
  delegationCard,
  extensionTag,
  personMark,
  pileMark,
  saidAt,
  tile,
  trace,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { box, line, measure } from "filmkit/drawing/strokes.js";
import { illustrative } from "../../framing/chapters.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { shot } from "../../timing/shots.js";
import { ats, inkAgent, widest } from "./parts.js";

const BOUND = { left: 810, right: 1110, top: 330, bottom: 520 },
  PERSON_Y = 664,
  KEEP_Y = 772,
  KEEP_GAP = L(47, 44),
  CAP_Y = 562,
  CAP_H = 56,
  CAP_GAP = 28,
  SNAPSHOT = chartOf({ x0: 810, x1: 1110, axis: 380, cy: 320, sy: 0.32 }),
  CARD = { left: L(660, 690), right: L(1300, 1330), top: 262, bottom: 790 },
  TEXT_X = CARD.left + 40,
  RESEARCHER_X = CARD.left - L(90, 130),
  AGENT_X = CARD.right + 90;

export function firstShots(s, t, edge) {
  // S0 — the Agent inside its delegated boundary, the three capacities people hold below it, and what people retain.
  {
    const [agent, boundary, extend, people, retain] = ats(s, [
        "agent",
        "boundary",
        "extends",
        "people",
        "retain",
      ]),
      capacities = ats(s, ["investigate", "reason", "act"]),
      kept = ats(s, ["direction", "authorization", "decisions", "consequences"]),
      capNames = [L("调查", "Investigate"), L("推理", "Reason"), L("行动能力", "Act")],
      keepNames = [
        L("方向", "Direction"),
        L("授权", "Authorization"),
        L("决定", "Decisions"),
        L("对后果的责任", "Responsibility for consequences"),
      ],
      capW = capNames.map((v) => 40 + measure(v, NOTE)),
      capTotal = capW.reduce((a, b) => a + b, 0) + CAP_GAP * (capNames.length - 1),
      capX = capW.map(
        (_, i) =>
          960 -
          capTotal / 2 +
          capW.slice(0, i).reduce((a, b) => a + b, 0) +
          CAP_GAP * i +
          capW[i] / 2,
      ),
      size = L(LABEL, NOTE),
      widths = keepNames.map((v) => widest(v, size)),
      total = widths.reduce((a, b) => a + b, 0) + KEEP_GAP * (keepNames.length - 1),
      lead = (g) => g * arrive(t, agent),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k);
        illustrative(lead(g));
        if (has("A") && has("B"))
          boundaryFrame(BOUND.left, BOUND.top, BOUND.right, BOUND.bottom, {
            alpha: g * arrive(t, boundary),
          });
        if (has("A")) {
          inkAgent(960, 410, { alpha: lead(g), size: 1.2 });
          nameText(L("智能体", "Agents"), 960, 486, { alpha: lead(g) });
        }
        if (has("B"))
          nameText(L("委托的边界", "A delegated boundary"), 960, BOUND.top - 38, {
            alpha: g * arrive(t, boundary),
          });
        capNames.forEach((name, i) => {
          if (has("C" + i))
            tile(name, capX[i], CAP_Y, capW[i], g * arrive(t, capacities[i]), { h: CAP_H });
        });
        if (has("P")) {
          const p = g * arrive(t, people);
          personMark(960, PERSON_Y, { alpha: p });
          nameText(L("人", "People"), 924, PERSON_Y, { align: "right", alpha: p });
        }
        if (keepNames.some((_, i) => has("K" + i))) {
          line(960 - total / 2, KEEP_Y - 32, 960 + total / 2, KEEP_Y - 32, {
            color: P.ink,
            width: WEIGHT,
            alpha: g * arrive(t, kept[0]),
          });
          let x = 960 - total / 2;
          keepNames.forEach((name, i) => {
            if (has("K" + i))
              nameText(name, x, KEEP_Y, {
                align: "left",
                size,
                alpha: g * arrive(t, kept[i]),
              });
            x += widths[i] + KEEP_GAP;
          });
          const keptLinkAt = Math.max(retain, kept[0]);
          if (has("P"))
            link(960, KEEP_Y - 32, 960, PERSON_Y + 28, {
              color: P.ink,
              width: WEIGHT,
              alpha: g * arrive(t, keptLinkAt),
              draw: { t, at: keptLinkAt },
              end: false,
            });
        }
      },
      shots = en
        ? [
            [null, agent, []],
            [agent, people, ["A"]],
            [people, capacities[0], ["A", "P"]],
            [capacities[0], capacities[1], ["P", "C0"]],
            [capacities[1], capacities[2], ["P", "C0", "C1"]],
            [capacities[2], boundary, ["P", "C1", "C2"]],
            [boundary, kept[0], ["A", "B", "P"]],
            [kept[0], kept[1], ["P", "K0"]],
            [kept[1], kept[2], ["P", "K0", "K1"]],
            [kept[2], kept[3], ["P", "K1", "K2"]],
            [kept[3], edge(1), ["P", "K2", "K3"]],
          ]
        : [
            [null, agent, []],
            [agent, boundary, ["A"]],
            [boundary, people, ["A", "B"]],
            [people, capacities[0], ["A", "B", "P"]],
            [capacities[0], capacities[1], ["P", "C0"]],
            [capacities[1], capacities[2], ["P", "C0", "C1"]],
            [capacities[2], kept[0], ["P", "C1", "C2"]],
            [kept[0], kept[1], ["P", "K0"]],
            [kept[1], kept[2], ["P", "K0", "K1"]],
            [kept[2], kept[3], ["P", "K1", "K2"]],
            [kept[3], edge(1), ["P", "K2", "K3"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S1 — the earlier snapshots over the vendor's past deliveries and the research team's archive of them.
  {
    const [earlier, archive, deliveries] = ats(s, ["earlier", "archive", "deliveries"]),
      c = SNAPSHOT,
      up = L(1100, 1124),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k);
        illustrative(g * arrive(t, Math.min(earlier, deliveries)));
        const snap = g * arrive(t, earlier);
        box(c.x0 - 30, 254, 360, 150, { fill: P.row, stroke: P.line, width: WEIGHT, alpha: snap, radius: 8 });
        line(c.x0, c.axis, c.x1, c.axis, { color: P.line, width: WEIGHT, alpha: snap });
        trace(c.published(c.x0, c.x1), { alpha: snap });
        if (has("earlier"))
          nameText(L("更正之前的快照", "The earlier snapshots"), c.x0 - 30 + 180, L(436, 452), {
            alpha: snap,
          });
        const kept = g * arrive(t, archive);
        archiveMark(1080, 550, 160, 130, { alpha: kept });
        extensionTag(L(1270, 1285), 516, kept);
        if (has("archive"))
          nameText(L("研究部存档", ["The research team", "archived them"]), 1160, L(740, 760), {
            alpha: kept,
          });
        // The pile of past deliveries and its way to the archive stand only while this sub-shot names them: in
        // English the second sub-shot names the archive alone (the round-5 judge: the pile stayed unnamed).
        if (has("deliveries")) {
          const d = g * arrive(t, deliveries);
          pileMark(744, 586, 96, 120, 4, { alpha: d });
          nameText(L("供应商历次交付", ["The vendor’s", "past deliveries"]), 810, L(740, 760), {
            alpha: d,
          });
          link(880, 620, 1066, 620, {
            width: WEIGHT,
            alpha: g * arrive(t, Math.max(deliveries, archive)),
            draw: { t, at: Math.max(deliveries, archive) },
          });
        }
        link(up, 544, up, 410, {
          width: WEIGHT,
          alpha: g * arrive(t, Math.max(earlier, archive)),
          draw: { t, at: Math.max(earlier, archive) },
        });
      },
      shots = en
        ? [
            [edge(1), archive, ["earlier", "deliveries"]],
            [archive, edge(2), ["earlier", "archive"]],
          ]
        : [[edge(1), edge(2), ["earlier", "archive", "deliveries"]]];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S2 — the researcher's delegation, written into the card's parts, the Agent at its right side.
  {
    const [researcher, delegates, cutoff, compare, readOnly, sourceTime, differences, unverifiable] = ats(s, [
        "researcher",
        "delegates",
        "cutoff",
        "compare",
        "read-only",
        "source-time",
        "differences",
        "unverifiable",
      ]),
      cardAt = Math.min(delegates, cutoff, compare),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k);
        illustrative(g * arrive(t, researcher));
        const card = g * arrive(t, cardAt),
          parts = delegationCard(CARD.left, CARD.right, CARD.top, CARD.bottom, card, { strip: 0 }),
          mid = (k) => (parts[k][0] + parts[k][1]) / 2;
        if (has("researcher")) {
          personMark(RESEARCHER_X, 500, { alpha: g * arrive(t, researcher) });
          nameText(L("研究员", "The researcher"), RESEARCHER_X, 566, { alpha: g * arrive(t, researcher) });
          link(RESEARCHER_X + 40, 500, CARD.left - 8, 500, {
            width: WEIGHT,
            alpha: card,
            draw: { t, at: cardAt },
            end: false,
          });
        }
        if (has("agent")) {
          link(CARD.right + 8, 500, AGENT_X - 34, 500, {
            width: WEIGHT,
            alpha: card,
            draw: { t, at: cardAt },
            end: false,
          });
          inkAgent(AGENT_X, 500, { alpha: card });
          nameText(L("智能体", "The Agent"), AGENT_X, 566, { alpha: card });
        }
        if (has("cutoff"))
          nameText(L("按研究截止时点", "For the research cutoff"), TEXT_X, mid(0) - L(28, 40), {
            align: "left",
            alpha: g * arrive(t, cutoff),
            size: NOTE,
          });
        if (has("compare"))
          builtLabel(
            t,
            L(["比对供应商更正前后的价格快照"], ["Earlier and revised", "price snapshots"]),
            [compare, ...(en ? [saidAt(s, "compare", "price snapshots")] : [])],
            TEXT_X,
            mid(0) + L(14, 16),
            { align: "left", alpha: g, size: LABEL },
          );
        if (has("sourceTime"))
          nameText(
            L("每个数值的来源和观察时间", "Each value’s source and observation time"),
            TEXT_X,
            mid(1) - 40,
            { align: "left", alpha: g * arrive(t, sourceTime), size: NOTE },
          );
        if (has("differences"))
          nameText(L("差异", "The differences"), TEXT_X, mid(1), {
            align: "left",
            alpha: g * arrive(t, differences),
            size: NOTE,
          });
        if (has("unverifiable"))
          nameText(L("无法核实的部分", "What cannot be verified"), TEXT_X, mid(1) + 40, {
            align: "left",
            alpha: g * arrive(t, unverifiable),
            size: NOTE,
          });
        if (has("readOnly"))
          nameText(L("只读", "Read-only"), TEXT_X, mid(2) - 26, {
            align: "left",
            alpha: g * arrive(t, readOnly),
          });
      },
      shots = en
        ? [
            [edge(2), researcher, []],
            [researcher, compare, ["researcher"]],
            [compare, cutoff, ["researcher", "compare"]],
            [cutoff, readOnly, ["compare", "cutoff"]],
            [readOnly, sourceTime, ["cutoff", "readOnly"]],
            [sourceTime, differences, ["cutoff", "readOnly", "sourceTime"]],
            [differences, unverifiable, ["readOnly", "sourceTime", "differences"]],
            [unverifiable, edge(3), ["sourceTime", "differences", "unverifiable"]],
          ]
        : [
            [edge(2), researcher, []],
            [researcher, delegates, ["researcher"]],
            [delegates, cutoff, ["researcher", "agent"]],
            [cutoff, compare, ["researcher", "agent", "cutoff"]],
            [compare, readOnly, ["agent", "cutoff", "compare"]],
            [readOnly, sourceTime, ["cutoff", "compare", "readOnly"]],
            [sourceTime, differences, ["compare", "readOnly", "sourceTime"]],
            [differences, unverifiable, ["readOnly", "sourceTime", "differences"]],
            [unverifiable, edge(3), ["sourceTime", "differences", "unverifiable"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }
}
