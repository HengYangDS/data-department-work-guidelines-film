/* Scene 11, sentences 5 to 7: data of unknown meaning, quality or historical availability may be explored within an
 * authorized scope, and exploration needs permission for acquisition, processing and the intended use, but it is not a
 * durable trusted asset; exploratory code and temporary data move quickly inside that scope, but neither enters a
 * shared, production or decision path until shown fit; reports, catalogs, caches and Agent summaries are projections
 * that become the source of truth only by an explicit, authorized designation, and the history of revisions, backfills
 * and derivations is preserved. Each sentence is one shot; sub-shots cut on a word of the sentence, and Chinese names
 * are shown in a moving window of three while English keeps a spoken list's names to its cut. */

import {
  WEIGHT,
  agentMark,
  arriveAt,
  documentMark,
  force,
  gearMark,
  later,
  neededRing,
  sealMark,
  tableMark,
  tile,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { box, line, measure } from "filmkit/drawing/strokes.js";
import { cross } from "../../drawing/symbols.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { at } from "../../timing/anchors.js";
import { cue } from "../../timing/cues.js";
import { saidAt } from "../../case/objects.js";
import { clamp } from "filmkit/timing/easing.js";
import { voiceTime } from "filmkit/timing/pauses.js";
import { shot } from "../../timing/shots.js";
import { alpha, ats, widest } from "./parts.js";

export function secondShots(s, t, edge) {
  // S4 — data of unknown meaning, quality or historical availability, explored within an authorized scope, with
  // permission for acquisition, processing and the intended use; never a durable trusted asset.
  {
    const DX = L(24, 0),
      TABLE = { left: 666 + DX, top: 365, w: 96, h: 210 },
      ROW_Y = 365 + 210 / 6,
      UNKNOWN_X = L([930, 1120, 1310], [880, 1060, 1300]),
      ROW_END = L(1390, 1360),
      FENCE = { left: 574 + DX, right: 979 + DX, top: 590, bottom: 666 },
      GEAR_X = TABLE.left + TABLE.w / 2,
      SEAL = { x: 806 + DX, r: 30 },
      ASSET_W = L(240, 352),
      unknownAt = ats(s, ["meaning-2", "quality-2", "availability"]),
      dataAt = at(s, "unknown-data"),
      scopeAt = at(s, "scope-2"),
      exploreAt = at(s, "explore-2"),
      needsAt = at(s, "needs"),
      permAt = saidAt(s, "needs", L("权限", "Permission")),
      refuseAt = cue(s, "但不能", "but it must"),
      assetAt = at(s, "asset"),
      names = [L("含义", "Meaning"), L("质量", "Quality"), L("历史可得性", "Historical availability")],
      midY = (FENCE.top + FENCE.bottom) / 2,
      sealY = FENCE.bottom + 22 + SEAL.r + 6,
      events = [...unknownAt, dataAt, scopeAt, exploreAt, needsAt, permAt, refuseAt, assetAt],
      cuts = [...new Set(events.filter((v) => v > edge(4) + 0.05 && v < edge(5) - 0.05))].sort(),
      starts = [edge(4), ...cuts],
      visible = (b) => {
        const at1 = (v) => v <= b + 0.02;
        if (b < Math.min(scopeAt, exploreAt))
          return {
            data: true,
            unknown: en
              ? [0, 1, 2].filter((k) => at1(unknownAt[k]))
              : [0, 1, 2].filter((k) => at1(unknownAt[k])).slice(-2),
          };
        if (b < needsAt) return { data: true, scope: at1(scopeAt), explore: at1(exploreAt) };
        if (b < permAt) return { scope: true, explore: true, delegated: true };
        if (b < refuseAt) return { permission: true };
        if (b < assetAt) return { refuse: true, asset: true };
        return { refuse: true, asset: true };
      },
      draw = (g, v) => {
        if (v.data) {
          const a = g * alpha(t, dataAt);
          tableMark(TABLE.left, TABLE.top, TABLE.w, TABLE.h, { alpha: a });
          nameText(L("数据", "Data"), TABLE.left - 20, ROW_Y, { align: "right", alpha: a });
          line(TABLE.left + TABLE.w + 8, ROW_Y, ROW_END, ROW_Y, {
            color: P.line,
            width: WEIGHT,
            alpha: a,
          });
        }
        if (v.unknown)
          for (const k of v.unknown) {
            const a = g * alpha(t, unknownAt[k]),
              cur = t >= unknownAt[k] && (k < 2 ? t < unknownAt[k + 1] : true);
            neededRing(UNKNOWN_X[k], ROW_Y, { alpha: a, r: 30 });
            nameText(names[k], UNKNOWN_X[k], ROW_Y + 46, {
              alpha: a,
              valign: "top",
              ...(en && { color: cur ? P.ink : P.muted, set: "unknowns" }),
            });
          }
        box(FENCE.left, FENCE.top, FENCE.right - FENCE.left, FENCE.bottom - FENCE.top, {
          stroke: P.line,
          width: WEIGHT,
          alpha: g * alpha(t, Math.min(scopeAt, exploreAt)),
          radius: 10,
        });
        if (v.scope)
          nameText(L("授权范围", "An authorized scope"), TABLE.left + TABLE.w + 30, FENCE.top - 28, {
            align: "left",
            alpha: g * alpha(t, scopeAt),
          });
        if (v.explore) {
          const a = g * alpha(t, exploreAt);
          link(GEAR_X, TABLE.top + TABLE.h + 4, GEAR_X, FENCE.top + 6, {
            width: WEIGHT,
            alpha: a,
            draw: { t, at: exploreAt },
          });
          gearMark(GEAR_X, midY + 4, 22, {
            alpha: a,
            turn: clamp((voiceTime(t) - voiceTime(arriveAt(exploreAt))) / 3) * (Math.PI / 4),
          });
          nameText(L("探索", "May be explored"), GEAR_X + 46, midY + 4, {
            align: "left",
            alpha: a,
            size: NOTE,
          });
        }
        if (v.delegated) {
          const a = g * later(t, needsAt, 0.7);
          box(FENCE.left + 10, FENCE.top + 8, 84, FENCE.bottom - FENCE.top - 16, {
            stroke: P.line,
            width: WEIGHT,
            alpha: a,
            radius: 8,
          });
          agentMark(FENCE.left + 52, midY, { alpha: a });
          nameText(L("委托范围", "Delegated scope"), FENCE.left + 52, FENCE.bottom + 30, {
            alpha: a,
            size: NOTE,
          });
        }
        if (v.permission) {
          const a = g * alpha(t, permAt);
          link(SEAL.x, FENCE.bottom, SEAL.x, sealY - SEAL.r - 4, {
            color: P.authority,
            width: WEIGHT,
            alpha: a,
            draw: { t, at: permAt },
            end: false,
          });
          sealMark(SEAL.x, sealY, SEAL.r, { alpha: a });
          nameText(L("权限", "Permission"), SEAL.x + 46, sealY - 16, { align: "left", alpha: a });
          nameText(
            L("采集、处理和这项用途", "Acquisition, processing and the intended use"),
            SEAL.x + 46,
            sealY + 20,
            { align: "left", alpha: g * later(t, needsAt, 0.35), size: NOTE },
          );
        }
        if (v.refuse) {
          const a = g * alpha(t, refuseAt);
          link(FENCE.right + 4, midY, FENCE.right + 64, midY, {
            width: WEIGHT,
            alpha: a,
            draw: { t, at: refuseAt },
          });
          cross(FENCE.right + 34, midY, 26, {
            alpha: g * later(t, refuseAt, 0.4),
            width: WEIGHT,
          });
        }
        if (v.asset)
          tile(
            L("长期可信的资产", "A durable trusted asset"),
            FENCE.right + 72 + ASSET_W / 2,
            midY,
            ASSET_W,
            g * alpha(t, Math.min(refuseAt, assetAt)),
            { edge: P.line },
          );
      };
    starts.forEach((b, i) => {
      const g = shot(t, b, i < starts.length - 1 ? starts[i + 1] : edge(5));
      if (g > 0) draw(g, visible(b));
    });
  }

  // S5 — exploratory code and temporary data move quickly inside that scope, but neither enters a shared, production or
  // decision path until shown fit for that use.
  {
    const INPUT_Y = 410,
      INPUT_GAP = 94,
      GATHER_Y = 496,
      GEAR_Y = 552,
      GEAR_R = 26,
      GATE_Y = 626,
      PATH_X = [620, 960, 1300],
      PATH_Y = 730,
      codeAt = at(s, "code"),
      tempAt = at(s, "temporary"),
      quickAt = at(s, "quickly"),
      fitAt = at(s, "fit-2"),
      pathAt = ats(s, ["shared", "production", "decision-path"]),
      codeName = L("探索性的代码", "Exploratory code"),
      tempName = L("临时数据", "Temporary data"),
      codeW = 116 + measure(codeName, LABEL),
      pairW = codeW + INPUT_GAP + 100 + measure(tempName, LABEL),
      codeX = 960 - pairW / 2,
      tempX = codeX + codeW + INPUT_GAP,
      reach = GEAR_R * 1.32 + 4,
      pathNames = [L("共享", "Shared"), L("生产", "Production"), L("决策的链路", "Decision path")],
      gateName = L("证明适合", "Shown fit for that use"),
      run = [
        [codeAt, "code"],
        [tempAt, "temp"],
        [quickAt, "quickly"],
        [fitAt, "fit"],
        [pathAt[0], "p0"],
        [pathAt[1], "p1"],
        [pathAt[2], "p2"],
      ].sort((a, b) => a[0] - b[0]),
      draw = (g, vis) => {
        const has = (k) => vis.includes(k),
          lead = g * alpha(t, codeAt);
        line(codeX, GATHER_Y, codeX + pairW, GATHER_Y, { color: P.line, width: WEIGHT, alpha: lead });
        link(960, GATHER_Y, 960, GEAR_Y - reach, {
          width: WEIGHT,
          alpha: lead,
          draw: { t, at: codeAt },
          end: false,
        });
        link(960, GEAR_Y + reach, 960, GATE_Y - 10, {
          width: WEIGHT,
          alpha: lead,
          draw: { t, at: codeAt },
          end: false,
        });
        if (has("code")) {
          const a = g * alpha(t, codeAt);
          documentMark(codeX, INPUT_Y - 76, 96, 152, { alpha: a });
          nameText(codeName, codeX + 116, INPUT_Y, { align: "left", alpha: a });
        }
        if (has("temp")) {
          const a = g * alpha(t, tempAt);
          tableMark(tempX, INPUT_Y - 40, 80, 80, { alpha: a });
          nameText(tempName, tempX + 100, INPUT_Y, { align: "left", alpha: a });
        }
        if (has("quickly")) {
          const a = g * alpha(t, quickAt);
          gearMark(960, GEAR_Y, GEAR_R, {
            alpha: a,
            turn: clamp((voiceTime(t) - voiceTime(arriveAt(quickAt))) / 2) * Math.PI,
          });
          nameText(L("快速推进", "Move quickly"), 960 - GEAR_R * 1.32 - 16, GEAR_Y, {
            align: "right",
            alpha: a,
          });
        }
        const gateIn = g * alpha(t, fitAt);
        if (has("fit")) {
          box(886, GATE_Y - 6, 148, 12, { fill: P.ink, alpha: gateIn, radius: 3 });
          force("must", 1066, GATE_Y, L(32, 60), gateIn);
          nameText(gateName, 1090, GATE_Y, { align: "left", alpha: gateIn, size: NOTE });
        }
        pathAt.forEach((when, i) => {
          if (!has("p" + i)) return;
          const a = g * alpha(t, when);
          link(960, GATE_Y + 10, PATH_X[i], PATH_Y - 36, {
            route: "vhv",
            mid: GATE_Y + 48,
            width: WEIGHT,
            alpha: a,
            draw: { t, at: when },
            end: false,
          });
          tile(pathNames[i], PATH_X[i], PATH_Y, 260, a, { });
        });
      };
    run.forEach(([when], i) => {
      const g = shot(t, when, i < run.length - 1 ? run[i + 1][0] : edge(6));
      if (g <= 0) return;
      const keys = run.slice(Math.max(0, i - 2), i + 1).map((v) => v[1]);
      // The gate keeps its name in the window to the end; the oldest path tile gives way to it.
      if (i === run.length - 1 && !keys.includes("fit")) keys.splice(0, 1, "fit");
      draw(g, keys);
    });
  }

  // S6 — reports, catalogs, caches and Agent summaries are projections; none becomes the source of truth without an
  // explicit, authorized designation; the history of revisions, backfills and derivations is preserved.
  {
    const GRID_X = [800, 1120],
      GRID_Y = [512, 608],
      GRID_GATHER_Y = 460,
      GRID_TILE = { w: 300, h: 80 },
      GRID_LEFT = 560,
      GRID_RIGHT = 1360,
      GRID_SEAL_Y = 372,
      dx = L(0, -40),
      mid = (GRID_X[0] + GRID_X[1]) / 2 + dx,
      sx = mid - 120,
      kinds = ats(s, ["reports", "catalogs", "caches", "summaries"]),
      projAt = at(s, "projections"),
      [designAt, truthAt, histAt, keepAt] = ats(s, [
        "designation",
        "source-of-truth",
        "history",
        "preserved",
      ]),
      kindNames = [
        L("报告", "Reports"),
        L("目录", "Catalogs"),
        L("缓存", "Caches"),
        L("智能体的摘要", "Agent summaries"),
      ],
      note = L("修订、回填和派生的历史", "The history of revisions, backfills and derivations"),
      kindWords = L(["修订", "回填", "派生"], ["revisions", "backfills", "derivations"]),
      keepName = L("应当保留", "Should be preserved"),
      tickAt = kindWords.map((w) => saidAt(s, "history", w)),
      noteL = mid - measure(note, LABEL) / 2,
      run = [
        [kinds[0], "p0"],
        [kinds[1], "p1"],
        [kinds[2], "p2"],
        [kinds[3], "p3"],
        [projAt, "projections"],
        [designAt, "designation"],
        [truthAt, "truth"],
        [histAt, "history"],
        [keepAt, "preserved"],
      ].sort((a, b) => a[0] - b[0]),
      draw = (g, vis) => {
        const has = (k) => vis.includes(k);
        kinds.forEach((when, i) => {
          if (!has("p" + i)) return;
          const cur = t >= when && (i < 3 ? t < kinds[i + 1] : true);
          tile(kindNames[i], GRID_X[i % 2] + dx, GRID_Y[Math.floor(i / 2)], GRID_TILE.w, g * alpha(t, when), {
            h: GRID_TILE.h,
            ...(en && { color: cur ? P.ink : P.muted, set: "kinds" }),
          });
        });
        const struct = vis.some((k) =>
          ["p0", "p1", "p2", "p3", "projections", "designation", "truth"].includes(k),
        );
        if (struct)
          line(GRID_LEFT + dx, GRID_GATHER_Y, GRID_RIGHT + dx, GRID_GATHER_Y, {
            color: P.line,
            width: WEIGHT,
            alpha: g,
          });
        if (has("projections"))
          nameText(L("投影", "Projections"), GRID_RIGHT + 24 + dx, GRID_GATHER_Y, {
            align: "left",
            alpha: g * alpha(t, projAt),
          });
        if (has("designation")) {
          const a = g * alpha(t, designAt);
          link(sx, GRID_GATHER_Y, sx, GRID_SEAL_Y + 44, {
            width: WEIGHT,
            alpha: a,
            draw: { t, at: designAt },
          });
          sealMark(sx, GRID_SEAL_Y, 36, { alpha: a });
          nameText(
            L("经过授权的明确指定", "An explicit, authorized designation"),
            sx - 48,
            GRID_SEAL_Y,
            { align: "right", alpha: a, size: NOTE },
          );
        }
        if (has("truth")) {
          const a = g * alpha(t, truthAt),
            rx = sx + 182,
            ry = GRID_SEAL_Y - 60;
          if (has("designation"))
            link(sx + 44, GRID_SEAL_Y, sx + 176, GRID_SEAL_Y, {
              width: WEIGHT,
              alpha: a,
              draw: { t, at: truthAt },
            });
          // The record in ink, so the seal's gold stays the frame's one role colour.
          box(rx, ry, 96, 120, { fill: P.row, stroke: P.ink, width: WEIGHT, alpha: a, radius: 6 });
          for (let i = 0; i < 3; i++) {
            const y = ry + 120 * (0.3 + (i * 0.5) / 3);
            line(rx + 96 * 0.18, y, rx + 96 * (i % 2 ? 0.6 : 0.82), y, {
              color: P.ink,
              width: WEIGHT,
              alpha: a,
            });
          }
          nameText(L("权威来源", "The source of truth"), sx + 298, GRID_SEAL_Y, {
            align: "left",
            alpha: a,
          });
        }
        if (has("history")) {
          const a = g * alpha(t, histAt);
          line(GRID_X[0] - 130 + dx, 680, GRID_X[1] + 130 + dx, 680, {
            color: P.line,
            width: WEIGHT,
            alpha: a,
          });
          kindWords.forEach((w, i) => {
            const k = note.indexOf(w),
              tx = noteL + measure(note.slice(0, k + w.length), LABEL) - measure(w, LABEL) / 2;
            line(tx, 672, tx, 686, { color: P.ink, width: WEIGHT, alpha: g * alpha(t, tickAt[i]) });
          });
          nameText(note, mid, 724, { align: "center", alpha: a, color: P.muted });
        }
        if (has("preserved")) {
          const a = g * alpha(t, keepAt);
          force("should", mid - widest(keepName, NOTE) / 2 - 24, 786, 32, a);
          nameText(keepName, mid, 786, { alpha: a, size: NOTE, color: P.muted });
        }
      };
    run.forEach(([when], i) => {
      const g = shot(t, when, i < run.length - 1 ? run[i + 1][0] : null);
      if (g <= 0) return;
      const vis = run.slice(Math.max(0, i - 2), i + 1).map((v) => v[1]);
      // English: the four kinds stand from their words to the cut at the designation, each in ink while spoken.
      if (en && when < designAt)
        for (const k of ["p0", "p1", "p2", "p3"]) if (!vis.includes(k)) vis.push(k);
      draw(g, vis);
    });
  }
}
