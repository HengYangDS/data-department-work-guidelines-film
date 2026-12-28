/* 03 authority: who may decide what to do. Each spoken sentence is its own shot (design.md, Decision 1): the strong
 * result and the two questions, the authority to act that answers who may decide, the order of authority to act and
 * its ranks, what clarifying the order does not grant, the duty to establish a waiver and the conflict's way out,
 * the agent and file that grant nothing to themselves, and the professional judgment whose seal is authority. Every
 * mark and name arrives on a word of its sentence and leaves with the sentence's shot. */

import {
  WEIGHT,
  agentMark,
  arrive,
  authorityColumns,
  backtestCard,
  balanceMark,
  documentMark,
  gearMark,
  personMark,
  refusedName,
  ruleRow,
  saidAt,
  sealMark,
  tile,
} from "../../case/objects.js";
import { opens } from "../../case/arrival.js";
import { box, labelSize, line, measure, text } from "filmkit/drawing/strokes.js";
import { cross } from "../../drawing/symbols.js";
import { hangOf } from "filmkit/naming/names.js";
import { LEADING, nameText, wholeOf, wrapName } from "../../naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { at, partTimes } from "../../timing/anchors.js";
import { scenes } from "filmkit/scenes/registry.js";
import { sentenceShots, shot } from "../../timing/shots.js";

const ids = (s, names) => names.map((v) => at(s, v));

/* A rank of the order of authority to act: its name in a card. The name is a line or authored lines, each with its
 * own arrival (`alpha` one number for all, or one per line), so a line its sentence says later joins on its words. */
const RANK = { w: 860, y: 450, h: 96 };
function rankShot(t, name, alpha, o = {}) {
  const {
      x = 960 - RANK.w / 2,
      y = RANK.y,
      w = RANK.w,
      h = RANK.h,
      color = P.muted,
      set = null,
    } = o,
    lines = Array.isArray(name) ? name : wrapName(name, w - 60, LABEL),
    at = (k) => (Array.isArray(alpha) ? alpha[Math.min(k, alpha.length - 1)] : alpha),
    em = labelSize(LABEL),
    step = em * LEADING,
    top = y + h / 2 - (step * (lines.length - 1)) / 2,
    whole = wholeOf(lines);
  box(x, y, w, h, {
    fill: P.row,
    stroke: P.line,
    width: WEIGHT,
    alpha: at(0),
  });
  lines.forEach((line, k) =>
    text(line, x + w / 2 + hangOf(line, "center", LABEL), top + k * step, LABEL, {
      align: "center",
      color,
      alpha: at(k),
      whole,
      ...(set ? { set } : {}),
    }),
  );
}

scenes["03"] = function (s, t) {
  const shots = sentenceShots(s);
  if (shots.length !== 8)
    throw Error(`Scene 03: expected 8 sentences, found ${shots.length}`);
  const edge = (i) => (i < shots.length ? shots[i].from : null),
    [
      result,
      two,
      act,
      answers,
      law,
      owner,
      contracts,
      plans,
      projects,
      noWaive,
      waive,
      establish,
      conflictWhen,
      decideFirst,
      agentsFiles,
      selfGrant,
      expertise,
      competent,
      grantsNo,
      authorityWord,
    ] = ids(s, [
      "result",
      "two",
      "act",
      "answers",
      "law",
      "owner",
      "contracts",
      "plans",
      "projects",
      "no-waive",
      "waive",
      "establish",
      "conflict-when",
      "decide-first",
      "agents-files",
      "self-grant",
      "expertise",
      "competent",
      "grants-no",
      "authority-word",
    ]);

  /* S0 a · 看上去很好的结果: the strong result as the case's card, its curve rising. */
  if (shot(t, null, two)) {
    const a = Math.max(opens(t, s), arrive(t, shots[0].from));
    backtestCard(1100, 360, 260, 170, { alpha: a, name: 0, on: 1, dashed: 1 });
    nameText(L("看上去很好的结果", "The strong result"), 1230, 560, {
      alpha: arrive(t, result),
    });
  }
  /* S0 b · 先要分清两个问题：谁可以决定，什么能够确立事实。 The two questions as two tiles under their heading. */
  if (shot(t, two, edge(1))) {
    nameText(L("两个问题", "Two questions"), 960, 390, {
      alpha: arrive(t, two),
      size: LABEL,
    });
    tile(
      L("谁可以决定", "Who may decide"),
      660,
      490,
      400,
      arrive(t, at(s, "who")),
    );
    tile(
      L("能够确立事实", "What can establish a fact"),
      1260,
      490,
      400,
      arrive(t, at(s, "what")),
    );
  }
  /* S1 · 行动依据，回答谁可以决定做什么。 The act's column lit: its name, its question and the person who decides. */
  if (shot(t, shots[1].from, edge(2)))
    authorityColumns(430, {
      xs: [960, 960],
      divider: 0,
      act: arrive(t, act),
      who: arrive(t, answers),
      facts: 0,
      what: 0,
    });
  if (en) {
    /* en — the four ranks stand in one centred column of four cards from their words to the sentence cut, the rank
     * being spoken in ink; each card is under the frame audit's container size (height under 100 px), and each line
     * arrives on its own words. */
    if (shot(t, shots[2].from, edge(4))) {
      ruleRow(L("必须遵循的次序", "An order that must be applied"), 960, 340, arrive(t, shots[2].from), {
        size: 26,
      });
      const ranks = [
          [
            "law",
            L(
              "法律、法规、安全要求和公司的强制政策",
              ["Law, regulation, security requirements", "and mandatory company policy"],
            ),
          ],
          [
            "owner",
            L(
              "经授权的负责人对当前事项的明确决定",
              ["The explicit decision of the authorized", "owner for the current matter"],
            ),
          ],
          [
            "contracts",
            L(
              "有效的契约、政策、规范和决策记录",
              ["Effective contracts, policies,", "specifications and decision records"],
            ),
          ],
          [
            "plans",
            L(
              "工作计划、临时约定和个人偏好",
              ["Work plans, provisional agreements", "and personal preferences"],
            ),
          ],
        ],
        ys = [400, 510, 620, 730],
        w = 860,
        h = 88,
        whens = ranks.map(([id, name]) =>
          partTimes(s, id, Array.isArray(name) ? name : wrapName(name, w - 60, LABEL)),
        );
      ranks.forEach(([, name], k) => {
        const when = whens[k],
          cur = t >= when[0] && (k === 3 || t < whens[k + 1][0]);
        rankShot(t, name, when.map((v) => arrive(t, v)), {
          x: 960 - w / 2,
          y: ys[k],
          w,
          h,
          color: cur ? P.ink : P.muted,
          set: "ranks",
        });
      });
    }
  } else {
  /* S2 · 它有一个必须遵循的次序：首先是法律、法规、安全要求和公司的强制政策；在这些范围之内，是经授权的负责人对当前事项的明确决定。 */
  if (shot(t, shots[2].from, owner)) {
    ruleRow(
      L("必须遵循的次序", "An order that must be applied"),
      960,
      380,
      arrive(t, shots[2].from),
      {
        size: 26,
      },
    );
    rankShot(
      t,
      L(
        "法律、法规、安全要求和公司的强制政策",
        ["Law, regulation, security requirements", "and mandatory company policy"],
      ),
      en
        ? [
            arrive(t, law),
            arrive(t, partTimes(s, "law", ["and mandatory company policy"])[0]),
          ]
        : arrive(t, law),
    );
  }
  if (shot(t, owner, contracts))
    rankShot(
      t,
      L(
        "经授权的负责人对当前事项的明确决定",
        "The explicit decision of the authorized owner for the current matter",
      ),
      arrive(t, owner),
    );
  /* S3 · 再往下，是有效的契约、政策、规范和决策记录；最后才是工作计划、临时约定和个人偏好。 */
  if (shot(t, contracts, plans))
    rankShot(
      t,
      L(
        "有效的契约、政策、规范和决策记录",
        ["Effective contracts, policies,", "specifications and decision records"],
      ),
      en
        ? [
            arrive(t, contracts),
            arrive(t, partTimes(s, "contracts", ["specifications and decision records"])[0]),
          ]
        : arrive(t, contracts),
    );
  if (shot(t, plans, edge(4)))
    rankShot(
      t,
      L(
        "工作计划、临时约定和个人偏好",
        "Work plans, provisional agreements and personal preferences",
      ),
      arrive(t, plans),
    );
  }
  /* S4 · 项目可以细化这个次序，但细化不授予豁免义务的权限。 The project's clarification, and its authority refused. */
  if (shot(t, shots[4].from, edge(5))) {
    const clarify = L("细化这个次序", "Clarify this order"),
      name = measure(clarify, LABEL),
      left = 960 - (40 + 20 + name) / 2,
      a = arrive(t, projects);
    documentMark(left, 430, 40, 52, { alpha: a, rows: 2 });
    nameText(clarify, left + 60, 456, { align: "left", alpha: a, size: LABEL });
    refusedName(
      L("授予豁免义务的权限", ["Authority to waive", "an obligation"]),
      960,
      552,
      {
        alpha: arrive(t, en ? saidAt(s, "no-waive", "authority") : noWaive),
        size: LABEL,
      },
    );
  }
  /* S5 a · 要豁免一项义务，必须在行动之前确立这项权限，并解决所有冲突。 */
  if (shot(t, shots[5].from, conflictWhen)) {
    nameText(L("豁免一项义务", "Waive an obligation"), 960, 410, {
      alpha: Math.max(arrive(t, waive), arrive(t, shots[5].from)),
      color: P.unknown,
      size: LABEL,
    });
    ruleRow(
      L("在行动之前确立这项权限，并解决所有冲突", [
        "Established, and any conflict",
        "resolved, before acting",
      ]),
      960,
      500,
      arrive(t, establish),
      { kind: "must", size: LABEL, width: 880 },
    );
  }
  /* S5 b · 项目规则与指南或更高的约束冲突时：the project's rules and the conflict between them. */
  if (shot(t, conflictWhen, decideFirst)) {
    const whenEnd = at(s, "conflict-when", { end: true }),
      conflictAt = L(whenEnd - 0.5, conflictWhen),
      rulesName = L("项目规则", "Project rules"),
      conflictName = L("冲突", "A conflict"),
      rw = measure(rulesName, LABEL),
      cw = measure(conflictName, LABEL),
      gap = L(45, 14),
      width = 36 + 16 + rw + gap + cw,
      left = 960 - width / 2,
      [docX, rulesX, conflictX] = L(
        [left, left + 52, left + 52 + rw + gap],
        [left + cw + gap, left + cw + gap + 52, left],
      ),
      y = 480;
    documentMark(docX, y - 28, 36, 48, {
      alpha: arrive(t, conflictWhen),
      rows: 2,
    });
    nameText(rulesName, rulesX, y, {
      align: "left",
      alpha: arrive(t, conflictWhen),
      size: LABEL,
    });
    nameText(conflictName, conflictX, y, {
      align: "left",
      color: P.unknown,
      alpha: arrive(t, conflictAt),
      size: LABEL,
    });
  }
  /* S5 c · 必须讲明冲突和它的影响，交给有权的人决定。 */
  if (shot(t, decideFirst, edge(6)))
    ruleRow(
      L("讲明冲突和它的影响，交给有权的人决定", [
        "Go, with its impact,",
        "to an authorized decision",
      ]),
      960,
      480,
      arrive(t, decideFirst),
      { kind: "must", size: LABEL, width: 880 },
    );
  /* S6 a · 智能体、工具或仓库里的文件：the agent, the tool and the file. */
  if (shot(t, shots[6].from, selfGrant)) {
    const agentName = L("智能体", "Agent"),
      toolName = L("工具", "Tool"),
      fileName = L("文件", "File"),
      aw = measure(agentName, LABEL),
      tw = measure(toolName, LABEL),
      fw = measure(fileName, LABEL),
      left = 960 - (44 + 14 + aw + 24 + 52 + 14 + tw + 24 + 46 + 14 + fw) / 2,
      y = 480,
      toolAt = saidAt(s, "agents-files", toolName),
      tooled = arrive(t, toolAt),
      docLeft = left + 44 + 14 + aw + 24 + 52 + 14 + tw + 24,
      filed = arrive(t, at(s, "agents-files", { end: true }) - 0.4);
    agentMark(left + 22, y, { alpha: arrive(t, agentsFiles) });
    nameText(agentName, left + 58, y, {
      align: "left",
      alpha: arrive(t, agentsFiles),
      size: LABEL,
    });
    gearMark(left + 44 + 14 + aw + 24 + 26, y, 20, { alpha: tooled });
    nameText(toolName, left + 44 + 14 + aw + 24 + 52 + 14, y, {
      align: "left",
      alpha: tooled,
      size: LABEL,
    });
    documentMark(docLeft, y - 30, 46, 60, { alpha: filed, rows: 2 });
    nameText(fileName, docLeft + 60, y, {
      align: "left",
      alpha: filed,
      size: LABEL,
    });
  }
  /* S6 b · 都不能给自己授予组织权限：the refusal. */
  if (shot(t, selfGrant, edge(7)))
    refusedName(
      L("给自己授予组织权限", ["Grant organizational", "authority to itself"]),
      960,
      480,
      { alpha: arrive(t, selfGrant), size: LABEL },
    );
  /* S7 · 专业判断，属于具备相关能力、又能接触事实的人；但专业能力本身，不授予决定或行动的权限。 */
  const judgment = L("专业判断", "Professional judgment"),
    authorityName = L("权限", "Authority"),
    jw = measure(judgment, LABEL),
    aw2 = measure(authorityName, LABEL),
    left = 960 - (154 + jw + 84 + 190 + aw2) / 2,
    y = 480,
    lineX = left + 154 + jw + 84,
    refusedAt = L(Math.max(at(s, "competent"), grantsNo - 1.4), grantsNo);
  const judged = (t) => {
    personMark(left + 20, y + 4, { alpha: arrive(t, competent), size: 0.85 });
    balanceMark(left + 90, y + 2, { alpha: arrive(t, expertise) });
    nameText(judgment, left + 154, y, {
      align: "left",
      alpha: arrive(t, expertise),
      size: LABEL,
    });
  };
  if (shot(t, shots[7].from, grantsNo)) judged(t);
  if (shot(t, grantsNo, authorityWord)) {
    judged(t);
    const r = arrive(t, refusedAt);
    line(lineX, y, lineX + 120, y, { color: P.line, width: WEIGHT, alpha: r });
    cross(lineX + 60, y, 24, { alpha: r, width: WEIGHT });
  }
  if (shot(t, authorityWord, edge(8))) {
    judged(t);
    sealMark(lineX + 154, y, 20, { alpha: arrive(t, authorityWord) });
    nameText(authorityName, lineX + 190, y, {
      align: "left",
      color: P.authority,
      alpha: arrive(t, authorityWord),
      size: LABEL,
    });
  }
};
