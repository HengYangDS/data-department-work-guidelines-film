/* Scene 13, sentences 4 to 8: the proposal of the corrected series as an operational feed; that as a separate decision
 * under production's checks at high risk; the five high-risk acts approved by the authorized decision owner, the Agent's
 * part refused; conflicting meanings to the authorized domain owners and what a technical decision cannot grant; and
 * the data page's five more lists, drawn one at a time. Each sentence is one shot; sub-shots cut on a word. */

import {
  WEIGHT,
  arriveAt,
  chartOf,
  completes,
  correction,
  documentMark,
  extensionTag,
  force,
  later,
  personMark,
  sealMark,
  tableMark,
  tile,
} from "../../case/objects.js";
import { ctx } from "../../canvas.js";
import { SECOND } from "../../drawing/levels.js";
import { link } from "../../drawing/links.js";
import { box, labelSize, line, stroke, text, measure } from "filmkit/drawing/strokes.js";
import { check, cross } from "../../drawing/symbols.js";
import { illustrative } from "../../framing/chapters.js";
import { nameText, wrapName } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { thoughtEnd } from "filmkit/timing/pauses.js";
import { shot } from "../../timing/shots.js";
import { mix } from "filmkit/timing/easing.js";
import { alpha, ats, inkAgent, widest } from "./parts.js";

export function secondShots(s, t, edge) {
  // S3 — someone proposes taking the corrected series as an operational feed.
  {
    const CARD = { left: L(610, 580), right: 880, top: 450, bottom: 570 },
      c = chartOf({ x0: CARD.left + 25, x1: CARD.right - 25, axis: 535, cy: 490, sy: 0.3 }),
      FEED_X = L(1140, 1150),
      FEED_Y = 530,
      PERSON = { x: L(1340, 1320), y: 344 },
      [someone, series, feed] = ats(s, ["someone", "corrected-series", "feed"]),
      g = shot(t, edge(3), edge(4));
    if (g > 0) {
    const lead = g * Math.max(alpha(t, someone), alpha(t, edge(3)));
    illustrative(lead);
    personMark(PERSON.x, PERSON.y, { alpha: lead });
    nameText(L("有人提议", "Someone proposes"), PERSON.x, PERSON.y + 58, {
      alpha: lead,
    });
    const sv = g * alpha(t, series);
    box(CARD.left, CARD.top, CARD.right - CARD.left, CARD.bottom - CARD.top, {
      fill: P.row,
      stroke: P.line,
      width: WEIGHT,
      alpha: sv,
      radius: 8,
    });
    line(c.x0, c.axis, c.x1, c.axis, { color: P.line, width: WEIGHT, alpha: sv });
    correction(c, sv, { published: 0.62 });
    nameText(L("更正后的序列", "The corrected series"), (CARD.left + CARD.right) / 2, CARD.bottom + 32, {
      alpha: sv,
    });
    const f = g * alpha(t, feed);
    link(CARD.right + 6, FEED_Y, FEED_X - 144, FEED_Y, {
      width: WEIGHT,
      alpha: f,
      draw: { t, at: feed },
    });
    tile(L("运行中的数据源", "An operational feed"), FEED_X, FEED_Y, 280, f, {
      edge: P.ink,
      dashed: 1,
      size: NOTE,
    });
    extensionTag(FEED_X + 140, FEED_Y - 66, f);
    }
  }

  // S4 — a separate decision under production's checks, at the high risk tier.
  {
    const FEED_X = L(1140, 1150),
      DECIDE_Y = 670,
      CHECK_LEFT = 516,
      [separate, checks, apply, high] = ats(s, ["separate", "checks", "apply", "high"]),
      fAt = separate + L(0.5, 0.5),
      vAt = separate + L(0.95, 0.95),
      feasibility = L("技术可行性", "Technical feasibility"),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k);
        if (has("sep")) {
          const d = g * alpha(t, separate);
          tile(L("另一项决定", "A separate decision"), FEED_X, DECIDE_Y, 280, d, {
            edge: P.authority,
            size: NOTE,
          });
        }
        if (has("F")) {
          const fe = g * alpha(t, fAt);
          force("should", FEED_X - 20 - widest(feasibility, NOTE) - 24, 750, 32, fe);
          nameText(feasibility, FEED_X - 20, 750, { align: "right", alpha: fe, size: NOTE });
        }
        if (has("V")) {
          const va = g * alpha(t, vAt);
          line(FEED_X, 726, FEED_X, 774, { color: P.line, width: WEIGHT, alpha: va });
          nameText(L("业务价值", "Business value"), FEED_X + 20, 750, {
            align: "left",
            alpha: va,
            size: NOTE,
          });
        }
        if (has("chk")) {
          const k = g * alpha(t, checks);
          [CHECK_LEFT, CHECK_LEFT + 40, CHECK_LEFT + 80].forEach((x, i) =>
            check(x, DECIDE_Y, 26, {
              color: P.ink,
              alpha: g * alpha(t, checks + 0.12 * i),
              draw: { t, at: checks + 0.12 * i },
              width: WEIGHT,
            }),
          );
          nameText(L("生产的检查", "The production checks"), CHECK_LEFT + 118, DECIDE_Y, {
            align: "left",
            alpha: k,
            size: NOTE,
          });
          link(L(CHECK_LEFT + 270, CHECK_LEFT + 414), DECIDE_Y, FEED_X - 144, DECIDE_Y, {
            width: WEIGHT,
            alpha: g * alpha(t, apply),
            draw: { t, at: apply },
          });
        }
        if (has("high")) {
          const h = g * alpha(t, high);
          link(FEED_X + 144, DECIDE_Y, FEED_X + 170, DECIDE_Y, {
            width: WEIGHT,
            alpha: h,
            draw: { t, at: high },
          });
          tile(L("高风险档", "High risk"), FEED_X + 250, DECIDE_Y, 160, h, { edge: P.ink });
        }
      };
    [
      [edge(4), fAt, ["sep"]],
      [fAt, vAt, ["sep", "F"]],
      [vAt, checks, ["sep", "F", "V"]],
      [checks, high, ["sep", "V", "chk"]],
      [high, edge(5), ["sep", "chk", "high"]],
    ].forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S5 — the five high-risk acts, the authorized decision owner's approval under its must bar, the Agent's part within
  // its scope and its way to approval refused. Names stand in a moving window of three; the Agent's mark is ink so the
  // refusal is the frame's one role colour.
  {
    const ACTS = L(
        ["用途准入", "权限变更", "生产发布", "删除或覆盖", "不可逆的操作"],
        ["Use admission", "Permission changes", "Production releases", "Deletion or overwrite", "Irreversible actions"],
      ),
      LINE_Y = 558,
      HEAD_Y = LINE_Y - 167,
      ACT_SIZE = NOTE,
      ACT_ROWS = [
        [0, 1],
        [2, 3, 4],
      ],
      ACT_Y = [LINE_Y - 101, LINE_Y - 26],
      ACT_GAP = L(60, 40),
      ACT_DX = L(16, 0),
      APPROVE_Y = LINE_Y + 90,
      OWNER_X = 650,
      AGENT_X = L(1240, 1190),
      [highRisk, admission, permissionChanges, releases, deleteAct, irreversible] = ats(s, [
        "high-risk",
        "admission",
        "permission-changes",
        "releases",
        "delete",
        "irreversible",
      ]),
      [owner, approve, agent, implement, notApprove] = ats(s, [
        "owner",
        "approve",
        "agent",
        "implement",
        "not-approve",
      ]),
      widths = ACTS.map((v) => measure(v, ACT_SIZE)),
      rowWidth = (row) => row.reduce((w, i) => w + widths[i], 0) + ACT_GAP * (row.length - 1),
      span = Math.max(...ACT_ROWS.map(rowWidth), 900),
      approval = L("批准", "Approve"),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k);
        if (keys.includes("line")) {
          const lead = g * alpha(t, highRisk);
          ACT_ROWS.forEach((row, r) => {
            let x = 960 + ACT_DX - rowWidth(row) / 2;
            for (const i of row) {
              if (has("A" + i))
                nameText(ACTS[i], x, ACT_Y[r], {
                  align: "left",
                  alpha: g * alpha(t, [highRisk, permissionChanges, releases, deleteAct, irreversible][i] ?? admission),
                  size: ACT_SIZE,
                });
              x += widths[i] + ACT_GAP;
            }
          });
          if (has("H")) nameText(L("高风险", "High risk"), 960, HEAD_Y, { alpha: lead });
          line(960 - span / 2, LINE_Y, 960 + span / 2, LINE_Y, {
            color: P.line,
            width: WEIGHT,
            alpha: lead,
          });
        }
        if (has("Approve")) {
          const ap = g * alpha(t, approve);
          link(960, LINE_Y, 960, APPROVE_Y - 44, { width: WEIGHT, alpha: ap, draw: { t, at: approve } });
          sealMark(960, APPROVE_Y, 36, { alpha: ap });
          force("must", 960 - widest(approval) / 2 - 24, APPROVE_Y + 68, 32, ap);
          nameText(approval, 960, APPROVE_Y + 68, { alpha: ap });
        }
        if (has("Owner")) {
          const o = g * alpha(t, owner);
          personMark(OWNER_X, APPROVE_Y + 4, { color: P.authority, alpha: o });
          nameText(L("经授权的决策负责人", "Authorized decision owner"), OWNER_X, APPROVE_Y + 68, {
            alpha: o,
          });
          link(OWNER_X + 40, APPROVE_Y, 918, APPROVE_Y, {
            color: P.authority,
            width: WEIGHT,
            alpha: o,
            draw: { t, at: owner },
          });
        }
        if (has("Agent")) {
          const a = g * alpha(t, agent);
          inkAgent(AGENT_X, APPROVE_Y, { alpha: a });
          nameText(L("智能体", "Agent"), AGENT_X, APPROVE_Y + 68, { alpha: a });
        }
        if (has("Impl"))
          nameText(L("执行或协助核验", "Implement or help verify"), AGENT_X + 50, APPROVE_Y, {
            align: "left",
            alpha: g * alpha(t, implement),
            size: NOTE,
            color: P.muted,
          });
        if (has("Refuse")) {
          const no = g * alpha(t, notApprove);
          link(AGENT_X - 26, APPROVE_Y, 1002, APPROVE_Y, {
            width: WEIGHT,
            alpha: no,
            draw: { t, at: notApprove },
          });
          // The seal beside it is the frame's one role colour, so the refusal is an ink cross (as S11's).
          cross((AGENT_X - 26 + 1002) / 2, APPROVE_Y, 26, {
            color: P.ink,
            alpha: g * completes(t, notApprove, 0.45),
            width: WEIGHT,
          });
        }
      },
      shots = en
        ? [
            [edge(5), admission, ["line", "H", "A0"]],
            [admission, permissionChanges, ["line", "H", "A0", "A1"]],
            [permissionChanges, releases, ["line", "A0", "A1", "A2"]],
            [releases, deleteAct, ["line", "A1", "A2", "A3"]],
            [deleteAct, irreversible, ["line", "A2", "A3", "A4"]],
            [irreversible, approve, ["line", "A2", "A3", "A4"]],
            [approve, owner, ["line", "Approve"]],
            [owner, agent, ["line", "Approve", "Owner"]],
            [agent, implement, ["line", "Approve", "Owner", "Agent"]],
            [implement, notApprove, ["line", "Approve", "Agent", "Impl"]],
            [notApprove, edge(6), ["line", "Approve", "Agent", "Impl", "Refuse"]],
          ]
        : [
            [edge(5), admission, ["line", "H"]],
            [admission, permissionChanges, ["line", "H", "A0"]],
            [permissionChanges, releases, ["line", "H", "A0", "A1"]],
            [releases, deleteAct, ["line", "A0", "A1", "A2"]],
            [deleteAct, irreversible, ["line", "A1", "A2", "A3"]],
            [irreversible, owner, ["line", "A2", "A3", "A4"]],
            [owner, approve, ["line", "Owner"]],
            [approve, agent, ["line", "Owner", "Approve"]],
            [agent, implement, ["line", "Owner", "Approve", "Agent"]],
            [implement, notApprove, ["line", "Approve", "Agent", "Impl"]],
            [notApprove, edge(6), ["line", "Approve", "Agent", "Impl", "Refuse"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S6 — conflicting meanings to the authorized domain owners; the convenient schema and the technical decision both
  // refused: a technical decision cannot grant business or use permission.
  {
    const CX = 960,
      DOC_Y = 290,
      OWNER_AT = { x: 1250, y: 560 },
      SCHEMA_X = 640,
      TECH_Y = 750,
      tw = L(260, 320),
      tx = L(820, 760),
      [conflict, domainOwner, technical, grant] = ats(s, [
        "conflict",
        "domain-owner",
        "technical",
        "grant",
      ]),
      schemaAt = domainOwner + 0.7,
      ownerName = L("经授权的领域负责人", "Authorized domain owners"),
      grantName = L("授予业务或使用的权限", ["Grant business", "or use permission"]),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k);
        if (has("C")) {
          const a = g * alpha(t, conflict);
          documentMark(CX - 115, DOC_Y, 70, 90, { alpha: a });
          documentMark(CX + 45, DOC_Y - 6, 80, 102, { alpha: a });
          stroke(
            () => {
              ctx.moveTo(CX - 12, DOC_Y + 10);
              ctx.lineTo(CX + 10, DOC_Y + 32);
              ctx.lineTo(CX - 10, DOC_Y + 50);
              ctx.lineTo(CX + 12, DOC_Y + 72);
            },
            { color: P.ink, width: WEIGHT, alpha: a },
          );
          nameText(L("含义冲突", "Conflicting meanings"), CX, DOC_Y + 130, { alpha: a });
        }
        if (has("O")) {
          const o = g * alpha(t, domainOwner);
          link(CX + 133, DOC_Y + 45, OWNER_AT.x, OWNER_AT.y - 40, {
            route: "hv",
            color: P.authority,
            width: WEIGHT,
            alpha: o,
          });
          personMark(OWNER_AT.x, OWNER_AT.y, { color: P.authority, alpha: o });
          force("must", OWNER_AT.x - widest(ownerName) / 2 - 24, OWNER_AT.y + 58, 32, o);
          nameText(ownerName, OWNER_AT.x, OWNER_AT.y + 58, { alpha: o });
        }
        if (has("S")) {
          const sa = g * alpha(t, schemaAt);
          tableMark(SCHEMA_X - 55, 522, 110, 76, { alpha: sa });
          nameText(L("图省事的表结构", "A convenient schema"), SCHEMA_X, 634, { alpha: sa });
          link(SCHEMA_X, 516, CX - 123, DOC_Y + 45, {
            route: "vh",
            width: WEIGHT,
            alpha: sa,
            upto: later(t, schemaAt, 0.45),
            land: 0.35,
          });
          // The schema's refusal is ink; the technical decision's refusal carries the rust.
          cross(SCHEMA_X, 430, 26, { color: P.ink, alpha: g * later(t, schemaAt, 0.4), width: WEIGHT });
        }
        if (has("T")) {
          const ta = g * alpha(t, technical);
          tile(L("技术决定", "Technical decision"), tx, TECH_Y, tw, ta, { edge: P.line, size: NOTE });
          link(tx + tw / 2 + 2, TECH_Y, tx + tw / 2 + 150, TECH_Y, {
            width: WEIGHT,
            alpha: g * alpha(t, grant),
            draw: { t, at: grant },
          });
          cross(tx + tw / 2 + 76, TECH_Y, 26, {
            alpha: g * later(t, grant, 0.4),
            width: WEIGHT,
          });
        }
        if (has("G"))
          nameText(grantName, tx + tw / 2 + 172, TECH_Y, {
            align: "left",
            alpha: g * alpha(t, grant),
          });
      },
      shots = en
        ? [
            [edge(6), domainOwner, ["C"]],
            [domainOwner, schemaAt, ["C", "O"]],
            [schemaAt, technical, ["C", "O", "S"]],
            [technical, grant, ["C", "S", "T"]],
            [grant, edge(7), ["T", "G"]],
          ]
        : [
            [edge(6), domainOwner, ["C"]],
            [domainOwner, schemaAt, ["C", "O"]],
            [schemaAt, technical, ["C", "O", "S"]],
            [technical, grant, ["C", "S", "T"]],
            [grant, edge(7), ["C", "T", "G"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S7 — the data page's five more lists with required items, each page drawn on its own with its rows.
  {
    const LIST_X = [636, 816, 996, 1176, 1356],
      LIST_PITCH = 355,
      ROWS = [6, 6, 5, 5, 7],
      y0 = 480,
      LISTS = L(
        [
          ["先要回答的", "六个问题"],
          ["从信号到", "受控使用的", "六个问题"],
          "五种责任",
          ["五项建模和", "生命周期决定"],
          ["生产变更的", "七项要求"],
        ],
        [
          ["Six questions", "to answer first"],
          "Six questions from a signal to controlled use",
          ["Five kinds", "of responsibility"],
          ["Five decisions", "on modeling", "and lifecycle"],
          ["Seven requirements", "of a production change"],
        ],
      ),
      [page, five, sixFirst, seven, each] = ats(s, ["page", "five", "six-first", "seven", "each"]),
      headAt = en ? five : five - 0.5,
      pageStart = sixFirst,
      last = s.words.at(-1).end,
      step = en
        ? Math.max(0.3, (last - 0.4 - pageStart) / LISTS.length)
        : Math.max(0.3, (seven - pageStart) / (LISTS.length - 1)),
      rowStep = Math.max(0, Math.min(0.3, (last - 0.4 - arriveAt(each)) / (LISTS.length - 1))),
      named = LISTS.map((name) => wrapName(name, L(Infinity, 300), NOTE)),
      xs = LIST_X ?? LISTS.map((_, i) => 960 + (i - 2) * LIST_PITCH),
      heading = L("五张带有必须条目的清单", "Five more lists with required items"),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k);
        if (has("tile"))
          tile(L("数据质量与采用", "Data Quality and Adoption"), 960, y0 - 160, 384, g * alpha(t, page), {
            edge: P.authority,
            h: 96,
          });
        if (has("head")) {
          const h = g * alpha(t, headAt);
          link(960, y0 - 112, 960, y0 - 80, { width: WEIGHT, alpha: h, end: false });
          force("must", 960 - widest(heading) / 2 - 24, y0 - 48, 36, h);
          nameText(heading, 960, y0 - 48, { alpha: h });
        }
        LISTS.forEach((_, i) => {
          if (!has("P" + i)) return;
          const start = pageStart + i * step,
            a = g * alpha(t, start),
            x = xs[i] - 45;
          documentMark(x, y0, 90, 124, { alpha: a, rows: 0 });
          for (let k = 0; k < ROWS[i]; k++) {
            const ry = y0 + 34 + (k * 80) / ROWS[i];
            line(x + 16, ry, x + (k % 2 ? 54 : 72), ry, {
              color: P.ink,
              width: WEIGHT,
              alpha: a * mix(SECOND, 1, completes(t, each, rowStep * i)),
            });
          }
          const lines = named[i],
            whole = lines.join(L("", " ")),
            lineStep = labelSize(NOTE) * 1.3;
          lines.forEach((v, k) =>
            text(v, xs[i], y0 + 180 + k * lineStep, NOTE, {
              align: "center",
              alpha: a,
              whole,
            }),
          );
        });
      };
    [
      [edge(7), headAt, ["tile"]],
      [headAt, pageStart, ["tile", "head"]],
      ...LISTS.map((_, i) => [
        pageStart + i * step,
        i + 1 < LISTS.length ? pageStart + (i + 1) * step : null,
        ["P" + i],
      ]),
    ].forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }
}
