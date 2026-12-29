/* Scene 24, sentences 6 to 8: the model review lead checks the narrowed backtest against the conditions and accepts
 * it, with the dates it covers, the dates still unproved and the missing snapshots; the aim of learning is the next
 * failure found earlier, judged more easily, needing less manual rescue; someone proposes archiving every delivery as a
 * department rule, one anomaly is no trend until its pattern, impact and direction are checked, then a remedy. Each
 * sentence is one shot; sub-shots cut on a word of the sentence, and names hold to three rows with one role colour. */

import {
  WEIGHT,
  arrive,
  backtestCard,
  chartOf,
  documentMark,
  extensionTag,
  force,
  gearMark,
  neededRing,
  personMark,
  refusedName,
  tile,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { check } from "../../drawing/symbols.js";
import { box, line, measure } from "filmkit/drawing/strokes.js";
import { illustrative } from "../../framing/chapters.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { P } from "../../palette.js";
import { en, L, word } from "../../wording.js";
import { shot } from "../../timing/shots.js";
import { ats, ring, soon } from "./parts.js";

const DATES = chartOf({ x0: 740, x1: 1180, axis: 300, cy: 300, sy: 0.3 }),
  GAP = [(DATES.window[0] + DATES.window[1]) / 2, DATES.window[1]],
  ACC = { band: 290, card: 330, cardH: 150, person: L(640, 600), way: L(770, 730), cardX: L(760, 790) },
  AIM_X = L([800, 1120, 1440], [762, 1117, 1472]),
  AIM_W = L(300, 340),
  SPINE = L(620, 580),
  LY = 90;

export function secondShots(s, t, edge) {
  // S5 — the model review lead accepts the narrowed backtest, its covered and unproved dates, the missing snapshots.
  {
    const [acceptor, compares, accepted, narrowed, covers, unproved, researcher, vendor, missing] = ats(s, [
        "acceptor",
        "compares",
        "accepted",
        "narrowed",
        "covers",
        "unproved",
        "researcher",
        "vendor",
        "missing",
      ]),
      cAt = L(soon(s, narrowed, compares, 1.35), narrowed),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, acceptor);
        illustrative(lead);
        if (has("acceptor")) {
          personMark(960, ACC.person, { color: P.authority, alpha: lead, outline: true });
          if (!has("card"))
            nameText(word("scenes.f24.second.01"), 1000, ACC.person, {
              align: "left",
              alpha: lead,
            });
        }
        if (has("compares"))
          nameText(
            word("scenes.f24.second.02"),
            L(936, 920),
            L(ACC.card + ACC.cardH + 44, ACC.person - 14),
            { align: "right", alpha: g * arrive(t, compares), size: NOTE, color: P.muted },
          );
        if (has("card")) {
          const c = g * arrive(t, cAt);
          backtestCard(ACC.cardX, ACC.card, 340, ACC.cardH, { alpha: c, name: 0, dashed: 1, rise: 80 });
          extensionTag(ACC.cardX + 460, ACC.card + 30, c, "left");
        }
        if (has("narrowName"))
          nameText(word("scenes.f24.second.03"), ACC.cardX - 20, ACC.card + ACC.cardH / 2, {
            align: "right",
            alpha: g * arrive(t, narrowed),
          });
        if (has("accepted")) {
          const ok = g * arrive(t, accepted);
          link(960, ACC.person - 52, 960, ACC.card + ACC.cardH + 8, {
            color: P.authority,
            width: WEIGHT,
            alpha: ok,
            draw: { t, at: accepted },
          });
          check(1080, ACC.card + 40, 36, {
            color: P.authority,
            alpha: ok,
            draw: { t, at: accepted },
            width: WEIGHT,
          });
          nameText(
            word("scenes.f24.second.04"),
            L(984, 940),
            L(ACC.card + ACC.cardH + 44, (ACC.person - 52 + ACC.card + ACC.cardH + 8) / 2),
            { align: word("scenes.f24.second.05"), alpha: ok, size: NOTE, color: P.authority },
          );
        }
        if (has("covers") || has("unproved")) {
          const cov = g * arrive(t, covers),
            un = g * arrive(t, unproved);
          line(DATES.x0, ACC.band, GAP[0] - 10, ACC.band, { color: P.ink, width: WEIGHT * 2, alpha: cov });
          line(GAP[0], ACC.band, GAP[1], ACC.band, { color: P.unknown, width: WEIGHT * 2, alpha: un });
          line(GAP[1] + 10, ACC.band, DATES.x1, ACC.band, { color: P.ink, width: WEIGHT * 2, alpha: cov });
          nameText(word("scenes.f24.second.06"), DATES.x0 - 20, ACC.band, {
            align: "right",
            alpha: cov,
            size: NOTE,
            color: P.evidence,
          });
          if (has("unproved"))
            nameText(word("scenes.f24.second.07"), DATES.x1 + 20, ACC.band, {
              align: "left",
              alpha: un,
              size: NOTE,
              color: P.unknown,
            });
        }
        if (has("researcher")) {
          const r = g * arrive(t, researcher);
          personMark(700, ACC.way, { alpha: r });
          nameText(word("scenes.f06.scene.01"), 666, ACC.way + 4, { align: "right", alpha: r });
        }
        if (has("vendor")) {
          const v = g * arrive(t, vendor);
          link(740, ACC.way, 1150, ACC.way, { width: WEIGHT, alpha: v, draw: { t, at: vendor } });
          documentMark(1160, ACC.way - 36, 58, 74, { alpha: v, rows: 2 });
          nameText(word("scenes.f21.second.08"), 1236, ACC.way + 4, { align: "left", alpha: v });
        }
        if (has("missing")) {
          const m = g * arrive(t, missing);
          neededRing(950, ACC.way - 42, { alpha: m });
          nameText(word("scenes.f24.second.08"), 950, ACC.way + 38, { alpha: m, size: NOTE });
        }
      },
      shots = en
        ? [
            [edge(5), narrowed, ["acceptor"]],
            [narrowed, compares, ["acceptor", "card", "narrowName"]],
            [compares, accepted, ["acceptor", "compares", "card", "narrowName"]],
            [accepted, covers, ["compares", "card", "narrowName", "accepted"]],
            [covers, unproved, ["card", "narrowName", "covers"]],
            [unproved, researcher, ["card", "narrowName", "covers", "unproved"]],
            [researcher, missing, ["card", "narrowName", "researcher"]],
            [missing, vendor, ["researcher", "missing"]],
            [vendor, edge(6), ["researcher", "vendor", "missing"]],
          ]
        : [
            [edge(5), compares, ["acceptor"]],
            [compares, accepted, ["acceptor", "compares", "card"]],
            [accepted, narrowed, ["compares", "card", "accepted"]],
            [narrowed, covers, ["card", "narrowName", "accepted"]],
            [covers, unproved, ["card", "narrowName", "covers"]],
            [unproved, researcher, ["card", "narrowName", "covers", "unproved"]],
            [researcher, vendor, ["card", "narrowName", "researcher"]],
            [vendor, missing, ["researcher", "vendor"]],
            [missing, edge(6), ["researcher", "vendor", "missing"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S6 — the aim of learning, the next failure and its three aims. The three aims stand as one row of three tiles,
  // each on its own words; in en the aims, the title and the next failure all stand to the sentence's cut.
  {
    const [purpose, next] = ats(s, ["purpose", "next"]),
      aims = ats(s, ["earlier", "easier", "less-rescue"]),
      nx = 470,
      rule = [nx - 30, AIM_X[2] + AIM_W / 2],
      cur = (i) => t >= aims[i] && (i < 2 ? t < aims[i + 1] : true),
      pieces = en
        ? ["Earlier", "Judge it more easily", "Need less manual rescue"]
        : ["更早被发现", "更容易判断", "更少依赖人工补救"],
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, purpose);
        if (has("title")) {
          nameText(word("scenes.f24.second.09"), (rule[0] + rule[1]) / 2, LY + 290, { alpha: lead });
          line(rule[0], LY + 330, rule[1], LY + 330, { color: P.line, width: WEIGHT, alpha: lead });
        }
        if (has("next")) {
          const n = g * arrive(t, next);
          box(nx - 30, LY + 440, 60, 60, { stroke: P.unknown, width: WEIGHT, alpha: n, radius: 30 });
          nameText(word("scenes.f24.second.10"), nx, LY + 540, {
            alpha: n,
            ...(en ? { color: t >= next && t < aims[0] ? P.ink : P.muted } : {}),
          });
          // The spine and the ring's way join the ring to the title's rule: both stand only while all three do,
          // so no line hangs from a rule that has left or ends with no ring.
          if (has("title") && has("a0")) {
            line(SPINE, LY + 330, SPINE, LY + 470, {
              color: P.line,
              width: WEIGHT,
              alpha: lead * arrive(t, aims[0]),
            });
            link(nx + 34, LY + 470, SPINE, LY + 470, {
              width: WEIGHT,
              alpha: g * arrive(t, aims[0]),
              draw: { t, at: aims[0] },
              end: false,
            });
          }
        }
        ["a0", "a1", "a2"].forEach((k, i) => {
          if (!has(k)) return;
          const a = g * arrive(t, aims[i]);
          tile([], AIM_X[i], LY + 470, AIM_W, a, { edge: P.ink });
          nameText(pieces[i], AIM_X[i], LY + 470, {
            alpha: a,
            size: NOTE,
            ...(en ? { color: cur(i) ? P.ink : P.muted, set: "aims" } : {}),
          });
        });
      },
      shots = en
        ? [
            [edge(6), next, ["title"]],
            [next, aims[0], ["title", "next"]],
            [aims[0], aims[1], ["title", "next", "a0"]],
            [aims[1], aims[2], ["title", "next", "a0", "a1"]],
            [aims[2], edge(7), ["title", "next", "a0", "a1", "a2"]],
          ]
        : [
            [edge(6), next, ["title"]],
            [next, aims[0], ["title", "next"]],
            [aims[0], aims[1], ["title", "next", "a0"]],
            [aims[1], aims[2], ["title", "a0", "a1"]],
            [aims[2], edge(7), ["a0", "a1", "a2"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S7 — someone proposes a department rule, one anomaly is refused as a trend, the pattern, impact and direction are
  // checked first, then a remedy.
  {
    const [someone, every, deptRule, anomaly, trend, mustCheck, remedy] = ats(s, [
        "someone",
        "archive-every",
        "dept-rule",
        "anomaly",
        "trend",
        "must-check",
        "remedy",
      ]),
      looks = ats(s, ["pattern", "impact", "direction"]),
      lookNames = [word("scenes.f24.second.11"), word("scenes.f24.second.12"), word("scenes.f24.second.13")],
      tw = L(380, 460),
      ty = 530,
      ax = L(770, 730),
      rx = 1190,
      ay = 720,
      ry = ay - 74,
      pitch = L(120, 132),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, someone);
        illustrative(lead);
        if (has("someone")) {
          personMark(960, 390, { alpha: lead });
          nameText(word("scenes.f13.second.01"), L(1000, 960), L(386, 330), {
            align: word("scenes.f24.second.14"),
            alpha: lead,
          });
        }
        if (has("every")) {
          const e = g * arrive(t, every);
          link(960, 436, ax, ty - 40, { route: "vh", width: WEIGHT, alpha: e, draw: { t, at: every } });
          tile(word("scenes.f24.second.15"), ax, ty, tw, e, { edge: P.ink });
        }
        if (has("rule")) {
          const r = g * arrive(t, deptRule);
          link(ax + tw / 2, ty, rx - 178, ty, { width: WEIGHT, alpha: r, draw: { t, at: deptRule } });
          box(rx - 170, ty - 32, 340, 64, { fill: P.row, alpha: r, radius: 8 });
          box(rx - 170, ty - 32, 340, 64, {
            stroke: P.authority,
            width: WEIGHT,
            alpha: r,
            radius: 8,
            dash: [10, 8],
          });
          nameText(word("scenes.f24.second.16"), rx, ty, { alpha: r, size: NOTE });
          extensionTag(rx + 170, ty - 66, r);
        }
        if (has("anomaly") || has("trend")) {
          const a = g * arrive(t, anomaly);
          line(300, ay, 1620, ay, { color: P.line, width: WEIGHT, alpha: a });
          box(418, ay - 12, 24, 24, { fill: P.unknown, alpha: a, radius: 12 });
          nameText(word("scenes.f24.second.17"), 430, ay - 40, { alpha: a });
        }
        if (has("trend"))
          refusedName(word("scenes.f24.second.18"), 560, ay - 64, {
            align: "left",
            alpha: g * arrive(t, trend),
            size: NOTE,
          });
        if (has("mustCheck")) {
          const m = g * arrive(t, mustCheck),
            checkName = word("scenes.f24.second.19");
          force("must", 1020 - measure(checkName, NOTE) / 2 - 24, ry - 48, 30, m);
          nameText(checkName, 1020, ry - 48, { alpha: m, size: NOTE });
        }
        ["pattern", "impact", "direction"].forEach((k, i) => {
          if (!has(k)) return;
          const x = 1020 + (i - 1) * pitch,
            w = g * arrive(t, looks[i]);
          ring(x, ry, { alpha: w });
          nameText(lookNames[i], x, ry + 48, { alpha: w, size: NOTE });
        });
        if (has("remedy")) {
          const r = g * arrive(t, remedy);
          link(1060 + pitch, ry, 1360, ry, { width: WEIGHT, alpha: r, draw: { t, at: remedy } });
          gearMark(1400, ry, 26, { alpha: r });
          nameText(word("scenes.f24.second.20"), 1460, ry, { align: "left", alpha: r });
        }
      },
      shots = en
        ? [
            [edge(7), every, ["someone"]],
            [every, deptRule, ["someone", "every"]],
            [deptRule, anomaly, ["every", "rule"]],
            [anomaly, trend, ["anomaly"]],
            [trend, looks[0], ["anomaly", "trend"]],
            [looks[0], looks[1], ["pattern"]],
            [looks[1], looks[2], ["pattern", "impact"]],
            [looks[2], mustCheck, ["pattern", "impact", "direction"]],
            [mustCheck, remedy, ["mustCheck", "direction"]],
            [remedy, edge(8), ["mustCheck", "direction", "remedy"]],
          ]
        : [
            [edge(7), every, ["someone"]],
            [every, deptRule, ["someone", "every"]],
            [deptRule, anomaly, ["every", "rule"]],
            [anomaly, trend, ["anomaly"]],
            [trend, mustCheck, ["anomaly", "trend"]],
            [mustCheck, looks[0], ["mustCheck"]],
            [looks[0], looks[1], ["mustCheck", "pattern"]],
            [looks[1], remedy, ["pattern", "impact", "direction"]],
            [remedy, edge(8), ["direction", "mustCheck", "remedy"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }
}
