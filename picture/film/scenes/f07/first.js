/* Scene 07, sentences 0 to 5: the three weights, risk sets the form, and the three levels with what each involves
 * and what the high level must have. */

import {
  arrive,
  documentMark,
  force,
  saidAt,
} from "../../case/objects.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { at, partTimes } from "../../timing/anchors.js";
import { ramp } from "filmkit/timing/easing.js";
import { shot } from "../../timing/shots.js";
import {
  WEIGHT_Y,
  WEIGHT_X,
  NOTE_X,
  ats,
  alpha,
  levelName,
  levelNote,
  levels,
  weightBack,
} from "./parts.js";

export function firstShots(s, t, edge) {
  const highItems = [
      [
        L("书面决定和明确授权、", "a written decision and explicit authorization,"),
        L("回滚或降级的办法、", "a rollback or degradation path,"),
      ],
      [
        L("独立评审，", "independent review,"),
        L("以及人的验收", "and human acceptance"),
      ],
    ],
    atItem = partTimes(s, "high-must", highItems.flat());
  // S0 — the three weights of the guidelines' words: each row stands from its words to the sentence's cut, the row
  // being spoken in ink.
  {
    const [words, weights, must, should, def, shouldQ, may, mayQ] = ats(s, [
        "guide-words",
        "weights",
        "must",
        "should",
        "default",
        "should-q",
        "may",
        "may-q",
      ]),
      rows = [
        [
          WEIGHT_Y[0],
          "must",
          L("必须和不得", "Must and must not"),
          must,
          [[L("不容偏离", "Allow no departure"), at(s, "must-q"), 0]],
        ],
        [
          WEIGHT_Y[1],
          "should",
          L("应当和不应当", "Should and should not"),
          should,
          [
            [L("默认做法", "Set the default"), def, -18],
            [
              L("讲明理由可以偏离", "A stated reason allows departure"),
              shouldQ,
              18,
            ],
          ],
        ],
        [
          WEIGHT_Y[2],
          "may",
          L("可以", "May"),
          may,
          [
            [
              L("把选择留给负责的人", "Leaves the choice to the responsible person"),
              mayQ,
              0,
            ],
          ],
        ],
      ],
      g = shot(t, null, edge(1));
    if (g > 0) {
      const lead =
          g * Math.max(ramp(t, s.words[0].start - 0.45, 0.4), alpha(t, words)),
        cur = rows.findLastIndex(([, , , when]) => t >= when);
      nameText(L("指南的用语", "The guidelines’ words"), 960, 250, {
        alpha: g * alpha(t, words),
      });
      nameText(L("三种分量", "Three weights"), 960, 296, {
        color: P.muted,
        alpha: g * alpha(t, weights),
        size: NOTE,
      });
      weightBack(t, lead);
      rows.forEach(([y, kind, name, when, notes], i) => {
        const a = g * alpha(t, when);
        if (kind !== "may") force(kind, WEIGHT_X - 30, y, 44, a);
        nameText(name, WEIGHT_X, y, {
          align: "left",
          color: i === cur ? P.ink : P.muted,
          alpha: a,
          set: "weights",
        });
        for (const [text, atWhen, dy] of notes)
          nameText(text, NOTE_X, y + dy, {
            align: "left",
            color: P.muted,
            size: NOTE,
            alpha: g * alpha(t, atWhen),
          });
      });
    }
  }

  // S1 — risk determines the form, not whether the duty exists.
  {
    const g = shot(t, edge(1), edge(2));
    if (g > 0) {
      const lead = g * alpha(t, at(s, "form")),
        duty = L("不决定义务是否存在", "not whether the duty exists");
      documentMark(610, 440, 64, 80, { alpha: lead, rows: 2 });
      documentMark(900, 412, 84, 108, { alpha: lead, rows: 3 });
      documentMark(1190, 384, 104, 136, { alpha: lead, rows: 4 });
      nameText(L("风险决定的是形式", "Risk determines the form"), 960, 580, {
        alpha: lead,
      });
      nameText(duty, 960, 632, {
        color: P.muted,
        alpha: g * alpha(t, saidAt(s, "not-duty", duty)),
      });
    }
  }

  // S2–S4 — the three levels of risk: the table stands from the first word to the high level's last word, each level
  // named in its row with what it involves and what it must have, the level being spoken in ink.
  {
    const [levelsAt, low, standard, high] = ats(s, [
        "levels",
        "low",
        "standard",
        "high",
      ]),
      named = [
        [0, L("低风险档", "Low risk"), low],
        [1, L("标准档", "Standard"), standard],
        [2, L("高风险档", "High risk"), high],
      ],
      g = shot(t, edge(2), atItem[0]);
    if (g > 0) {
      levels(t, g);
      nameText(L("三档", "Three levels"), 960, 230, {
        alpha: g * alpha(t, levelsAt),
        set: "levels",
      });
      const cur = named.findLastIndex(([, , when]) => t >= when);
      named.forEach(([i, name, when], k) =>
        levelName(t, g, i, name, when, k === cur ? P.ink : P.muted, "levels"),
      );
      levelNote(
        t,
        s,
        g,
        "what",
        0,
        L(
          "局部、可逆、没有对外承诺的工作",
          "local, reversible work without an external commitment",
        ),
        "low-what",
      );
      levelNote(
        t,
        s,
        g,
        "must",
        0,
        L(["在一次清楚的交流里讲明", "结论、依据和行动"], [
          "its conclusion, basis and action",
          "must be stated in one clear exchange",
        ]),
        "low-must",
      );
      levelNote(
        t,
        s,
        g,
        "what",
        1,
        L(
          ["跨角色或持续较久的工作、有相互竞争的", "方案，或者有实质的不确定"],
          [
            "cross-role or extended work, competing",
            "options or material uncertainty",
          ],
        ),
        "std-what",
      );
      levelNote(
        t,
        s,
        g,
        "must",
        1,
        L(
          ["在现有的工作记录里写下问题、", "方案、执行路径和验收"],
          [
            "the problem, options, execution path",
            "and acceptance must be recorded",
            "in the existing work record",
          ],
        ),
        "std-must",
      );
      levelNote(
        t,
        s,
        g,
        "what",
        2,
        L(
          [
            "生产、资金、敏感数据、安全或合规、",
            "删除或覆盖、不可逆的操作，或者对外承诺",
          ],
          "production, funds, sensitive data, security or compliance, deletion or overwrite, irreversibility, or an external commitment",
        ),
        "high-what",
        en ? 800 : undefined,
      );
    }
  }

  // S5 — what the high level must have: en's four requirements stand in one set from their words to the sentence
  // cut, the one being spoken in ink; zh keeps its two sub-shots of two items.
  if (en) {
    const g = shot(t, atItem[0], edge(6));
    if (g > 0) {
      const ys = [450, 506, 562, 618];
      force("must", 660, (ys[0] + ys[3]) / 2, ys[3] - ys[0] + 44, g * arrive(t, atItem[0]));
      highItems.flat().forEach((text, j) => {
        const cur = t >= atItem[j] && (j === 3 || t < atItem[j + 1]);
        nameText(text, 700, ys[j], {
          align: "left",
          alpha: g * arrive(t, atItem[j]),
          size: NOTE,
          color: cur ? P.ink : P.muted,
          set: "requirements",
        });
      });
    }
  } else {
    const mid5 = L(353.55, 336.3);
    const items = highItems;
    for (const [k, [from, to]] of [
      [0, [atItem[0], mid5]],
      [1, [mid5, edge(6)]],
    ]) {
      const g = shot(t, from, to);
      if (g <= 0) continue;
      force("must", 660, 500, 100, g * arrive(t, atItem[k * 2]));
      items[k].forEach((text, j) =>
        nameText(text, 700, 468 + j * 56, {
          align: "left",
          alpha: g * arrive(t, atItem[k * 2 + j]),
          size: NOTE,
          color: P.ink,
        }),
      );
    }
  }
}
