/* Scene 15, sentences 4 to 6: the delegation's stop conditions behind the card's rust strip and approval for use
 * refused; the four parts a standard or high-risk delegation states and the high-risk handoff names; and when the
 * Agent continues on stated assumptions and when it must stop and ask. Each sentence is one shot; sub-shots cut on a
 * word of the sentence, and names stay in a window of three rows with one role colour. */

import {
  WEIGHT,
  arrive,
  arriveAt,
  delegationCard,
  force,
  gearMark,
  refusedName,
  rowBar,
  stopMark,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { line } from "filmkit/drawing/strokes.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { cue } from "../../timing/cues.js";
import { clamp } from "filmkit/timing/easing.js";
import { voiceTime } from "filmkit/timing/pauses.js";
import { shot } from "../../timing/shots.js";
import { ats, inkAgent, ring, widest } from "./parts.js";

const CARD = { left: L(660, 690), right: L(1300, 1330), top: 262, bottom: 790 },
  TEXT_X = CARD.left + 40,
  OPEN_X = L([560, 710, 860, 1010, 1160], [508, 674, 840, 1006, 1172]),
  WAY_ON = { left: 450, right: 1400 },
  GO_Y = L(480, 470),
  STOP_Y = 610,
  ASK_AGENT_X = L(380, 328);

export function secondShots(s, t, edge) {
  // S3 — the stop conditions behind the rust strip, the stop sign, and approval for use refused.
  {
    const [missing, write, stop, approve] = ats(s, ["missing", "production-write", "stop", "approve"]),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k);
        const card = g * arrive(t, Math.min(missing, stop)),
          parts = delegationCard(CARD.left, CARD.right, CARD.top, CARD.bottom, card, { strip: card }),
          mid = (k) => (parts[k][0] + parts[k][1]) / 2;
        if (has("missing"))
          nameText(L("更正前的快照缺失", "The earlier snapshot is missing"), TEXT_X, mid(3) - 22, {
            align: "left",
            alpha: g * arrive(t, missing),
            size: NOTE,
          });
        if (has("write"))
          nameText(L("需要写入生产", "A production write would be needed"), TEXT_X, mid(3) + 22, {
            align: "left",
            alpha: g * arrive(t, write),
            size: NOTE,
          });
        if (has("stop")) {
          const at = TEXT_X + L(240, 490);
          stopMark(at, mid(3), 18, { alpha: g * arrive(t, stop) });
          nameText(L("就停下", "Stop"), at + 30, mid(3), {
            align: "left",
            alpha: g * arrive(t, stop),
            size: NOTE,
          });
        }
        if (has("approve"))
          refusedName(L("批准这份数据的使用", "Approve the data for use"), TEXT_X, mid(2) + 22, {
            align: "left",
            alpha: g * arrive(t, approve),
            size: NOTE,
          });
      },
      // Four names (the two conditions, the stop and the refusal) cannot stand with the running head in three rows,
      // so sub-shots cut on the words: the stop stands named from its word, the refusal alone at the end. English
      // says "Stop" first, so its first two cuts sit on missing and write.
      shots = en
        ? [
            [edge(3), missing, ["stop"]],
            [missing, write, ["stop", "missing"]],
            [write, approve, ["stop", "missing", "write"]],
            [approve, edge(4), ["missing", "write", "approve"]],
          ]
        : [
            [edge(3), write, ["missing"]],
            [write, approve, ["missing", "write", "stop"]],
            [approve, edge(4), ["missing", "write", "approve"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S4 — the four parts a standard or high-risk delegation states, and the high-risk handoff names under the card.
  {
    const [standard, four, purpose, deliverable, constraints, verification] = ats(s, [
        "standard-high",
        "four",
        "purpose",
        "deliverable",
        "constraints",
        "verification",
      ]),
      partAts = [purpose, deliverable, constraints, verification],
      partNames = [
        L("目的和范围", "Purpose and scope"),
        L("交付物", "The deliverable"),
        L(["约束和权限"], "Constraints and permissions"),
        L(["核验和交接"], ["Verification", "and handoff"]),
      ],
      handoff = en
        ? ["The owner", "The recovery path", "Who approves irreversible actions"]
        : ["负责人", "恢复路径", "不可逆操作的批准人"],
      handoffAt = [
        cue(s, "负责人", "the owner"),
        cue(s, "恢复路径", "the recovery path"),
        cue(s, "不可逆", "irreversible actions"),
      ],
      wide = handoff.map((v) => widest(v, NOTE)),
      gap3 = 1.6 * 24.64,
      left3 = 960 - (wide.reduce((a, b) => a + b, 0) + gap3 * 2) / 2,
      g = shot(t, edge(4), edge(5));
    if (g > 0) {
      const lead = g * arrive(t, standard),
        parts = delegationCard(CARD.left, CARD.right, CARD.top, CARD.bottom, lead),
        // The four parts and the three high-risk handoff names each stand from their words to the sentence's cut,
        // the one being spoken in ink and the rest in muted ink.
        curPart = (i) => t >= partAts[i] && t < (i < 3 ? partAts[i + 1] : Math.max(handoffAt[0], partAts[3])),
        curHand = (r) => t >= handoffAt[r] && (r < 2 ? t < handoffAt[r + 1] : true);
      nameText(L("标准档和高风险档的委托", "A delegation of standard or high-risk work"), 960, 200, {
        alpha: lead,
      });
      nameText(L("写明四个方面", "States four things"), 960, 238, {
        alpha: g * arrive(t, four),
        color: P.muted,
        size: NOTE,
      });
      partNames.forEach((name, i) => {
        const [y0, y1] = parts[i],
          a = g * arrive(t, partAts[i]);
        nameText(name, TEXT_X, (y0 + y1) / 2, {
          align: "left",
          alpha: a,
          color: curPart(i) ? P.ink : P.muted,
          set: "parts",
        });
        const n = i === 1 ? 3 : 2;
        for (let r = 0; r < n; r++) {
          const ry = (y0 + y1) / 2 + (n === 3 ? (r - 1) * 30 : r ? 18 : -18);
          line(TEXT_X + L(270, 395), ry, TEXT_X + (r ? L(470, 500) : 580), ry, {
            color: P.ink,
            width: WEIGHT,
            alpha: a * 0.3,
          });
        }
      });
      let x3 = left3;
      handoff.forEach((v, r) => {
        nameText(v, x3, CARD.bottom + 36, {
          align: "left",
          alpha: g * arrive(t, handoffAt[r]),
          size: NOTE,
          color: curHand(r) ? P.ink : P.muted,
          set: "handoff",
        });
        x3 += wide[r] + gap3;
      });
    }
  }

  // S5 — missing context that does not materially affect direction, safety or authority: the Agent continues on
  // stated assumptions; the five things that, if they cannot be established, must stop and ask.
  {
    const [missing, notAffect, agent, should, cont, undetermined, stopAsk] = ats(s, [
        "missing-context",
        "not-affect",
        "agent-2",
        "should",
        "continue",
        "undetermined",
        "stop-ask",
      ]),
      five = ats(s, ["target", "fact-source", "person", "authority", "consequence"]),
      fiveNames = [
        L("对象", "The target"),
        L("事实依据", "Fact source"),
        L("负责人", "Owner"),
        L("权限", "Authority"),
        L("后果", "Consequence"),
      ],
      goName = L("带着讲明的合理假设继续", ["Continue on reasonable", "stated assumptions"]),
      g = shot(t, edge(5), null);
    if (g > 0) {
      const lead = g * arrive(t, missing),
        a = g * arrive(t, agent),
        halt = g * arrive(t, stopAsk),
        cur = (i) => t >= five[i] && (i < 4 ? t < five[i + 1] : true);
      ring(960, GO_Y, { alpha: lead });
      line(WAY_ON.left, GO_Y, 936, GO_Y, { color: P.line, width: WEIGHT, alpha: lead });
      line(984, GO_Y, WAY_ON.right, GO_Y, { color: P.line, width: WEIGHT, alpha: lead });
      nameText(L("缺少的背景", "Missing context"), 960, GO_Y - L(80, 70), { alpha: lead });
      nameText(
        L(["不实质影响方向、安全或权限"], ["Does not materially affect", "direction, safety or authority"]),
        960,
        GO_Y + L(64, 70),
        { alpha: g * arrive(t, notAffect), size: NOTE, color: P.muted },
      );
      inkAgent(ASK_AGENT_X, 590, { alpha: a });
      nameText(L("智能体", "The Agent"), ASK_AGENT_X, 650, { alpha: a });
      link(ASK_AGENT_X, 564, WAY_ON.left, GO_Y, {
        route: "vh",
        width: WEIGHT,
        alpha: a,
        draw: { t, at: agent },
        end: false,
      });
      gearMark(1430, GO_Y, 26, {
        alpha: g * arrive(t, should),
        turn:
          clamp((voiceTime(t) - voiceTime(arriveAt(Math.min(should, cont)))) / 3) * (Math.PI / 2),
      });
      force(
        "should",
        1430 - widest(goName, NOTE) / 2 - 24,
        GO_Y + 70,
        rowBar(NOTE, L(0, 1)),
        g * arrive(t, should),
      );
      nameText(goName, 1430, GO_Y + 70, { alpha: g * arrive(t, cont), size: NOTE });
      // The five stand from their words to the scene's end, the one being spoken in ink and the rest in muted ink.
      five.forEach((at5, i) => {
        const r = g * arrive(t, five[i]);
        ring(OPEN_X[i], STOP_Y, { alpha: r });
        nameText(fiveNames[i], OPEN_X[i], STOP_Y + 44, {
          alpha: r,
          size: NOTE,
          valign: "top",
          color: cur(i) ? P.ink : P.muted,
          set: "five",
        });
      });
      link(ASK_AGENT_X + 26, 590, OPEN_X[0] - 24, STOP_Y, {
        route: "hvh",
        mid: L(470, 438),
        width: WEIGHT,
        alpha: g * arrive(t, five[0]),
        draw: { t, at: five[0] },
        end: false,
      });
      nameText(L("无法确定", "Cannot be established"), OPEN_X[4] + 50, STOP_Y, {
        align: "left",
        alpha: g * arrive(t, undetermined),
      });
      stopMark(OPEN_X[4] + 130, STOP_Y + 70, 24, { alpha: halt });
      nameText(L("必须停下来问", "Must stop and ask"), OPEN_X[4] + 194, STOP_Y + 70, {
        align: "left",
        alpha: halt,
      });
    }
  }
}
