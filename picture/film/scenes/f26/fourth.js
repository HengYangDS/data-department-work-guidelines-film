/* Scene 26, sentences 12 to 14: a grade shows the responsibility a member can carry when the authorized owner assigns
 * it, and does not itself grant authority; the eight grades fall into four bands; work done with Agents counts as the
 * member's when the member set its boundary, checked what came back, and answers for it. Each sentence is one shot;
 * sub-shots cut on a word of the sentence, and names hold to three rows beside the running head. */

import {
  WEIGHT,
  agentMark,
  arrive,
  arriveAt,
  boundaryFrame,
  builtLabel,
  documentMark,
  gearMark,
  later,
  personMark,
  pileMark,
  saidAt,
  sealMark,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { check, cross } from "../../drawing/symbols.js";
import { ctx } from "../../canvas.js";
import { stroke } from "filmkit/drawing/strokes.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { P } from "../../palette.js";
import { ramp } from "filmkit/timing/easing.js";
import { L, en } from "filmkit/timeline.js";
import { shot } from "../../timing/shots.js";
import { gradeSteps, scaleMark, turning } from "./marks.js";
import { ats } from "./parts.js";

const AUTH = { grade: 960, carry: 840, seal: 1080, low: 620 },
  BAND = { left: 300, right: 1620, top: 330, bottom: 700 },
  GRADE_X = [...Array(8)].map((_, k) => BAND.left + ((BAND.right - BAND.left) / 8) * (k + 0.5)),
  GRADES = L(
    ["学徒", "专员", "初级", "中级", "高级", "资深", "专家", "首席"],
    ["Apprentice", "Associate", "Junior", "Intermediate", "Senior", "Staff", "Expert", "Chief"],
  ),
  BANDS = L(["器", "术", "法", "道"], ["Tools", "Craft", "Method", "Direction"]),
  AG = { agent: L(740, 684), work: L(1140, 1084), member: L(940, 884), y: 435, low: 655 };

export function fourthShots(s, t, edge) {
  // S11 — a grade shows what a member can carry when the authorized owner assigns it; it grants no authority itself.
  {
    const [gradeShows, authorized, canCarry, grants] = ats(s, [
        "grade-shows",
        "authorized",
        "can-carry",
        "grants",
      ]),
      both = Math.max(authorized, canCarry),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, gradeShows);
        if (has("grade")) {
          scaleMark(AUTH.grade, 280, 530, 8, { alpha: lead, lit: 4, tick: 22 });
          nameText(L("职级", "A grade"), AUTH.grade, 242, { alpha: lead });
        }
        if (has("gear")) {
          const c = g * arrive(t, canCarry);
          link(AUTH.grade - 28, 430, AUTH.carry, AUTH.low - 40, {
            width: WEIGHT,
            alpha: c,
            draw: { t, at: canCarry },
            route: "hv",
          });
          gearMark(AUTH.carry, AUTH.low, 28, { alpha: c, turn: turning(t, canCarry) });
          nameText(
            L("能够承担的责任", ["The responsibility", "a member can carry"]),
            AUTH.carry - 40,
            AUTH.low + 50,
            { alpha: c, size: NOTE, valign: "top" },
          );
        }
        if (has("seal")) {
          const a = g * arrive(t, authorized);
          sealMark(AUTH.seal, AUTH.low, 26, { alpha: a });
          builtLabel(
            t,
            L(["经授权的负责人指派时"], ["The authorized", "owner assigns it"]),
            en
              ? [saidAt(s, "authorized", "the authorized"), saidAt(s, "authorized", "owner assigns it")]
              : [authorized],
            L(AUTH.seal, AUTH.seal + 40),
            AUTH.low + 50,
            { alpha: g, size: NOTE, color: P.authority, valign: "top" },
          );
          link(AUTH.seal - 32, AUTH.low, AUTH.carry + 46, AUTH.low, {
            color: P.authority,
            width: WEIGHT,
            alpha: g * arrive(t, both),
            draw: { t, at: both },
          });
        }
        if (has("grant")) {
          const gr = g * arrive(t, grants);
          link(AUTH.grade + 28, 430, AUTH.seal + 32, AUTH.low, {
            width: WEIGHT,
            alpha: gr,
            draw: { t, at: grants },
            route: "hvh",
            mid: 1200,
          });
          cross(1110, 430, 26, { alpha: g * later(t, grants, 0.3), width: WEIGHT, color: P.ink });
          nameText(L("授予权限", "Grant authority"), 1110, 390, { alpha: gr, size: NOTE });
        }
      },
      shots = en
        ? [
            [edge(11), canCarry, ["grade"]],
            [canCarry, authorized, ["grade", "gear"]],
            [authorized, grants, ["grade", "seal"]],
            [grants, edge(12), ["grade", "grant"]],
          ]
        : [
            [edge(11), authorized, ["grade"]],
            [authorized, canCarry, ["grade", "seal"]],
            [canCarry, grants, ["grade", "seal", "gear"]],
            [grants, edge(12), ["grade", "gear", "grant"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S12 — the eight grades fall into four bands: tools, craft, method and direction, each with its two grades.
  {
    const [eight, tools, craft, method, direction] = ats(s, [
        "eight",
        "tools",
        "craft",
        "method",
        "direction",
      ]),
      bands = [tools, craft, method, direction],
      w = (BAND.right - BAND.left) / 4,
      curBand = t < craft ? 0 : t < method ? 1 : t < direction ? 2 : 3,
      step = (k) => {
        const at = k < 2 ? eight : bands[k >> 1];
        return k % 2 ? ramp(t, arriveAt(at) + L(0.22, 0.14), 0.4) : arrive(t, at);
      },
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, eight),
          shownBand = (i) => has("b" + i) || (i === 0 && has("g0"));
        stroke(
          () => {
            for (let k = 0; k <= 4; k++) {
              ctx.moveTo(BAND.left + k * w, BAND.top);
              ctx.lineTo(BAND.left + k * w, BAND.bottom);
            }
          },
          { color: P.line, width: WEIGHT, alpha: lead },
        );
        // A step stands with its name from the word that names it to the sentence's cut.
        gradeSteps(GRADE_X, 606, 16, 104, {
          shown: GRADE_X.map((_, k) => (shownBand(k >> 1) ? g * step(k) : 0)),
        });
        bands.forEach((at, i) => {
          if (has("b" + i))
            nameText(BANDS[i], BAND.left + w * (i + 0.5), 384, {
              alpha: g * arrive(t, at),
              color: curBand === i ? P.ink : P.muted,
              set: "grades",
            });
          if (shownBand(i))
            [0, 1].forEach((j) => {
              const k = i * 2 + j;
              nameText(GRADES[k], GRADE_X[k] + (en && k === 3 ? -12 : 0), 664, {
                alpha: g * step(k),
                size: NOTE,
                color: curBand === i ? P.ink : P.muted,
                set: "grades",
              });
            });
        });
      },
      shots = [
        [edge(12), tools, ["g0"]],
        [tools, craft, ["b0"]],
        [craft, method, ["b0", "b1"]],
        [method, direction, ["b0", "b1", "b2"]],
        [direction, edge(13), ["b0", "b1", "b2", "b3"]],
      ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S13 — work done with Agents counts as the member's on three conditions: boundary set, result checked, answers for it.
  {
    const [withAgents, counts, boundary, checked, answers] = ats(s, [
        "with-agents",
        "counts",
        "boundary",
        "checked",
        "answers",
      ]),
      memberAt = L(boundary, counts),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, withAgents);
        if (has("agents")) {
          agentMark(AG.agent, AG.y, { alpha: lead, size: 1.6 });
          nameText(L("智能体", "Agents"), AG.agent, AG.y + 64, { alpha: lead, size: NOTE });
        }
        if (has("work")) {
          link(AG.agent + 46, AG.y, AG.work - 50, AG.y, {
            width: WEIGHT,
            alpha: lead,
            draw: { t, at: withAgents },
          });
          documentMark(AG.work - 36, AG.y - 58, 72, 96, { alpha: lead, rows: 3 });
          agentMark(AG.work + 40, AG.y + 30, { alpha: lead, size: 0.6 });
          nameText(L("完成的工作", "Work done with Agents"), AG.work, AG.y - 90, {
            alpha: lead,
            size: NOTE,
          });
        }
        if (has("member")) {
          const m = g * arrive(t, memberAt);
          personMark(AG.member, AG.low, { alpha: m });
          nameText(L("成员", "The member"), AG.member, AG.low + 70, { alpha: m });
        }
        if (has("boundary")) {
          const b = g * arrive(t, boundary),
            k = g * arrive(t, counts);
          boundaryFrame(AG.agent - 90, AG.y - 70, AG.agent + 90, AG.y + 102, {
            alpha: L(b, k),
          });
          link(AG.member - 34, AG.low, AG.agent - 100, AG.y + 102, {
            width: WEIGHT,
            alpha: Math.min(b, g * arrive(t, memberAt)),
            draw: { t, at: Math.max(boundary, memberAt) },
            route: "hv",
          });
          if (en) nameText("Set its boundary", AG.agent, AG.y - 104, { alpha: b, size: NOTE });
          else nameText("划定了边界", AG.agent + 40, AG.y + 128, { align: "left", alpha: b, size: NOTE });
        }
        if (has("checked")) {
          const c = g * arrive(t, checked);
          link(AG.work, AG.y + 46, AG.work, AG.low - 34, {
            width: WEIGHT,
            alpha: c,
            draw: { t, at: checked },
          });
          check(AG.work, AG.y + 160, 30, { alpha: c, draw: { t, at: checked }, width: WEIGHT });
          nameText(L("检查了结果", "Checked what came back"), AG.work - 36, AG.y + 160, {
            align: "right",
            alpha: c,
            size: NOTE,
          });
        }
        if (has("answers"))
          nameText(L("为它负责", "Answers for it"), AG.member, AG.low + 112, {
            alpha: g * arrive(t, answers),
            color: P.authority,
            size: NOTE,
          });
        if (has("counts")) {
          const k = g * arrive(t, counts);
          pileMark(AG.work - 34, AG.low - 22, 56, 44, 3, { alpha: k });
          nameText(L("成员的工作", "Counts as the member’s"), AG.work + 62, AG.low, {
            align: "left",
            alpha: k,
            size: NOTE,
          });
        }
      },
      shots = en
        ? [
            [edge(13), counts, ["agents", "work"]],
            [counts, boundary, ["member", "counts", "boundary"]],
            [boundary, checked, ["member", "boundary", "checked"]],
            [checked, answers, ["member", "checked", "answers"]],
            [answers, edge(14), ["member", "checked", "answers"]],
          ]
        : [
            [edge(13), boundary, ["agents", "work"]],
            [boundary, checked, ["member", "boundary", "work"]],
            [checked, answers, ["member", "boundary", "checked"]],
            [answers, counts, ["member", "checked", "answers"]],
            [counts, edge(14), ["member", "answers", "counts"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }
}
