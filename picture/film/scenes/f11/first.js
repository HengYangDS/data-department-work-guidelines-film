/* Scene 11, sentences 1 to 4: data shown fit for a specific use before it is trusted; what a readable file, an
 * attractive chart or a promising model signal does not establish, and the four things fitness needs; the use kept
 * exploratory within its authorized scope until the evidence supports it; and the recheck before relying on a result,
 * with the two failures that stop the controlled use and escalate it. Each sentence is one shot; sub-shots cut on a
 * word of the sentence. */

import {
  WEIGHT,
  documentMark,
  force,
  later,
  neededRing,
  personMark,
  stopMark,
  tableMark,
  tile,
} from "../../case/objects.js";
import { opens } from "../../case/arrival.js";
import { ctx } from "../../canvas.js";
import { link } from "../../drawing/links.js";
import { box, line, stroke } from "filmkit/drawing/strokes.js";
import { check, cross } from "../../drawing/symbols.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { P } from "../../palette.js";
import { en, L, word } from "../../wording.js";
import { at } from "../../timing/anchors.js";
import { shot } from "../../timing/shots.js";
import { alpha, ats, widest } from "./parts.js";

export function firstShots(s, t, edge) {
  // S0 — data must be shown fit for a specific use before it is treated as trusted.
  {
    const DATA_X = 560,
      USE_X = 1300,
      CLAIM_Y = 450,
      FIT_X = (DATA_X + 128 + USE_X - 150) / 2,
      [data, use, fit, trusted] = ats(s, ["data", "use", "fit", "trusted"]),
      fitName = word("scenes.f11.first.01"),
      stage = (g, withFit, withTrust) => {
        const d = g * Math.max(opens(t, s), alpha(t, data));
        tableMark(DATA_X, CLAIM_Y - 62, 116, 124, { alpha: d });
        nameText(word("scenes.f11.first.02"), DATA_X + 58, CLAIM_Y + 94, { alpha: d });
        line(DATA_X + 128, CLAIM_Y, USE_X - 152, CLAIM_Y, {
          color: P.line,
          width: WEIGHT,
          alpha: d,
        });
        if (withFit) {
          const f = g * alpha(t, fit);
          force("must", FIT_X - widest(fitName, NOTE) / 2 - 24, CLAIM_Y - 40, 32, f);
          nameText(fitName, FIT_X, CLAIM_Y - 40, { alpha: f, size: NOTE });
        }
        tile(word("scenes.f11.first.03"), USE_X, CLAIM_Y, 300, g * alpha(t, use), {
          edge: P.ink,
          h: 96,
        });
        if (withTrust) {
          const a = g * alpha(t, trusted);
          link(USE_X, CLAIM_Y - 52, USE_X, CLAIM_Y - 84, {
            width: WEIGHT,
            alpha: a,
            draw: { t, at: trusted },
          });
          tile(word("scenes.f11.first.04"), USE_X, CLAIM_Y - 120, 180, a, { edge: P.ink });
        }
      };
    let g = shot(t, null, fit);
    if (g > 0) stage(g, false, false);
    g = shot(t, fit, trusted);
    if (g > 0) stage(g, true, false);
    g = shot(t, trusted, edge(1));
    if (g > 0) stage(g, false, true);
  }

  // S1 — the three appearances and the four open places fitness needs: the appearances gathered and refused, then the
  // needs one after another, three at most in a frame in Chinese and all four to the sentence's cut in English.
  {
    const SHOW_Y = [600, 684, 768],
      NEED_Y = [596, 652, 708, 764],
      X0 = 780,
      GATHER = 890,
      NEED_X = L(1170, 1140),
      shows = ats(s, ["file", "chart", "signal"]),
      establish = at(s, "establish"),
      needs = ats(s, ["meaning", "quality", "permission", "reproducibility"]),
      shown = [
        word("scenes.f11.first.05"),
        word("scenes.f11.first.06"),
        word("scenes.f11.first.07"),
      ],
      needNames = [
        word("scenes.f11.first.08"),
        word("scenes.f11.first.09"),
        word("scenes.f11.first.10"),
        word("scenes.f11.first.11"),
      ];
    const marks = (g) => {
      const a = shows.map((v) => g * alpha(t, v)),
        cy = SHOW_Y[1],
        wave = [];
      documentMark(X0 + 6, SHOW_Y[0] - 32, 52, 64, { alpha: a[0] });
      stroke(
        () => {
          ctx.moveTo(X0, cy - 32);
          ctx.lineTo(X0, cy + 32);
          ctx.lineTo(X0 + 66, cy + 32);
          ctx.moveTo(X0 + 10, cy + 20);
          ctx.lineTo(X0 + 28, cy);
          ctx.lineTo(X0 + 42, cy + 8);
          ctx.lineTo(X0 + 62, cy - 24);
        },
        { color: P.ink, width: WEIGHT, alpha: a[1] },
      );
      for (let i = 0; i <= 30; i++)
        wave.push([X0 + i * 2.2, SHOW_Y[2] + 6 - 18 * Math.sin(i * 0.55) * (i / 30)]);
      stroke(() => wave.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))), {
        color: P.ink,
        width: WEIGHT,
        alpha: a[2],
      });
    };
    const names = (g, full) =>
      shown.forEach((name, i) =>
        nameText(name, X0 - 24, SHOW_Y[i], {
          align: "right",
          alpha: g * (full ? 1 : alpha(t, shows[i])),
          size: NOTE,
        }),
      );
    let g = shot(t, edge(1), establish);
    if (g > 0) {
      marks(g);
      names(g, false);
    }
    g = shot(t, establish, needs[0]);
    if (g > 0) {
      marks(g);
      names(g, true);
      const est = g * alpha(t, establish);
      line(GATHER, SHOW_Y[0] - 34, GATHER, SHOW_Y[2] + 24, {
        color: P.line,
        width: WEIGHT,
        alpha: est,
      });
      link(GATHER, SHOW_Y[1], NEED_X - 12, SHOW_Y[1], {
        width: WEIGHT,
        alpha: est,
        draw: { t, at: establish },
      });
      cross((GATHER + NEED_X - 12) / 2, SHOW_Y[1], 26, {
        alpha: g * later(t, establish, 0.5),
        width: WEIGHT,
      });
    }
    needs.forEach((when, i) => {
      g = shot(t, when, i < 3 ? needs[i + 1] : edge(2));
      if (g <= 0) return;
      line(NEED_X, NEED_Y[0] - 20, NEED_X, NEED_Y[3] + 20, {
        color: P.line,
        width: WEIGHT,
        alpha: g * alpha(t, needs[0]),
      });
      // Chinese keeps a window of three; English keeps all four from their words to the sentence's cut.
      const vis = [0, 1, 2, 3].filter((k) => k <= i && (en || k >= i - 2));
      for (const k of vis) {
        const a = g * alpha(t, needs[k]),
          cur = t >= needs[k] && (k < 3 ? t < needs[k + 1] : true);
        neededRing(NEED_X + 64, NEED_Y[k], { alpha: a });
        nameText(needNames[k], NEED_X + 106, NEED_Y[k], {
          align: "left",
          alpha: a,
          ...(en && { color: cur ? P.ink : P.muted, set: "needs" }),
        });
      }
    });
  }

  // S2 — until the evidence supports the use, it stays exploratory within its authorized scope.
  {
    const g = shot(t, edge(2), edge(3));
    if (g > 0) {
      const [evidence, scope, explore] = ats(s, ["evidence", "scope", "explore"]),
        EV = { x: 910, y: 380 },
        SBox = L({ left: 660, top: 550, w: 600, h: 98 }, { left: 700, top: 550, w: 600, h: 98 }),
        my = SBox.top + SBox.h / 2,
        mx = SBox.left + SBox.w / 2,
        ev = g * Math.max(alpha(t, evidence), alpha(t, edge(2)));
      neededRing(EV.x, EV.y, { alpha: ev, r: 26 });
      nameText(word("scenes.f11.first.12"), EV.x, EV.y - 54, { alpha: ev });
      link(EV.x, EV.y + 36, EV.x, SBox.top - 4, {
        width: WEIGHT,
        end: false,
        color: P.evidence,
        alpha: ev,
        draw: { t, at: evidence },
        dash: [8, 7],
      });
      box(SBox.left, SBox.top, SBox.w, SBox.h, {
        stroke: P.line,
        width: WEIGHT,
        alpha: g * alpha(t, scope),
        radius: 10,
      });
      nameText(word("scenes.f11.first.13"), SBox.left + SBox.w - 24, SBox.top - 28, {
        align: "right",
        alpha: g * alpha(t, scope),
      });
      tile(word("scenes.f11.first.14"), mx, my, 240, g * alpha(t, explore), { edge: P.ink });
    }
  }

  // S3 — before relying on a result, its key findings, reproducibility and permission for the intended use are
  // rechecked; when meaning or quality is unverified, or permission insufficient, the controlled use stops and is
  // escalated. Each item and each failure is shown in a window of three as the edition names it.
  {
    const RECHECK_Y = [330, 374, 418],
      RESULT = L({ x: 720, y: 384, w: 260 }, { x: 670, y: 392, w: 240 }),
      RECHECK_X = L(1020, 970),
      STOP_Y = 712,
      [result, recheck, unverified, insufficient, stop, controlled, escalate] = ats(s, [
        "result",
        "recheck",
        "unverified",
        "insufficient",
        "stop",
        "controlled",
        "escalate",
      ]),
      items = ats(s, ["findings", "reproducible", "use-permission"]),
      itemNames = [
        word("scenes.f11.first.15"),
        word("scenes.f11.first.11"),
        word("scenes.f11.first.16"),
      ],
      fails = [
        [unverified, word("scenes.f11.first.17")],
        [insufficient, word("scenes.f11.first.18")],
      ],
      reName = word("scenes.f11.first.19");
    const phase1 = (g, vis, floor = 0) => {
      const has = (k) => vis.includes(k);
      if (has("result"))
        tile(word("scenes.f11.first.20"), RESULT.x, RESULT.y, RESULT.w, g * Math.max(alpha(t, result), floor), {
          edge: P.ink,
        });
      if (has("recheck")) {
        const a = g * alpha(t, recheck);
        force("must", RECHECK_X - 30, RECHECK_Y[0] - 40, 28, a);
        nameText(reName, RECHECK_X - 6, RECHECK_Y[0] - 40, { align: "left", alpha: a, size: NOTE });
      }
      items.forEach((when, i) => {
        if (!has("i" + i)) return;
        const tick = Math.max(when, recheck + 0.12 * i);
        check(RECHECK_X, RECHECK_Y[i], 26, {
          color: P.ink,
          alpha: g * alpha(t, tick),
          draw: { t, at: tick },
          width: WEIGHT,
        });
        nameText(itemNames[i], RECHECK_X + 38, RECHECK_Y[i], {
          align: "left",
          alpha: g * alpha(t, when),
        });
      });
    };
    const phase2 = (g, vis) => {
      const has = (k) => vis.includes(k);
      fails.forEach(([when, name], i) => {
        if (!has("f" + i)) return;
        nameText(name, L(560, 500), STOP_Y - 21 + i * 42, {
          align: "left",
          alpha: g * alpha(t, when),
          color: P.unknown,
          size: NOTE,
        });
      });
      if (has("stop")) stopMark(980, STOP_Y, 24, { alpha: g * alpha(t, stop) });
      if (has("controlled"))
        nameText(word("scenes.f11.first.21"), 1020, STOP_Y, {
          align: "left",
          alpha: g * alpha(t, controlled),
        });
      if (has("escalated")) {
        const a = g * alpha(t, escalate);
        link(L(1160, 1262), STOP_Y, 1350, STOP_Y, {
          color: P.authority,
          width: WEIGHT,
          alpha: a,
          draw: { t, at: escalate },
        });
        personMark(1390, STOP_Y + 4, { color: P.authority, alpha: a });
        nameText(word("scenes.f11.first.22"), 1390, STOP_Y + 54, { alpha: a });
      }
    };
    const run1 = [
      [result, "result"],
      [recheck, "recheck"],
      [items[0], "i0"],
      [items[1], "i1"],
      [items[2], "i2"],
    ].sort((a, b) => a[0] - b[0]);
    run1.forEach(([when], i) => {
      const g = shot(t, i === 0 ? edge(3) : when, i < 4 ? run1[i + 1][0] : unverified);
      if (g > 0) phase1(g, run1.slice(Math.max(0, i - 2), i + 1).map((v) => v[1]), i === 0 ? 1 : 0);
    });
    const mid = Math.min(stop, controlled);
    let g = shot(t, unverified, insufficient);
    if (g > 0) phase2(g, ["f0"]);
    g = shot(t, insufficient, mid);
    if (g > 0) phase2(g, ["f0", "f1"]);
    g = shot(t, mid, escalate);
    if (g > 0) phase2(g, ["f0", "f1", "stop", "controlled"]);
    g = shot(t, escalate, edge(4));
    if (g > 0) phase2(g, ["controlled", "escalated"]);
  }
}
