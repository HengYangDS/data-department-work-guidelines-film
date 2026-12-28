/* 02 purpose: what the guidelines guard against and how they are used. Where value does not lie, the contract and its
 * four failures, the nine functions it binds and who it binds, the work's six moves, and the map of the eight pages
 * that a reader opens from the question at hand. Each spoken sentence is its own shot; a spoken list keeps every named
 * item to the sentence's cut, the item being spoken in ink, and no frame holds more than twelve names. */

import { ctx } from "../../canvas.js";
import {
  WEIGHT,
  agentMark,
  arrive,
  arriveAt,
  balanceMark,
  documentMark,
  filmMark,
  force,
  personMark,
  pips,
  refusedName,
  sealMark,
  tableMark,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { dot, line, measure, stroke } from "filmkit/drawing/strokes.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { at, partTimes } from "../../timing/anchors.js";
import { ramp } from "filmkit/timing/easing.js";
import { sentenceShots, shot } from "../../timing/shots.js";
import { scenes } from "filmkit/scenes/registry.js";
import {
  GRID,
  MAP_Y,
  MOVES,
  PITCH,
  RING,
  SIX,
  SIX_SIZE,
  THREE,
  WAVES,
  angle,
  bands,
  card,
  colAt,
  columns,
  moveName,
  ring,
  tiles,
} from "./parts.js";

const ats = (s, names) => names.map((v) => at(s, v));

/* The value the work is not: an H whose crossbar carries the heading, the four places named one after another. */
const H = { left: 700, right: 1220, cx: 960, cy: 540, top: 386, bottom: 694 },
  PLACE = [
    [H.left, -1],
    [H.right, -1],
    [H.left, 1],
    [H.right, 1],
  ];

/* The contract: the page on the cards' axis, the failures' rule under it with the count and its pips at its middle. */
const AXIS = L(972, 990),
  RULE_ENDS = [AXIS - L(400, 455), AXIS + L(400, 455)],
  FAILURE_RULE_Y = 870;

scenes["02"] = function (s, t) {
  const S = sentenceShots(s),
    edge = (i) => (i < S.length ? S[i].from : null);

  // S0 — the value of data work is not a file, a table, a report or a process started: the four refused names stand
  // together from their words to the sentence's cut.
  {
    const g = shot(t, null, edge(1));
    if (g > 0) {
      const [value, file, table, report, started] = ats(s, [
          "value",
          "file",
          "table",
          "report",
          "process",
        ]),
        heading = L("数据工作的价值", "The value of data work"),
        half = measure(heading) / 2 + 24,
        head = g * ramp(t, arriveAt(value), 0.4),
        rail = { color: P.line, width: WEIGHT, alpha: head };
      nameText(heading, H.cx, H.cy, { alpha: head });
      line(H.left, H.cy, H.cx - half, H.cy, rail);
      line(H.cx + half, H.cy, H.right, H.cy, rail);
      for (const x of [H.left, H.right]) line(x, H.top, x, H.cy, rail);
      const alphas = [file, table, report, started].map(
          (when) => g * ramp(t, arriveAt(when), 0.4),
        ),
        names = [
          L("一个文件", "A file"),
          L("一张表", "A table"),
          L("一份报告", "A report"),
          L("启动一个流程", "A process started"),
        ],
        lower = g * ramp(t, arriveAt(table), 0.4);
      for (const x of [H.left, H.right])
        line(x, H.cy, x, H.bottom, {
          color: P.line,
          width: WEIGHT,
          alpha: lower,
        });
      names.forEach((name, i) => {
        const a = alphas[i],
          [x, side] = PLACE[i],
          my = side < 0 ? H.top - 48 : H.bottom + 48;
        if (i === 0)
          documentMark(x - 34, my - 44, 68, 88, { alpha: a, rows: 2 });
        if (i === 1) tableMark(x - 50, my - 35, 100, 70, { alpha: a });
        if (i === 2)
          documentMark(x - 40, my - 44, 80, 88, { alpha: a, rows: 4 });
        if (i === 3) {
          line(x - 60, my, x + 60, my, {
            color: P.line,
            width: WEIGHT,
            alpha: a,
          });
          for (const dx of [-60, 0, 60])
            dot(x + dx, my, 12, { color: P.ink, alpha: a });
        }
        refusedName(name, x, my + side * 72, { alpha: a, set: "places" });
      });
    }
  }

  // S1 — the guidelines are a work-quality contract against four failures.
  {
    const g = shot(t, edge(1), edge(2));
    if (g > 0) {
      const contract = at(s, "contract"),
        lead = g;
      documentMark(AXIS - 55, 199, 110, 140, { alpha: lead, rows: 5 });
      nameText(L("工作质量契约", "Work-quality contract"), AXIS, 396, {
        alpha: lead,
      });
      const names = ats(s, ["reasoning", "patch", "communication", "ai"]),
        four = at(s, "four-failures"),
        countAt = en
          ? Math.max(contract, four - 1.3)
          : partTimes(s, "four-failures", ["针对"])[0] - 0.25,
        head = g * arrive(t, countAt),
        count = L("四种失败", "Four failures"),
        PIPS = { pitch: 34, n: 4 },
        group = measure(count) + 24 + (PIPS.n - 1) * PIPS.pitch + 18,
        from = AXIS - group / 2;
      nameText(count, from, FAILURE_RULE_Y, {
        align: "left",
        color: P.unknown,
        alpha: head,
      });
      pips(
        AXIS + group / 2 - 9 - ((PIPS.n - 1) * PIPS.pitch) / 2,
        FAILURE_RULE_Y,
        PIPS.n,
        names.map((w) => ramp(t, w - 0.1, 0.35)),
        { alpha: head, color: P.unknown },
      );
      const rule = {
        color: P.line,
        width: WEIGHT,
        alpha: g * arrive(t, Math.max(contract, countAt - 0.4)),
      };
      line(RULE_ENDS[0], FAILURE_RULE_Y, from - 24, FAILURE_RULE_Y, rule);
      line(
        AXIS + group / 2 + 24,
        FAILURE_RULE_Y,
        RULE_ENDS[1],
        FAILURE_RULE_Y,
        rule,
      );
    }
  }

  // S2 — the first failure (disordered reasoning) and the second (a quick fix) stand one above the other, centred on
  // the frame's middle, to the sentence's cut, the one being spoken in ink.
  {
    const patch = at(s, "patch"),
      g = shot(t, edge(2), edge(3));
    if (g > 0) {
      const failures = [
          [
            L("推理混乱", "Disordered reasoning"),
            at(s, "reasoning"),
            L("把事实和选择混为一谈", "confuses facts with choices"),
            at(s, "reasoning-q"),
          ],
          [
            L("临时修补", "A quick fix"),
            patch,
            L("背后的机制原封不动", "leaves the underlying mechanism untouched"),
            at(s, "patch-q"),
          ],
        ],
        current = (k) => (k === 0 ? t < patch : t >= patch);
      failures.forEach(([name, nameAt, note, noteAt], k) =>
        card(t, g, name, nameAt, note, noteAt, {
          y: k ? 605 : 415,
          color: current(k) ? P.ink : P.muted,
          set: "failures-1",
        }),
      );
    }
  }

  // S3 — the third failure (communication) and the fourth (AI) stand one above the other, centred on the frame's
  // middle, to the sentence's cut.
  {
    const ai = at(s, "ai"),
      g = shot(t, edge(3), edge(4));
    if (g > 0) {
      const failures = [
          [
            L("沟通", "Communication"),
            at(s, "communication"),
            L("没有人能够决定或行动", "leaves no one able to decide or act"),
            at(s, "no-one"),
          ],
          [
            L("人工智能", "AI"),
            ai,
            L(
              "只增加材料，判断和结果并没有因此更可靠",
              ["produces more material without making", "judgment or outcomes more reliable"],
            ),
            en
              ? [
                  at(s, "material"),
                  partTimes(s, "material-q", ["judgment or outcomes more reliable"])[0],
                ]
              : at(s, "material"),
          ],
        ],
        current = (k) => (k === 0 ? t < ai : t >= ai);
      failures.forEach(([name, nameAt, note, noteAt], k) =>
        card(t, g, name, nameAt, note, noteAt, {
          y: k ? 605 : 415,
          color: current(k) ? P.ink : P.muted,
          set: "failures-2",
        }),
      );
    }
  }

  // S4 — the nine functions: the count, the six columns in two waves, the three bands and the owner's line, all kept
  // to the sentence's cut, the function being spoken in ink.
  {
    const six = at(s, "six"),
      three = at(s, "three"),
      methods = at(s, "methods"),
      tradeoffs = at(s, "tradeoffs"),
      g = shot(t, edge(4), at(s, "members"));
    if (g > 0) {
      const head = g * arrive(t, at(s, "this-contract"));
      nameText(L("全部九类职能", "The department’s functions"), 960, 292, {
        alpha: head,
        size: NOTE,
        set: "functions",
      });
      pips(960, 334, 9, [], { alpha: head });
      const cols = SIX.map((_, k) => colAt(k, six)),
        bandsAt = THREE.map((_, k) => arriveAt(three) + 0.15 + 0.25 * k),
        when = [...cols, ...bandsAt],
        current = (k) => t >= when[k] && t < (when[k + 1] ?? Infinity),
        colA = (k) => g * ramp(t, cols[k], 0.4);
      SIX.forEach((name, k) => {
        columns(colA(k), k, k);
        nameText(name, GRID.left + k * PITCH + 14, GRID.names, {
          align: "left",
          alpha: colA(k),
          size: SIX_SIZE,
          color: current(k) ? P.ink : P.muted,
          set: "functions",
        });
      });
      // The boundary at each wave's right edge stands with the name on its left, as no column stands before its name.
      columns(colA(2), 3, 3);
      columns(colA(5), 6, 6);
      bands(g, ramp(t, arriveAt(methods), 0.4), true, t, three, {
        set: "functions",
        nameColor: (k) => (current(6 + k) ? P.ink : P.muted),
      });
      link(GRID.left, GRID.base, GRID.right, GRID.base, {
        width: WEIGHT,
        alpha: g * arrive(t, tradeoffs),
        draw: { t, at: tradeoffs },
        end: false,
      });
      nameText(
        L(
          "责任领域，不是下设部门或组织架构图",
          "Areas of responsibility, not departments or an organization chart",
        ),
        960,
        687,
        { color: P.muted, alpha: g * arrive(t, tradeoffs), size: NOTE, set: "functions" },
      );
    }
  }

  // S5 — it binds the department's members and the Agents under their delegation.
  {
    const g = shot(t, at(s, "members"), edge(6));
    if (g > 0) {
      const member = g * arrive(t, at(s, "members")),
        bound = g * arrive(t, at(s, "agents"));
      stroke(
        () => {
          ctx.moveTo(GRID.left, 704);
          ctx.lineTo(GRID.left, 720);
          ctx.lineTo(GRID.right, 720);
          ctx.lineTo(GRID.right, 704);
          ctx.moveTo(760, 720);
          ctx.lineTo(760, 734);
          ctx.moveTo(1160, 720);
          ctx.lineTo(1160, 734);
        },
        { color: P.line, width: WEIGHT, alpha: member },
      );
      line(760, 734, 760, 742, { width: WEIGHT, alpha: member });
      line(1160, 734, 1160, 742, { width: WEIGHT, alpha: bound });
      personMark(760, 772, { alpha: member, size: 1.1 });
      nameText(L("部门成员", "Members"), 760, 826, { alpha: member });
      agentMark(1160, 770, { alpha: bound, size: 1.2 });
      nameText(L("智能体", "Agents"), 1160, 826, { alpha: bound });
    }
  }

  // S6 — one piece of work through six moves: the ring and its six dots and names, each arriving on its word and kept
  // to the sentence's cut, the move being spoken in ink.
  {
    const moves = ats(s, MOVES.map((m) => m[0])),
      g = shot(t, edge(6), edge(7));
    if (g > 0) {
      ring(g);
      nameText(L("一项工作", "One piece of work"), RING.x - 10, RING.y + 58, {
        alpha: g,
      });
      for (let i = 0; i < 6; i++) {
        const a = g * ramp(t, arriveAt(moves[i]), 0.4),
          current = t >= moves[i] && (i === 5 || t < moves[i + 1]);
        dot(
          RING.x + RING.r * Math.cos(angle(i)),
          RING.y + RING.r * Math.sin(angle(i)),
          14,
          { color: P.ink, alpha: a },
        );
        moveName(i, a, current ? P.ink : P.muted, "moves");
      }
    }
  }

  // S7 — these actions guide the work; when evidence or risk changes, the affected judgment must be reviewed.
  {
    const changes = at(s, "changes"),
      review = at(s, "review");
    let g = shot(t, edge(7), changes);
    if (g > 0) {
      const guide = g * arrive(t, at(s, "guide"));
      ring(guide);
      for (let i = 0; i < 6; i++)
        dot(
          RING.x + RING.r * Math.cos(angle(i)),
          RING.y + RING.r * Math.sin(angle(i)),
          14,
          {
            color: P.ink,
            alpha: guide,
          },
        );
      nameText(L("这些动作", "These actions"), RING.x - 10, RING.y + 58, {
        alpha: guide,
      });
    }
    g = shot(t, changes, edge(8));
    if (g > 0) {
      const judged = g * ramp(t, arriveAt(changes), 0.4),
        reviewed = g * ramp(t, arriveAt(review), 0.4);
      balanceMark(RING.x, 480, { alpha: judged * (1 - reviewed) });
      balanceMark(RING.x, 480, { alpha: reviewed, color: P.authority });
      nameText(L("证据或风险变了", "Evidence or risk changes"), RING.x, 380, {
        alpha: g * arrive(t, changes),
      });
      const shown = reviewed,
        pieces = L(
          ["受影响的判断", "必须重新审视"],
          ["The affected judgment ", "must be reviewed"],
        ),
        whole = measure(pieces.join("")),
        left = RING.x - whole / 2;
      pieces.reduce((x, piece) => {
        nameText(piece.trim(), x, 640, {
          align: "left",
          color: P.authority,
          alpha: shown,
        });
        return x + measure(piece);
      }, left);
      // "受影响的判断" and "必须重新审视" are two names on one line: draw each on its own, not as one whole.
      force("must", left - 24, 640, 36, shown);
    }
  }

  // S8 — used from the work question at hand; the pages are named in three waves, the next needed page lit.
  {
    const W = WAVES,
      nextPage = at(s, "next-page"),
      question = at(s, "question");
    let g = shot(t, edge(8), W[0]);
    if (g > 0) {
      nameText(L("使用指南", "The guidelines are used"), 960, 690, {
        alpha: g * arrive(t, at(s, "use")),
      });
      const text = L("手头的工作问题", "The work question at hand"),
        width = 50 + measure(text),
        lead =
          g *
          ramp(t, arriveAt(question), 0.4) *
          (1 - ramp(t, W[0] - 0.45, 0.35));
      personMark(960 - width / 2 + 14, 306, { alpha: lead });
      nameText(text, 960 - width / 2 + 50, 306, { align: "left", alpha: lead });
    }
    const lit = 0,
      litAt = ramp(t, arriveAt(nextPage), 0.45);
    // In English the eight pages stand as one grid from the first wave to the sentence's cut.
    if (en) {
      g = shot(t, W[0], edge(9));
      if (g > 0) {
        const a = g * arrive(t, W[0]);
        tiles(() => a, () => a, lit, litAt);
      }
    } else
      for (const [k, lo, hi] of [
        [0, 3, 6],
        [1, 0, 3],
        [2, 6, 8],
      ]) {
        g = shot(t, W[k], k < 2 ? W[k + 1] : edge(9));
        if (g <= 0) continue;
        const a = g * arrive(t, W[k]);
        tiles(
          (i) => (i >= lo && i < hi ? a : 0),
          (i) => (i >= lo && i < hi ? a : 0),
          lit,
          k === 1 ? litAt : 0,
        );
      }
  }

  // S9 — the film is an entry; the guidelines' own text governs.
  {
    const g = shot(t, edge(9), null);
    if (g > 0) {
      const film = g * arrive(t, at(s, "film-is")),
        door = g * arrive(t, at(s, "entry")),
        rule = g * arrive(t, at(s, "governs"));
      filmMark(560, MAP_Y + 210, { alpha: film });
      nameText(L("本片", "The film"), 604, MAP_Y + 210, {
        align: "left",
        alpha: film,
      });
      link(560, MAP_Y + 186, 560, MAP_Y + 111, {
        width: WEIGHT,
        alpha: door,
        draw: { t, at: at(s, "entry") },
      });
      nameText(L("入口", "An entry point"), 580, MAP_Y + 148, {
        align: "left",
        alpha: door,
        size: NOTE,
      });
      sealMark(1120, MAP_Y + 210, 22, { alpha: rule });
      nameText(
        L("以指南原文为准", "The guidelines’ text governs"),
        1160,
        MAP_Y + 210,
        {
          align: "left",
          color: P.authority,
          alpha: rule,
        },
      );
    }
  }
};
