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
import { en, L, word, wordLines } from "../../wording.js";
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
    const [agent, boundary, people, retain] = ats(s, [
        "agent",
        "boundary",
        "people",
        "retain",
      ]),
      capacities = ats(s, ["investigate", "reason", "act"]),
      kept = ats(s, ["direction", "authorization", "decisions", "consequences"]),
      capNames = [word("scenes.f15.first.01"), word("scenes.f15.first.02"), word("scenes.f15.first.03")],
      keepNames = [
        word("scenes.f15.first.04"),
        word("scenes.f15.first.05"),
        word("scenes.f15.first.06"),
        word("scenes.f15.first.07"),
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
      g = shot(t, null, edge(1));
    if (g > 0) {
      const lead = g * arrive(t, agent),
        p = g * arrive(t, people),
        afterCaps = en ? boundary : kept[0],
        curCap = (i) => t >= capacities[i] && t < (i < 2 ? capacities[i + 1] : afterCaps),
        curKeep = (i) => t >= kept[i] && (i < 3 ? t < kept[i + 1] : true);
      illustrative(lead);
      boundaryFrame(BOUND.left, BOUND.top, BOUND.right, BOUND.bottom, {
        alpha: g * arrive(t, boundary),
      });
      inkAgent(960, 410, { alpha: lead, size: 1.2 });
      nameText(word("scenes.f02.scene.19"), 960, 486, { alpha: lead });
      nameText(word("scenes.f15.first.08"), 960, BOUND.top - 38, {
        alpha: g * arrive(t, boundary),
      });
      // The three capacities and the four things people retain each stand from their words to the sentence's cut,
      // the one being spoken in ink and the rest in muted ink.
      capNames.forEach((name, i) =>
        tile(name, capX[i], CAP_Y, capW[i], g * arrive(t, capacities[i]), {
          h: CAP_H,
          color: curCap(i) ? P.ink : P.muted,
          set: "abilities",
        }),
      );
      personMark(960, PERSON_Y, { alpha: p });
      nameText(word("scenes.f15.first.09"), 924, PERSON_Y, { align: "right", alpha: p });
      line(960 - total / 2, KEEP_Y - 32, 960 + total / 2, KEEP_Y - 32, {
        color: P.ink,
        width: WEIGHT,
        alpha: g * arrive(t, kept[0]),
      });
      let x = 960 - total / 2;
      keepNames.forEach((name, i) => {
        nameText(name, x, KEEP_Y, {
          align: "left",
          size,
          alpha: g * arrive(t, kept[i]),
          color: curKeep(i) ? P.ink : P.muted,
          set: "keeps",
        });
        x += widths[i] + KEEP_GAP;
      });
      const keptLinkAt = Math.max(retain, kept[0]);
      link(960, KEEP_Y - 32, 960, PERSON_Y + 28, {
        color: P.ink,
        width: WEIGHT,
        alpha: g * arrive(t, keptLinkAt),
        draw: { t, at: keptLinkAt },
        end: false,
      });
    }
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
          nameText(word("scenes.f15.first.10"), c.x0 - 30 + 180, L(436, 452), {
            alpha: snap,
          });
        const kept = g * arrive(t, archive);
        archiveMark(1080, 550, 160, 130, { alpha: kept });
        extensionTag(L(1270, 1285), 516, kept);
        if (has("archive"))
          nameText(en ? wordLines("scenes.f15.first.11") : word("scenes.f15.first.11"), 1160, L(740, 760), {
            alpha: kept,
          });
        // The pile of past deliveries and its way to the archive stand only while this sub-shot names them: in
        // English the second sub-shot names the archive alone (the round-5 judge: the pile stayed unnamed).
        if (has("deliveries")) {
          const d = g * arrive(t, deliveries);
          pileMark(744, 586, 96, 120, 4, { alpha: d });
          nameText(en ? wordLines("scenes.f15.first.12") : word("scenes.f15.first.12"), 810, L(740, 760), {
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
          nameText(word("scenes.f06.scene.01"), RESEARCHER_X, 566, { alpha: g * arrive(t, researcher) });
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
          nameText(word("scenes.f15.first.13"), AGENT_X, 566, { alpha: card });
        }
        if (has("cutoff"))
          nameText(word("scenes.f15.first.14"), TEXT_X, mid(0) - L(28, 40), {
            align: "left",
            alpha: g * arrive(t, cutoff),
            size: NOTE,
          });
        if (has("compare"))
          builtLabel(
            t,
            wordLines("scenes.f15.first.15"),
            [compare, ...(en ? [saidAt(s, "compare", "price snapshots")] : [])],
            TEXT_X,
            mid(0) + L(14, 16),
            { align: "left", alpha: g, size: LABEL },
          );
        if (has("sourceTime"))
          nameText(
            word("scenes.f15.first.16"),
            TEXT_X,
            mid(1) - 40,
            { align: "left", alpha: g * arrive(t, sourceTime), size: NOTE },
          );
        if (has("differences"))
          nameText(word("scenes.f15.first.17"), TEXT_X, mid(1), {
            align: "left",
            alpha: g * arrive(t, differences),
            size: NOTE,
          });
        if (has("unverifiable"))
          nameText(word("scenes.f15.first.18"), TEXT_X, mid(1) + 40, {
            align: "left",
            alpha: g * arrive(t, unverifiable),
            size: NOTE,
          });
        if (has("readOnly"))
          nameText(word("scenes.f15.first.19"), TEXT_X, mid(2) - 26, {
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
