/* Scene 28, sentences 1 to 3: before a period starts its rules must be published; the decision owner chooses two
 * assessors who know the work, neither of them the member; each judges separately in writing from the original
 * records, not summaries, and they reconcile on evidence, never averaging or using half tiers. Each sentence is one
 * shot; sub-shots cut on a word of the sentence, and names hold to three rows beside the running head. */

import {
  WEIGHT,
  arrive,
  arriveAt,
  documentMark,
  force,
  personMark,
  saidAt,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { line } from "filmkit/drawing/strokes.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { glide, glideTime } from "../../timing/pace.js";
import { shot } from "../../timing/shots.js";
import { periodTicks } from "../f26/marks.js";
import { ats, inkRecord, refusedInk } from "./parts.js";

const PUB = { line: 640, start: 1200, page: 760 },
  ASSESS_X = [620, 1300],
  RISE = 120;

export function firstShots(s, t, edge) {
  // S0 — before a period starts, its length, requirements, definitions, evidence rules and procedure must be published.
  {
    const [beforePeriod, publish, ...items] = ats(s, [
        "before-period",
        "publish",
        "length",
        "requirements",
        "definitions",
        "evidence-rules",
        "procedure",
      ]),
      names = L(
        ["时期的长短", "各职级的要求", "评定等级的定义", "证据规则", "评定程序"],
        ["Its length", "Each grade’s requirements", "The tier definitions", "The evidence rules", "The procedure"],
      ),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, beforePeriod),
          p = g * arrive(t, publish),
          shown = items.some((_, i) => has("i" + i)),
          pd = Math.max(p, g * arrive(t, items[0])),
          page = has("must") || shown;
        if (has("before")) {
          line(420, PUB.line, 1500, PUB.line, { color: P.line, width: WEIGHT, alpha: lead });
          periodTicks(PUB.start, 1480, PUB.line, { alpha: lead });
        }
        if (page) documentMark(PUB.page - 60, 300, 120, 170, { alpha: pd, rows: 5 });
        if (has("before") && page) {
          link(PUB.page, 478, PUB.page, PUB.line - 6, {
            width: WEIGHT,
            alpha: pd,
            draw: { t, at: Math.min(publish, items[0]) },
            end: false,
          });
          line(PUB.page, PUB.line - 16, PUB.page, PUB.line + 16, { color: P.ink, width: WEIGHT, alpha: pd });
        }
        if (has("before"))
          nameText(L("每个时期开始之前", "Before a period starts"), 900, PUB.line + 46, {
            alpha: lead,
            size: NOTE,
          });
        if (has("must")) {
          force("must", PUB.page + 24, 560, 36, p);
          nameText(L("必须先公布", "Must be published"), PUB.page + 44, 560, {
            align: "left",
            alpha: p,
            size: NOTE,
          });
        }
        items.forEach((when, i) => {
          if (!has("i" + i)) return;
          nameText(names[i], PUB.page + 100, 310 + i * 40, {
            align: "left",
            alpha: g * arrive(t, when),
            size: NOTE,
          });
        });
      },
      shots = en
        ? [
            [edge(0), items[0], ["before"]],
            [items[0], items[1], ["before", "i0"]],
            [items[1], items[2], ["before", "i0", "i1"]],
            [items[2], items[3], ["before", "i1", "i2"]],
            [items[3], items[4], ["before", "i2", "i3"]],
            [items[4], publish, ["before", "i3", "i4"]],
            [publish, edge(1), ["must", "i4"]],
          ]
        : [
            [edge(0), publish, ["before"]],
            [publish, items[0], ["before", "must"]],
            [items[0], items[1], ["before", "must", "i0"]],
            [items[1], items[2], ["before", "must", "i1"]],
            [items[2], items[3], ["must", "i1", "i2"]],
            [items[3], items[4], ["must", "i2", "i3"]],
            [items[4], edge(1), ["must", "i3", "i4"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S1 — the decision owner chooses two assessors who know the work, neither of them the member.
  {
    const [owner, twoAssessors, notMember] = ats(s, ["owner", "two-assessors", "not-member"]),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, owner),
          a = g * arrive(t, twoAssessors),
          m = g * arrive(t, notMember);
        if (has("owner")) {
          personMark(960, 320, { color: P.authority, alpha: lead });
          nameText(L("决策负责人", "The decision owner"), 960, 382, { alpha: lead });
        }
        for (const x of ASSESS_X) {
          if (has("owner"))
            link(960, 414, x, 528, {
              color: P.authority,
              width: WEIGHT,
              alpha: a,
              draw: { t, at: twoAssessors },
              route: "vhv",
              mid: 446,
            });
          if (has("assess")) {
            personMark(x, 590, { alpha: a });
            nameText(L("了解这项工作的评定人", "Assessors who know the work"), x, 668, {
              alpha: a,
              size: NOTE,
            });
          }
        }
        if (has("member")) {
          personMark(960, 600, { alpha: m });
          nameText(L("成员本人", "The member"), 960, 668, { alpha: m, size: NOTE });
        }
      },
      shots = [
        [edge(1), twoAssessors, ["owner"]],
        [twoAssessors, notMember, ["owner", "assess"]],
        [notMember, edge(2), ["assess", "member"]],
      ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S2 — each assessor judges in writing from the original records, not summaries; they reconcile on evidence; no average, no half tiers.
  {
    const [separately, original, summaries, reconcile, average, half] = ats(s, [
        "separately",
        "original",
        "summaries",
        "reconcile",
        "average",
        "half",
      ]),
      writing = en ? saidAt(s, "separately", "in writing") : saidAt(s, "original", "书面评定"),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, separately),
          wr = g * arrive(t, writing),
          o = g * arrive(t, original),
          r = g * arrive(t, reconcile),
          rise = en ? RISE * (1 - glide(t, arriveAt(writing) - glideTime(RISE) / 2, RISE)) : 0;
        for (const x of ASSESS_X) {
          if (has("each") || has("writing")) personMark(x, 360 + rise, { alpha: lead });
          if (has("writing")) {
            documentMark(x - 36, 450, 72, 96, { alpha: wr, rows: 3 });
            nameText(L("书面评定", "In writing"), x, 574, { alpha: wr, size: NOTE });
          }
        }
        if (has("each"))
          nameText(L("两人各自", "Each judges separately"), 960, 250, { alpha: lead, size: NOTE });
        if (has("orig")) {
          inkRecord(910, 430, 100, 130, { alpha: o, rows: 4 });
          nameText(L("原始记录", "The original records"), 960, 628, { alpha: o, size: NOTE });
          link(902, 496, ASSESS_X[0] + 44, 496, { width: WEIGHT, alpha: o, draw: { t, at: original } });
          link(1018, 496, ASSESS_X[1] - 44, 496, { width: WEIGHT, alpha: o, draw: { t, at: original } });
        }
        if (has("sum"))
          refusedInk(L("摘要", "Summaries"), 960, 360, { alpha: g * arrive(t, summaries), size: NOTE });
        if (has("reconcile") && has("writing")) {
          link(ASSESS_X[0], 628, ASSESS_X[1], 628, {
            width: WEIGHT,
            alpha: r,
            draw: { t, at: reconcile },
            route: "vhv",
            mid: 670,
            end: false,
          });
        }
        if (has("reconcile"))
          nameText(L("按证据协调", "Reconcile on evidence"), 960, 706, { alpha: r, size: NOTE });
        if (has("avg")) refusedInk(L("取平均", "Average"), 620, 770, { alpha: g * arrive(t, average), size: NOTE });
        if (has("half"))
          refusedInk(L("介于两个评定等级之间的结果", "Half tiers"), 1260, 770, {
            alpha: g * arrive(t, half),
            size: NOTE,
          });
      },
      shots = en
        ? [
            [edge(2), original, ["each", "writing"]],
            [original, summaries, ["writing", "orig"]],
            [summaries, reconcile, ["orig", "sum"]],
            [reconcile, average, ["reconcile"]],
            [average, half, ["reconcile", "avg"]],
            [half, edge(3), ["reconcile", "half"]],
          ]
        : [
            [edge(2), original, ["each"]],
            [original, summaries, ["writing", "orig"]],
            [summaries, reconcile, ["orig", "sum"]],
            [reconcile, average, ["reconcile"]],
            [average, half, ["reconcile", "avg"]],
            [half, edge(3), ["reconcile", "half"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }
}
