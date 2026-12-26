/* Scene 23, sentences 1 to 3: the rerun still awaits verification and the researcher asks why the period's deliveries
 * were not archived and the vendor's revision was not detected; a failure is explained by its direct cause and by the
 * gap in the existing system; here the vendor changed historical values, the period's deliveries were not archived and
 * no check flagged a change to history. Each sentence is one shot; sub-shots cut on a word of the sentence, and names
 * stay in a window of three rows with one role colour. */

import {
  WEIGHT,
  arrive,
  backtestCard,
  builtLabel,
  documentMark,
  extensionTag,
  force,
  later,
  opens,
  personMark,
  saidAt,
  tableMark,
  tile,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { illustrative } from "../../framing/chapters.js";
import { box, line, measure } from "filmkit/drawing/strokes.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { shot } from "../../timing/shots.js";
import { at } from "../../timing/anchors.js";
import { ats, ring } from "./parts.js";

const ASK = { x: 960, card: 220, w: 560, h: 240, person: 696 },
  WHY = { bar: 300, left: L(500, 480), right: 1440, fy: L(680, 710), gap: 480, name: 594 };

export function firstShots(s, t, edge) {
  // S0 — the rerun awaiting verification and the researcher's two questions, one to each side.
  {
    const [rerun, awaiting, researcher, deliveries, notArchived, revision, notDetected] = ats(s, [
        "rerun",
        "awaiting",
        "researcher",
        "deliveries",
        "not-archived",
        "revision",
        "not-detected",
      ]),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * Math.max(opens(t, s), arrive(t, rerun));
        illustrative(lead);
        if (has("card")) {
          backtestCard(ASK.x - ASK.w / 2, ASK.card, ASK.w, ASK.h, { alpha: lead, name: 0, rise: 150 });
          nameText(L("重新运行的回测", "The rerun"), ASK.x, ASK.card + ASK.h + 32, {
            alpha: g * arrive(t, rerun),
          });
        }
        if (has("await")) {
          const state = g * arrive(t, awaiting);
          link(ASK.x, ASK.card + ASK.h + 60, ASK.x, ASK.card + ASK.h + 84, {
            width: WEIGHT,
            alpha: state,
            draw: { t, at: awaiting },
            end: false,
          });
          tile(L("等待核验", "Awaiting verification"), ASK.x, ASK.card + ASK.h + 116, 360, state, {
            edge: P.unknown,
          });
        }
        if (has("researcher")) {
          const r = g * arrive(t, researcher);
          personMark(ASK.x, ASK.person, { alpha: r });
          nameText(L("研究员", "The researcher"), ASK.x, ASK.person + 64, { alpha: r });
        }
        if (has("deliv")) {
          const a = g * arrive(t, deliveries),
            y = ASK.person;
          link(ASK.x - 36, y, ASK.x - 174, y, {
            width: WEIGHT,
            alpha: a,
            draw: { t, at: deliveries },
            end: false,
          });
          ring(ASK.x - 200, y, { alpha: a });
          nameText(L("那段时间的交付", "The deliveries of that period"), ASK.x - 244, y - 18, {
            align: "right",
            alpha: a,
          });
          extensionTag(L(1400, 1580), ASK.person - 76, a);
        }
        if (has("notarch"))
          nameText(L("没有存档", "were not archived"), ASK.x - 244, ASK.person + 22, {
            align: "right",
            alpha: g * arrive(t, notArchived),
            size: NOTE,
            color: P.muted,
          });
        if (has("rev")) {
          const a = g * arrive(t, revision),
            y = ASK.person;
          link(ASK.x + 36, y, ASK.x + 174, y, {
            width: WEIGHT,
            alpha: a,
            draw: { t, at: revision },
            end: false,
          });
          ring(ASK.x + 200, y, { alpha: a });
          nameText(L("供应商的修订", "The vendor’s revision"), ASK.x + 244, y - 18, {
            align: "left",
            alpha: a,
          });
        }
        if (has("notdet"))
          nameText(L("没有被及时发现", "was not detected in time"), ASK.x + 244, ASK.person + 22, {
            align: "left",
            alpha: g * arrive(t, notDetected),
            size: NOTE,
            color: P.muted,
          });
      },
      shots = [
        [null, awaiting, ["card"]],
        [awaiting, researcher, ["card", "await"]],
        [researcher, deliveries, ["card", "await", "researcher"]],
        [deliveries, notArchived, ["await", "researcher", "deliv"]],
        [notArchived, revision, ["researcher", "deliv", "notarch"]],
        [revision, notDetected, ["researcher", "deliv", "rev"]],
        [notDetected, edge(1), ["researcher", "rev", "notdet"]],
      ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S1 — a failure is explained twice: the kinds in one tile, the must bar, the direct cause and the existing system
  // with what it did not do, and the pointer to the guidelines' requirements.
  {
    const [failure, explain, directCause, systemGap] = ats(s, [
        "failure",
        "explain",
        "direct-cause",
        "system-gap",
      ]),
      [preserve, inGuidelines] = en ? [explain, null] : ats(s, ["preserve", "in-guidelines"]),
      cut2 = en ? saidAt(s, "system-gap", "or detect it in time") : null,
      explainEnd = en ? at(s, "explain", { end: true }) : null,
      w = L(620, 780),
      h = 64,
      fl = 960 - w / 2,
      fr = 960 + w / 2,
      kinds = L(
        "事故、异常、延迟、质量问题或反复的争议",
        "An incident, anomaly, delay, quality problem or recurring dispute",
      ),
      mustName = L("必须既讲", "Must be explained"),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, failure);
        illustrative(lead);
        link(960, WHY.fy - h / 2, 960, WHY.bar, {
          width: WEIGHT,
          alpha: lead,
          draw: { t, at: failure },
          end: false,
        });
        // A fill, not an open rule: a rule this long matches the ground's slider piece in length at some frames and
        // stands as a repeated member no name reaches.
        box(WHY.left, WHY.bar - WEIGHT / 2, WHY.right - WHY.left, WEIGHT, { fill: P.line, alpha: lead, radius: 0 });
        if (has("fail")) {
          box(fl, WHY.fy - h / 2, w, h, {
            fill: P.row,
            stroke: P.ink,
            width: WEIGHT,
            alpha: lead,
            radius: 8,
          });
          builtLabel(t, [kinds], [failure], 960, WHY.fy, {
            align: "center",
            alpha: g,
            size: L(LABEL, NOTE),
          });
        }
        if (has("must")) {
          const must = g * arrive(t, explain),
            my = WHY.fy + L(h / 2 + 28, 40),
            mx = fr + 54;
          force("must", mx - 24, my, 36, must);
          nameText(mustName, mx, my, { align: "left", alpha: must, size: NOTE });
        }
        if (has("direct")) {
          const a = g * arrive(t, directCause);
          link(WHY.left, WHY.bar, WHY.left, WHY.bar + 26, {
            width: WEIGHT,
            alpha: a,
            draw: { t, at: directCause },
            end: false,
          });
          nameText(L("直接原因", "The direct cause"), WHY.left, WHY.bar + 56, { alpha: a });
        }
        if (has("sys1") || has("sys2")) {
          const b = g * arrive(t, systemGap),
            both = has("sys2") && en;
          link(WHY.right, WHY.bar, WHY.right, WHY.bar + 26, {
            width: WEIGHT,
            alpha: b,
            draw: { t, at: systemGap },
            end: false,
          });
          nameText(L("现有体系", "The existing system"), WHY.right, WHY.bar + 56, {
            alpha: b,
          });
          builtLabel(
            t,
            en
              ? both
                ? ["did not prevent", "or detect it in time"]
                : ["did not prevent"]
              : [L("没能及时防止或发现", "")],
            en ? (both ? [systemGap, cut2] : [systemGap]) : [systemGap],
            WHY.right,
            WHY.bar + L(96, 110),
            { alpha: g, size: NOTE, color: P.muted },
          );
        }
        if (has("preserve")) {
          const pv = g * arrive(t, preserve),
            gd = en
              ? g * arrive(t, explainEnd)
              : g * arrive(t, inGuidelines),
            pr = en ? fl - 8 : fl - 30,
            guide = L("见原文", "Analysis and Decisions");
          nameText(
            L("保留症状、复现和复查的要求", "What to preserve, reproduce and recheck"),
            pr,
            WHY.fy - 6,
            { align: "right", valign: "bottom", alpha: pv, size: NOTE, color: P.muted },
          );
          if (!en || has("guide")) {
            documentMark(pr - measure(guide, NOTE) - 46, WHY.fy + 10, 30, 40, { alpha: gd, rows: 2 });
            nameText(guide, pr, WHY.fy + 30, { align: "right", alpha: gd, size: NOTE });
          }
        }
      },
      shots = en
        ? [
            [edge(1), directCause, ["fail"]],
            [directCause, systemGap, ["fail", "direct"]],
            [systemGap, cut2, ["direct", "sys1"]],
            [cut2, explain, ["sys2"]],
            [explain, explainEnd, ["must", "preserve"]],
            [explainEnd, edge(2), ["preserve", "guide"]],
          ]
        : [
            [edge(1), explain, ["fail"]],
            [explain, directCause, ["fail", "must"]],
            [directCause, systemGap, ["fail", "must", "direct"]],
            [systemGap, preserve, ["direct", "sys1"]],
            [preserve, inGuidelines, ["preserve"]],
            [inGuidelines, edge(2), ["preserve"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S2 — here the direct cause is the vendor's change to historical values; the system missed it because the period's
  // deliveries were not archived and no check flagged a change to history.
  {
    const [directCause, systemGap, changed, missed, noArchive, noCheck] = ats(s, [
        "direct-cause",
        "system-gap",
        "changed",
        "missed",
        "no-archive",
        "no-check",
      ]),
      xs = [L(1262, 1185), 1440, 1590],
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          sys = g * arrive(t, systemGap);
        if (has("direct") || has("sys2"))
          box(WHY.left, WHY.bar - WEIGHT / 2, WHY.right - WHY.left, WEIGHT, { fill: P.line, alpha: 1, radius: 0 });
        if (has("direct")) {
          link(WHY.left, WHY.bar, WHY.left, WHY.bar + 26, { width: WEIGHT, alpha: 1, end: false });
          nameText(L("直接原因", "The direct cause"), WHY.left, WHY.bar + 56, { alpha: 1 });
        }
        if (has("changed")) {
          const c = g * arrive(t, en ? saidAt(s, "changed", "values") : changed);
          illustrative(c);
          link(WHY.left, WHY.bar + 88, WHY.left, WHY.bar + 110, {
            width: WEIGHT,
            alpha: c,
            draw: { t, at: changed },
            end: false,
          });
          tableMark(WHY.left - 60, WHY.bar + 114, 120, 84, { alpha: c });
          line(WHY.left - 48, WHY.bar + 156, WHY.left + 48, WHY.bar + 156, {
            color: P.unknown,
            width: WEIGHT,
            alpha: g * later(t, changed, 0.6),
          });
          nameText(
            L("供应商改动了历史数值", ["The vendor’s change", "to historical values"]),
            WHY.left,
            WHY.bar + L(238, 246),
            { alpha: c },
          );
        }
        if (has("sys2")) {
          const both = en;
          link(WHY.right, WHY.bar, WHY.right, WHY.bar + 26, {
            width: WEIGHT,
            alpha: sys,
            draw: { t, at: systemGap },
            end: false,
          });
          nameText(L("现有体系", "The existing system"), WHY.right, WHY.bar + 56, {
            alpha: sys,
          });
          builtLabel(
            t,
            en
              ? both
                ? ["did not prevent it", "or notice it in time"]
                : ["did not prevent it"]
              : [L("没能及时防止或发现", "")],
            en
              ? both
                ? [systemGap, missed]
                : [systemGap]
              : [systemGap],
            WHY.right,
            WHY.bar + L(96, 110),
            { alpha: g, size: NOTE, color: P.muted },
          );
        }
        if (has("deliv")) {
          const m = g * arrive(t, noArchive),
            d2 = m,
            r = g * later(t, noArchive, 0.7);
          if (has("sys2"))
            link(WHY.right, WHY.bar + L(132, 154), WHY.right, WHY.gap, {
              width: WEIGHT,
              alpha: m,
              draw: { t, at: noArchive },
              end: false,
            });
          line(xs[0], WHY.gap, xs[0], WHY.gap + 22, { color: P.line, width: WEIGHT, alpha: d2 });
          documentMark(xs[0] - 38, WHY.gap + 32, 52, 66, { alpha: d2, rows: 2 });
          documentMark(xs[0] - 14, WHY.gap + 24, 52, 66, { alpha: d2, rows: 2 });
          nameText(L("那段时间的交付", "That period’s deliveries"), xs[0], WHY.name, {
            alpha: d2,
            valign: "top",
          });
          line(xs[1], WHY.gap, xs[1], WHY.gap + 30, { color: P.line, width: WEIGHT, alpha: r });
          ring(xs[1], WHY.gap + 56, { alpha: r });
          nameText(L("存档", "Archive"), xs[1], WHY.name, { alpha: r, valign: "top" });
          extensionTag(1290, WHY.gap - 40, d2);
        }
        if (has("deliv") || has("check"))
          line(xs[0], WHY.gap, xs[2], WHY.gap, {
            color: P.line,
            width: WEIGHT,
            alpha: has("deliv") ? g * arrive(t, noArchive) : g * arrive(t, noCheck),
          });
        if (has("check")) {
          const k = g * arrive(t, noCheck);
          line(xs[2], WHY.gap, xs[2], WHY.gap + 30, { color: P.line, width: WEIGHT, alpha: k });
          ring(xs[2], WHY.gap + 56, { alpha: k });
          nameText(L("检查", "Check"), xs[2], WHY.name, { alpha: k, valign: "top" });
        }
        if (has("flag"))
          nameText(L("历史数值被改动时提示", "flagged a change to history"), xs[2], WHY.name + L(56, 72), {
            valign: "top",
            alpha: g * later(t, noCheck, 0.5),
            size: NOTE,
            color: P.muted,
          });
      },
      shots = [
        [edge(2), changed, ["direct"]],
        [changed, missed, ["direct", "changed"]],
        [missed, noArchive, ["sys2"]],
        [noArchive, noCheck, ["deliv"]],
        [noCheck, edge(3), ["check", "flag"]],
      ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }
}
