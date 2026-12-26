/* Scene 16, sentences 1 to 3: what an Agent may do within its delegation and the use-admission decision it cannot
 * make; the person who calls an Agent owns its context, permissions, verification and result; submitting Agent-assisted
 * work means the member has understood and checked the result and accepts responsibility for its consequences. Each
 * sentence is one shot; sub-shots cut on a word of the sentence, and names stay in a window of three rows with one role
 * colour. */

import {
  WEIGHT,
  arrive,
  arriveAt,
  boundaryFrame,
  builtNote,
  documentMark,
  gearMark,
  later,
  personMark,
  saidAt,
  tile,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { check, cross } from "../../drawing/symbols.js";
import { line, measure } from "filmkit/drawing/strokes.js";
import { early } from "../f26/marks.js";
import { illustrative } from "../../framing/chapters.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { clamp } from "filmkit/timing/easing.js";
import { voiceTime } from "filmkit/timing/pauses.js";
import { shot } from "../../timing/shots.js";
import { ats, inkAgent, widest } from "./parts.js";

const ACT_X = L([720, 960, 1200], [710, 1000, 1290]),
  ACT_Y = L(666, 650),
  FRAME = { left: 840, right: 1080, top: 340, bottom: 520 },
  WAY_X = L(1300, 1360),
  CALLER_X = L(700, 810),
  CALLED_X = L(1350, 1450),
  CALL_Y = 420,
  OWN_X = L([630, 870, 1110, 1350], [690, 930, 1170, 1410]),
  OWN_Y = 600,
  MEMBER_X = L(770, 630),
  WORK_X = L(950, 810),
  WAY_Y = 497;

export function firstShots(s, t, edge) {
  // S0 — the Agent inside its delegation, three acts under it, and the use-admission decision refused.
  {
    const [agent, scope, admission] = ats(s, ["agent", "scope", "admission"]),
      acts = ats(s, ["locate", "compare", "replay"]),
      cx = (FRAME.left + FRAME.right) / 2,
      actNames = [
        L("查找快照", "Locate snapshots"),
        L("比对修订", "Compare revisions"),
        L("做重放检查", "Run replay checks"),
      ],
      tw = L(340, 460),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, agent);
        illustrative(lead);
        boundaryFrame(FRAME.left, FRAME.top, FRAME.right, FRAME.bottom, {
          alpha: g * arrive(t, Math.max(agent, scope)),
        });
        if (has("agent")) {
          inkAgent(cx, 416, { alpha: lead, size: 1.2 });
          nameText(L("智能体", "An Agent"), cx, 482, { alpha: lead });
        }
        if (has("scope"))
          nameText(L("委托范围", "Within its delegation"), cx, FRAME.bottom + 32, {
            alpha: g * arrive(t, scope),
          });
        const hang = ACT_Y - 30;
        link(cx, FRAME.bottom + 62, cx, hang, { color: P.ink, width: WEIGHT, alpha: lead, end: false });
        line(ACT_X[0] - 40, hang, ACT_X[2] + 40, hang, { color: P.line, width: WEIGHT, alpha: lead });
        actNames.forEach((name, i) => {
          const a = g * arrive(t, acts[i]);
          if (!has("C" + i)) return;
          gearMark(ACT_X[i], ACT_Y, 20, {
            alpha: a,
            turn: clamp((voiceTime(t) - voiceTime(arriveAt(acts[i]))) / 3) * (Math.PI / 4),
          });
          nameText(name, ACT_X[i], ACT_Y + 56, { alpha: a });
        });
        const d = g * arrive(t, admission);
        link(FRAME.right + 4, FRAME.top + 40, cx + tw / 2 + 4, 266, {
          route: "hvh",
          mid: WAY_X,
          color: P.ink,
          width: WEIGHT,
          alpha: d,
          draw: { t, at: admission },
        });
        cross(WAY_X, (FRAME.top + 40 + 266) / 2, 26, {
          color: P.ink,
          alpha: g * later(t, admission, 0.45),
          width: WEIGHT,
        });
        if (has("adm"))
          tile(L("作出用途准入的决定", "Make the use-admission decision"), cx, 266, tw, d, {
            edge: P.authority,
          });
      },
      shots = en
        ? [
            [null, acts[0], ["agent"]],
            [acts[0], acts[1], ["agent", "C0"]],
            [acts[1], acts[2], ["agent", "C0", "C1"]],
            [acts[2], scope, ["agent", "C1", "C2"]],
            [scope, admission, ["agent", "C2", "scope"]],
            [admission, edge(1), ["agent", "scope", "adm"]],
          ]
        : [
            [null, scope, ["agent"]],
            [scope, acts[0], ["agent", "scope"]],
            [acts[0], acts[1], ["agent", "scope", "C0"]],
            [acts[1], acts[2], ["agent", "scope", "C1"]],
            [acts[2], admission, ["agent", "scope", "C2"]],
            [admission, edge(1), ["agent", "scope", "adm"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S1 — the person who calls an Agent owns its context, permissions, verification and result.
  {
    const [caller, owns] = ats(s, ["caller", "owns"]),
      four = ats(s, ["context", "permissions", "verification", "result"]),
      owned = [L("背景", "Context"), L("权限", "Permissions"), L("核验", "Verification"), L("结果", "Result")],
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, caller);
        if (has("caller")) {
          personMark(CALLER_X, CALL_Y, { alpha: lead });
          nameText(L("调用智能体的人", "The person who calls an Agent"), CALLER_X, CALL_Y + 66, {
            alpha: lead,
          });
        }
        if (has("caller") && has("agent"))
          link(CALLER_X + 40, CALL_Y, CALLED_X - 40, CALL_Y, {
            color: P.ink,
            width: WEIGHT,
            alpha: lead,
            draw: { t, at: caller },
          });
        if (has("agent")) {
          inkAgent(CALLED_X, CALL_Y, { alpha: lead });
          nameText(L("智能体", "Agent"), CALLED_X, CALL_Y + 66, { alpha: lead });
        }
        const gathered = g * arrive(t, four[0]);
        line(OWN_X[0] - 100, OWN_Y + 64, OWN_X[3] + 40, OWN_Y + 64, {
          color: P.line,
          width: WEIGHT,
          alpha: gathered,
        });
        owned.forEach((name, i) => {
          if (!has("O" + i)) return;
          const a = g * arrive(t, four[i]);
          link(OWN_X[i], OWN_Y + 32, OWN_X[i], OWN_Y + 64, { color: P.ink, width: WEIGHT, alpha: a, end: false });
          tile(name, OWN_X[i], OWN_Y, 200, a, { edge: P.ink });
        });
        if (has("owns") && has("caller")) {
          const o = g * arrive(t, owns);
          link(OWN_X[0] - 100, OWN_Y + 64, CALLER_X - 40, CALL_Y, {
            route: "hvh",
            mid: CALLER_X - 250,
            color: P.authority,
            width: WEIGHT,
            alpha: o,
            draw: en ? { t, at: owns } : null,
          });
          nameText(L("负责", "Owns"), CALLER_X - 266, CALL_Y + 66, {
            align: "right",
            color: P.authority,
            alpha: o,
          });
        }
      },
      shots = en
        ? [
            [edge(1), owns, ["caller", "agent"]],
            [owns, four[0], ["caller", "agent", "owns"]],
            [four[0], four[1], ["caller", "owns", "O0"]],
            [four[1], four[2], ["caller", "owns", "O1"]],
            [four[2], four[3], ["caller", "owns", "O2"]],
            [four[3], edge(2), ["caller", "owns", "O3"]],
          ]
        : [
            [edge(1), four[0], ["caller", "agent"]],
            [four[0], four[1], ["caller", "agent", "O0"]],
            [four[1], four[2], ["caller", "O0", "O1"]],
            [four[2], four[3], ["caller", "O1", "O2"]],
            [four[3], owns, ["caller", "O2", "O3"]],
            [owns, edge(2), ["caller", "O3", "owns"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S2 — submitting Agent-assisted work: the work with the Agent under it, the member, the check, and responsibility
  // staying with the member.
  {
    const [submit, member, checked, consequences] = ats(s, ["submit", "member", "checked", "consequences"]),
      helperAt = saidAt(s, "submit", L("智能体", "Agent-assisted")),
      memberAt = en ? member : early(s, "member", { start: true }),
      foot = 416 + 200 + 70,
      memberLeft = MEMBER_X - widest(L("成员", "The member")) / 2,
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, submit);
        if (has("work")) {
          documentMark(WORK_X, 416, 100, 200, { alpha: lead, rows: 3 });
          inkAgent(WORK_X - 18, 416, { alpha: lead, size: 0.55 });
          nameText(L("提交借助智能体完成的工作", "Submitting Agent-assisted work"), WORK_X + L(70, 20), 376, {
            align: L("right", "left"),
            alpha: lead,
          });
        }
        const helper = g * arrive(t, helperAt);
        if (has("helper")) {
          inkAgent(WORK_X + 50, foot, { alpha: helper, size: 1.2 });
          nameText(L("智能体", "Agent"), WORK_X + 92, foot, { align: "left", alpha: helper });
        }
        if (has("checked")) {
          const ok = g * arrive(t, checked);
          check(WORK_X + 130, 545, 30, { color: P.ink, alpha: ok, draw: { t, at: checked }, width: WEIGHT });
          nameText(L("理解并检查过结果", "Has understood and checked the result"), WORK_X + 166, 553, {
            align: "left",
            alpha: ok,
            size: NOTE,
          });
        }
        if (has("member")) {
          const m = g * arrive(t, memberAt);
          personMark(MEMBER_X, 505, { alpha: m });
          nameText(L("成员", "The member"), MEMBER_X, 571, { alpha: m });
        }
        if (has("member") && has("work"))
          link(MEMBER_X + 40, WAY_Y, WORK_X - 8, WAY_Y, {
            color: P.ink,
            width: WEIGHT,
            alpha: g * arrive(t, memberAt),
            draw: { t, at: member },
            end: false,
          });
        const dt = g * arrive(t, consequences);
        if (en && has("cons")) {
          const parts = ["Accepts responsibility ", "for its consequences"];
          builtNote(t, s, [["consequences", parts]], memberLeft, 628, {
            valign: "middle",
            width: Math.max(...parts.map((v) => measure(v.trim(), NOTE))) + 2,
            alpha: g,
            color: P.authority,
          });
        } else if (has("cons"))
          nameText("为后果负责", memberLeft, 628, {
            align: "left",
            alpha: dt,
            color: P.authority,
            size: NOTE,
          });
      },
      shots = en
        ? [
            [edge(2), helperAt, ["work"]],
            [helperAt, member, ["work", "helper"]],
            [member, checked, ["work", "helper", "member"]],
            [checked, consequences, ["work", "member", "checked"]],
            [consequences, edge(3), ["member", "cons"]],
          ]
        : [
            [edge(2), helperAt, ["work"]],
            [helperAt, memberAt, ["work", "helper"]],
            [memberAt, checked, ["work", "helper", "member"]],
            [checked, consequences, ["work", "member", "checked"]],
            [consequences, edge(3), ["member", "work", "cons"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }
}
