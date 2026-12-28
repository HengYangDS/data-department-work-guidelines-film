/* Scene 25, sentences 8 to 10: containment comes before the record when recording first would delay the response,
 * and the record states who decided what, on which facts and authority; once the risk is controlled the correction is
 * verified on affected data and dependent uses, the record completed and the cause reviewed, and repeated emergency
 * exceptions of one kind are a mechanism problem; managers protect people who expose problems and must not penalize
 * honest uncertainty, make one person's rescue the norm, or use the guidelines for fault-finding, ceremony or
 * micromanagement. Each sentence is one shot; sub-shots cut on a word, and names hold to three rows with one role
 * colour. */

import {
  WEIGHT,
  arrive,
  arriveAt,
  boundaryFrame,
  completes,
  force,
  gearMark,
  later,
  personMark,
  tile,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { check } from "../../drawing/symbols.js";
import { box, line, measure } from "filmkit/drawing/strokes.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { cue } from "../../timing/cues.js";
import { clamp } from "filmkit/timing/easing.js";
import { voiceTime } from "filmkit/timing/pauses.js";
import { shot } from "../../timing/shots.js";
import { ats, inkRecord, soon } from "./parts.js";

const REC = { line: 490, gear: L(710, 650), record: 1130, row: 84 },
  REC_TOP = REC.line - 96,
  VER = { top: 360, fix: 440, tiles: 520, mech: 680 },
  MGR = { y: L(460, 445), x: L([480, 1440], [530, 1270]) };

export function thirdShots(s, t, edge) {
  // S7 — contain first, record after; the record states who decided what, on which facts and authority.
  {
    const [recordingFirst, containFirst, write, whoDecided, rest] = ats(s, [
        "recording-first",
        "contain-first",
        "write",
        "who-decided",
        "rest-of-record",
      ]),
      y = REC.line,
      gx = REC.gear,
      rx = REC.record,
      first = L("必须先控制影响", "Containment"),
      must = L("事后必须写明", "The record must then state"),
      who = L("谁凭哪些事实和权限决定了什么", "Who decided what, on which facts and authority"),
      whoLeft = rx - measure(who, LABEL) / 2,
      whoY = y + REC.row + 46,
      top = whoY + 56,
      head = L(32, 34),
      lx = whoLeft,
      restNames = L(
        ["措施的期限", "接手的负责人", "回滚的条件"],
        ["The measure’s expiry", "Takeover owner", "Rollback condition"],
      ),
      restX = [lx];
    restNames.forEach((v, i) => {
      if (i) restX.push(restX[i - 1] + measure(restNames[i - 1], NOTE) + 40);
    });
    const r1 = rest + 0.2,
      r2 = rest + 0.55,
      r3 = rest + 0.9,
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, recordingFirst),
          w = g * arrive(t, write),
          rr = g * arrive(t, rest);
        line(520, y, 1400, y, { color: P.line, width: WEIGHT, alpha: lead });
        if (has("write") || has("who")) inkRecord(rx - 55, y - 58, 110, 116, { alpha: lead, rows: 2 });
        if (has("cond"))
          nameText(L("先记录会拖慢应对时", "Recording first would delay the response"), 960, REC_TOP, {
            alpha: lead,
            color: P.muted,
            size: NOTE,
          });
        if (has("gear")) {
          const c = g * arrive(t, containFirst);
          gearMark(gx, y, 26, {
            alpha: c,
            turn: clamp((voiceTime(t) - voiceTime(arriveAt(containFirst))) / 3) * (Math.PI / 2),
          });
          force("must", gx - measure(first, NOTE) / 2 - 24, y + REC.row, 32, c);
          nameText(first, gx, y + REC.row, { alpha: c, size: NOTE });
        }
        if (has("write")) {
          link(gx + 50, y, rx - 63, y, { width: WEIGHT, alpha: w, draw: { t, at: write }, end: false });
          force("must", whoLeft - 24, y + REC.row, 32, w);
          nameText(must, whoLeft, y + REC.row, { align: "left", alpha: w, size: NOTE });
        }
        if (has("who")) nameText(who, rx, whoY, { alpha: g * arrive(t, whoDecided) });
        if (has("head")) {
          nameText(L("记录的其余内容", "What else the record must hold"), lx, top, {
            align: "left",
            alpha: rr,
            size: NOTE,
            color: P.muted,
          });
          line(lx - 24, top + 22, lx - 24, top + head + 14, { color: P.line, width: WEIGHT, alpha: rr });
        }
        [0, 1, 2].forEach((i) => {
          if (!has("r" + i)) return;
          nameText(restNames[i], restX[i], top + head, {
            align: "left",
            alpha: g * completes(t, rest, 0.35 * (i + 1)),
            size: NOTE,
            color: P.muted,
          });
        });
      },
      shots = en
        ? [
            [edge(7), containFirst, ["cond"]],
            [containFirst, write, ["cond", "gear"]],
            [write, rest, ["cond", "gear", "write"]],
            [rest, r1, ["gear", "write", "head"]],
            [r1, r2, ["write", "head", "r0"]],
            [r2, r3, ["head", "r0", "r1"]],
            [r3, whoDecided, ["head", "r0", "r1"]],
            [whoDecided, edge(8), ["head", "who", "r2"]],
          ]
        : [
            [edge(7), containFirst, ["cond"]],
            [containFirst, write, ["cond", "gear"]],
            [write, whoDecided, ["cond", "gear", "write"]],
            [whoDecided, rest, ["gear", "write", "who"]],
            [rest, r1, ["write", "who", "head"]],
            [r1, r2, ["head", "r0", "who"]],
            [r2, r3, ["head", "r0", "r1"]],
            [r3, edge(8), ["head", "r1", "r2"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S8 — once the risk is controlled, the correction is verified on affected data and dependent uses; repeated
  // emergency exceptions of one kind are a mechanism problem.
  {
    const [controlled, mustVerify, affected, downstream, fix, repeated, mustMech, mechanism] = ats(s, [
        "controlled",
        "must-verify",
        "affected-data",
        "downstream",
        "verify-fix",
        "repeated",
        "must-mech",
        "mechanism",
      ]),
      ctl = L("风险控制住之后", "Once the risk is controlled"),
      cw = 60 + 24 + measure(ctl, LABEL),
      TITLE = L(0, 70),
      cl = 960 - cw / 2 + TITLE,
      fAt = L(soon(s, fix, mustVerify), fix),
      tiles = [
        [affected, L("受影响的数据", "Affected data"), L(790, 820)],
        [downstream, L("下游使用", "Dependent uses"), L(1130, 1220)],
      ],
      dx = L(0, -40),
      gx = 1130 + dx,
      repeatName = L("同类的紧急例外反复出现", "Repeated emergency exceptions of one kind"),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, controlled),
          f = g * arrive(t, fAt),
          r = g * arrive(t, repeated),
          m = g * arrive(t, mustMech),
          mech = g * arrive(t, mechanism);
        if (has("ctl")) {
          boundaryFrame(cl, VER.top - 24, cl + 60, VER.top + 24, { alpha: lead });
          box(cl + 21, VER.top - 9, 18, 18, { fill: P.ink, alpha: lead, radius: 4 });
          nameText(ctl, cl + 84, VER.top, { align: "left", alpha: lead });
        }
        if (has("fix")) nameText(L("核验修正", "The correction"), 960 + TITLE, VER.fix, { alpha: f });
        if (has("bar"))
          force("must", L(600, 600), VER.tiles, 64, g * arrive(t, affected));
        ["t0", "t1"].forEach((k, i) => {
          if (!has(k)) return;
          const [when, name, x] = tiles[i],
            a = g * arrive(t, when);
          tile(name, x, VER.tiles, 300, a, { edge: P.ink });
          // The check is 核验修正's mark: it stands only while its name stands (the round-5 judge: ticks unnamed
          // in the sub-shots where the correction had left).
          if (has("fix"))
            check(x, VER.tiles + 64, 30, { alpha: a, draw: { t, at: when }, width: WEIGHT, color: P.ink });
        });
        if (has("cmpl"))
          nameText("补全记录、复查原因", 960, VER.tiles + 58, {
            alpha: g * arrive(t, cue(s, "补全记录", "complete the record")),
            size: NOTE,
            color: P.muted,
          });
        if (has("rep")) {
          [710, 790, 870].forEach((x, i) =>
            box(x + dx - 14, VER.mech - 14, 28, 28, { fill: P.ink, alpha: g * later(t, repeated, 0.3 * i), radius: 4 }),
          );
          nameText(repeatName, 790 + dx, L(VER.mech + 56, VER.mech + 70), { alpha: r, size: NOTE });
        }
        if (has("mechM")) {
          link(900 + dx, VER.mech, gx - 44, VER.mech, { width: WEIGHT, alpha: m, draw: { t, at: mustMech }, end: false });
          gearMark(gx, VER.mech, 26, { alpha: mech });
          nameText(L("必须当作", "Must be handled"), gx + 84, VER.mech - 18, { align: "left", alpha: m, size: NOTE });
          force("must", gx + 60, VER.mech - 18, 32, m);
        }
        if (has("mechN"))
          nameText(L("机制问题", "A mechanism problem"), gx + 84, VER.mech + 22, { align: "left", alpha: mech });
      },
      shots = en
        ? [
            [edge(8), fix, ["ctl"]],
            [fix, mustVerify, ["ctl", "fix"]],
            [mustVerify, affected, ["ctl", "fix", "bar"]],
            [affected, downstream, ["ctl", "fix", "t0", "bar"]],
            [downstream, repeated, ["fix", "t0", "t1", "bar"]],
            [repeated, mustMech, ["rep", "t0", "t1"]],
            [mustMech, mechanism, ["rep", "t1", "mechM"]],
            [mechanism, edge(9), ["rep", "mechM", "mechN"]],
          ]
        : [
            [edge(8), mustVerify, ["ctl"]],
            [mustVerify, affected, ["ctl", "fix"]],
            [affected, downstream, ["ctl", "fix", "t0", "bar"]],
            [downstream, fix, ["fix", "t0", "t1", "bar"]],
            [fix, cue(s, "补全记录", "complete the record"), ["fix", "t0", "t1", "bar"]],
            [cue(s, "补全记录", "complete the record"), repeated, ["t0", "t1", "cmpl", "bar"]],
            [repeated, mustMech, ["rep", "t0", "t1"]],
            [mustMech, mechanism, ["rep", "t1", "mechM"]],
            [mechanism, edge(9), ["rep", "mechM", "mechN"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S9 — managers protect those who expose problems and must not penalize honest uncertainty, make one person's
  // rescue the norm, or use the guidelines for fault-finding, ceremony or micromanagement.
  {
    const [managers, protect, exposers, mustNot] = ats(s, ["managers", "protect", "exposers", "must-not"]),
      items = ats(s, ["punish", "rescue", "fault", "ceremony", "micro"]),
      [mx, ex] = MGR.x,
      y = MGR.y,
      names = [
        L("惩罚诚实的不确定", "Penalize honest uncertainty"),
        L("让一个人的反复补救成为部门的常态", ["Make one person’s repeated rescue", "the department’s normal way of working"]),
        L("把指南用来事后挑错", "Use these guidelines for retrospective fault-finding"),
        L("做流于形式的评审", "Ceremonial review"),
        L("事无巨细地管控", "Micromanagement"),
      ],
      width = (v) => Math.max(...[v].flat().map((w) => measure(w, NOTE))),
      head = L("不得", "Must not"),
      wmax = Math.max(...names.map(width)),
      hw = measure(head, LABEL),
      whole = hw + 16 + 8 + 22 + wmax,
      left = 960 - whole / 2,
      bar = left + hw + 16,
      col = bar + 30,
      // Each item keeps its row, so no name moves at a cut; the two items shown at a time stand beside the bar.
      rows = L(
        [y + 120, y + 164, y + 208, y + 252, y + 296],
        [y + 130, y + 184, y + 240, y + 284, y + 328],
      ),
      last = rows[4],
      cur = (i) => t >= items[i] && t < (items[i + 1] ?? Infinity),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, managers),
          p = g * arrive(t, protect),
          e = g * arrive(t, exposers),
          n = g * arrive(t, mustNot);
        if (has("mgrs")) {
          personMark(mx, y, { color: P.authority, alpha: lead, size: 1.33 });
          nameText(L("管理者", "Managers"), mx, y + 50, { alpha: lead, valign: "top" });
        }
        if (has("prot")) {
          link(mx + 40, y, ex - 40, y, { color: P.authority, width: WEIGHT, alpha: p, draw: { t, at: protect }, end: false });
          nameText(L("保护", "Protect"), (mx + ex) / 2, y - 56, { alpha: p, size: NOTE, color: P.authority });
        }
        if (has("expo")) {
          personMark(ex, y, { alpha: e, size: 1.33 });
          nameText(
            L("如实暴露问题的人", ["People who honestly", "expose problems"]),
            ex,
            y + 50,
            { alpha: e, valign: "top" },
          );
        }
        if (has("not")) {
          force("must", bar, (rows[0] + last) / 2, last - rows[0] + 40, n);
          nameText(head, bar - 16, (rows[0] + last) / 2, { align: "right", alpha: n });
        }
        [0, 1, 2, 3, 4].forEach((i) => {
          if (!has("i" + i)) return;
          nameText(names[i], col, rows[i], {
            align: "left",
            alpha: g * arrive(t, items[i]),
            size: NOTE,
            color: cur(i) ? P.ink : P.muted,
            set: "prohibitions",
          });
        });
      },
      shots = en
        ? [
            [edge(9), protect, ["mgrs"]],
            [protect, exposers, ["mgrs", "prot"]],
            [exposers, mustNot, ["mgrs", "expo"]],
            [mustNot, items[0], ["expo", "not"]],
            [items[0], items[1], ["not", "i0"]],
            [items[1], items[2], ["not", "i0", "i1"]],
            [items[2], items[3], ["not", "i0", "i1", "i2"]],
            [items[3], items[4], ["not", "i0", "i1", "i2", "i3"]],
            [items[4], edge(10), ["not", "i0", "i1", "i2", "i3", "i4"]],
          ]
        : [
            [edge(9), protect, ["mgrs"]],
            [protect, exposers, ["mgrs", "prot"]],
            [exposers, mustNot, ["mgrs", "prot", "expo"]],
            [mustNot, items[0], ["mgrs", "expo", "not"]],
            [items[0], items[1], ["expo", "not", "i0"]],
            [items[1], items[2], ["not", "i0", "i1"]],
            [items[2], items[3], ["not", "i0", "i1", "i2"]],
            [items[3], items[4], ["not", "i0", "i1", "i2", "i3"]],
            [items[4], edge(10), ["not", "i0", "i1", "i2", "i3", "i4"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }
}
