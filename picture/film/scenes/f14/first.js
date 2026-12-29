/* Scene 14, sentences 1 to 3: before the comparison starts, the time line and the things that come first; before
 * acting, the commitment, owner and completion condition made visible, the form that may shrink with risk, and the chain
 * of trust that skips no link; before a change, the six things checked and a blocker on the critical path said aloud.
 * Each sentence is one shot; sub-shots cut on a word of the sentence, and names stay in a window of three with one role
 * colour. */

import {
  WEIGHT,
  chainMark,
  documentMark,
  force,
  gearMark,
  later,
  opens,
  tile,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { box, line, measure } from "filmkit/drawing/strokes.js";
import { check, cross } from "../../drawing/symbols.js";
import { illustrative } from "../../framing/chapters.js";
import { beats } from "../../naming/lists.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { LABEL, P } from "../../palette.js";
import { en, L, word, wordLines } from "../../wording.js";
import { shot } from "../../timing/shots.js";
import { alpha, ats, widest } from "./parts.js";

export function firstShots(s, t, edge) {
  // S0 and S1 — the comparison's start and what comes before it; the commitment, owner and completion condition made
  // visible, the form that may shrink with risk, and the chain of trust with a link-skipping way refused.
  {
    const ITEM_X = L([610, 850, 1090], [640, 880, 1120]),
      TIME_Y = 572,
      START_X = L(1270, 1300),
      TIME_LEFT = L(400, 420),
      TIME_RIGHT = 1500,
      FIRST_LEFT = L(590, 620),
      CHAIN_X = L([1030, 1134, 1238, 1342, 1446, 1550], [1050, 1154, 1258, 1362, 1466, 1570]),
      ITEM_Y = TIME_Y - L(78, 62),
      TILE_H = L(64, 84),
      MUST_Y = TIME_Y - L(142, 136),
      FORM_FOOT = TIME_Y - L(170, 165),
      CHAIN_Y = TIME_Y - L(174, 170),
      [comparison, first] = ats(s, ["comparison", "first"]),
      [visible, commitment, owner, completion, form, shrink, chain, skip] = ats(s, [
        "visible",
        "commitment",
        "owner",
        "completion",
        "form",
        "shrink",
        "chain",
        "skip",
      ]),
      items = [commitment, owner, completion],
      ITEMS = [
        word("scenes.f14.first.01"),
        word("scenes.f14.first.02"),
        en ? wordLines("scenes.f14.first.03") : word("scenes.f14.first.03"),
      ],
      base = (g) => {
        const lead = g * Math.max(opens(t, s), alpha(t, comparison));
        illustrative(lead);
        line(TIME_LEFT, TIME_Y, TIME_RIGHT, TIME_Y, { color: P.line, width: WEIGHT, alpha: lead });
        gearMark(START_X, TIME_Y - 70, 24, { alpha: lead });
        line(START_X, TIME_Y - 16, START_X, TIME_Y + 16, { color: P.ink, width: WEIGHT, alpha: lead });
        line(TIME_LEFT, TIME_Y, START_X - 40, TIME_Y, {
          color: P.ink,
          width: WEIGHT,
          alpha: g * alpha(t, L(() => comparison, () => first)()),
        });
      },
      draw = (g, keys) => {
        const has = (k) => keys.includes(k);
        if (has("start")) {
          nameText(word("scenes.f14.first.04"), START_X, TIME_Y + 46, {
            alpha: g * alpha(t, comparison),
          });
          nameText(
            word("scenes.f14.first.05"),
            (TIME_LEFT + START_X - 40) / 2,
            TIME_Y + 46,
            { alpha: g * alpha(t, first) },
          );
        }
        if (has("V")) {
          const vis = g * alpha(t, visible);
          force("must", FIRST_LEFT + 26, MUST_Y, 32, vis);
          nameText(word("scenes.f14.first.06"), FIRST_LEFT + 50, MUST_Y, {
            align: "left",
            alpha: vis,
          });
        }
        ITEMS.forEach((name, i) => {
          if (!has("C" + i)) return;
          const a = g * alpha(t, items[i]);
          tile(name, ITEM_X[i], ITEM_Y, 220, a, {
            edge: P.ink,
            h: TILE_H,
            size: L(LABEL, NOTE),
            ...(en ? { color: curItem(i) ? P.ink : P.muted, set: "items" } : {}),
          });
        });
        if (has("Fm")) {
          const f = g * alpha(t, form),
            k = 1 - 0.4 * later(t, shrink, 0.15, 0.8),
            w = 80 * k,
            h = 96 * k;
          documentMark(FIRST_LEFT + 60 - w / 2, FORM_FOOT - h, w, h, { alpha: f, rows: 3 });
          nameText(word("scenes.f14.first.07"), FIRST_LEFT + 124, FORM_FOOT - 56, { align: "left", alpha: f });
        }
        if (has("Sh"))
          nameText(
            word("scenes.f14.first.08"),
            FIRST_LEFT + 124,
            FORM_FOOT - 18,
            { align: "left", alpha: g * alpha(t, shrink), size: NOTE, color: P.muted },
          );
        if (has("Ch")) {
          const c = g * alpha(t, chain);
          chainMark(CHAIN_X, CHAIN_Y, 20, { alpha: c });
          nameText(word("scenes.f14.first.09"), CHAIN_X[5] + 20, CHAIN_Y + 44, {
            align: "right",
            alpha: c,
          });
        }
        if (has("Sk")) {
          const sk = g * alpha(t, skip);
          link(CHAIN_X[0], CHAIN_Y - 22, CHAIN_X[2], CHAIN_Y - 22, {
            route: "vhv",
            mid: CHAIN_Y - 48,
            width: WEIGHT,
            alpha: sk,
            draw: { t, at: skip },
            end: false,
          });
          cross(CHAIN_X[1], CHAIN_Y - 48, 26, { alpha: g * alpha(t, skip), width: WEIGHT });
          nameText(word("scenes.f14.first.10"), CHAIN_X[2] + 20, CHAIN_Y - 48, {
            align: "left",
            alpha: sk,
            size: NOTE,
          });
        }
      },
      enter = en ? commitment : visible,
      // The en list's one being spoken is in ink, the ones already named in muted ink.
      curItem = (i) => t >= items[i] && (i < 2 ? t < items[i + 1] : t < visible),
      g0 = shot(t, null, enter);
    if (g0 > 0) {
      base(g0);
      draw(g0, ["start"]);
    }
    const S1 = en
      ? [
          [enter, owner, ["C0"]],
          [owner, completion, ["C0", "C1"]],
          [completion, visible, ["C0", "C1", "C2"]],
          [visible, form, ["C0", "C1", "C2", "V"]],
          [form, shrink, ["V", "Fm"]],
          [shrink, chain, ["V", "Fm", "Sh"]],
          [chain, skip, ["Fm", "Sh", "Ch"]],
          [skip, edge(2), ["Fm", "Ch", "Sk"]],
        ]
      : [
          [enter, commitment, ["V"]],
          [commitment, owner, ["V", "C0"]],
          [owner, completion, ["V", "C0", "C1"]],
          [completion, form, ["C0", "C1", "C2"]],
          [form, shrink, ["C1", "C2", "Fm"]],
          [shrink, chain, ["C2", "Fm", "Sh"]],
          [chain, skip, ["Fm", "Sh", "Ch"]],
          [skip, edge(2), ["Fm", "Ch", "Sk"]],
        ];
    // S1 names none of the comparison's start, so its time line and gear are not drawn: the shot stands on its own
    // tiles, form and chain, and the illustrative tag is framing.
    S1.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g <= 0) return;
      illustrative(g);
      draw(g, keys);
    });
  }

  // S2 — before a change, the six things checked under their heading and must bar, and a blocker on the critical path
  // said aloud. The checks are ink, the blocker rust; the must bar is the frame's role colour elsewhere.
  {
    const CHECK_ROWS = [[0], [1, 2, 3], [4, 5]],
      CHECK_Y = [380, 436, 492],
      CHECK_GAP = 56,
      HEAD_Y = 306,
      PATH = { left: 700, right: 1220, y: 616 },
      BLOCK_X = 1020,
      [change, checked, blocker, exposed] = ats(s, ["change", "checked", "blocker", "exposed"]),
      items = ats(s, ["location", "version", "environment", "state", "concurrent", "recovery"]),
      names = [
        word("scenes.f14.first.11"),
        word("scenes.f14.first.12"),
        word("scenes.f14.first.13"),
        word("scenes.f14.first.14"),
        word("scenes.f14.first.15"),
        word("scenes.f14.first.16"),
      ],
      head = word("scenes.f14.first.17"),
      mustName = word("scenes.f14.first.18"),
      said = word("scenes.f14.first.19"),
      headLeft = 960 - (widest(head) + 64 + widest(mustName)) / 2,
      itemW = names.map((v) => 40 + measure(v, NOTE)),
      rowW = (row) => row.reduce((w, i) => w + itemW[i], 0) + CHECK_GAP * (row.length - 1),
      g = shot(t, edge(2), edge(3));
    if (g > 0) {
      const lead = g * alpha(t, change),
        must = g * alpha(t, checked),
        b = g * alpha(t, blocker),
        e = g * alpha(t, exposed),
        // The one being spoken is in ink, the ones already named in muted ink; the six stay to the sentence's cut.
        cur = (i) => t >= items[i] && t < (i < 5 ? items[i + 1] : Math.max(checked, items[5]));
      nameText(head, headLeft, HEAD_Y, { align: "left", alpha: lead });
      force("must", headLeft + widest(head) + 40, HEAD_Y, 36, must);
      nameText(mustName, headLeft + widest(head) + 64, HEAD_Y, { align: "left", alpha: must });
      CHECK_ROWS.forEach((row, r) => {
        let x = 960 - rowW(row) / 2;
        for (const i of row) {
          const a = g * alpha(t, items[i]);
          check(x + 13, CHECK_Y[r], 26, {
            color: P.ink,
            alpha: a,
            draw: { t, at: items[i] },
            width: WEIGHT,
          });
          nameText(names[i], x + 40, CHECK_Y[r], {
            align: "left",
            alpha: a,
            size: NOTE,
            color: cur(i) ? P.ink : P.muted,
            set: "checks",
          });
          x += itemW[i] + CHECK_GAP;
        }
      });
      line(PATH.left, PATH.y, PATH.right, PATH.y, { color: P.line, width: WEIGHT, alpha: b });
      box(BLOCK_X - 6, PATH.y - 36, 12, 72, { fill: P.unknown, alpha: b, radius: 3 });
      beats(t, BLOCK_X, PATH.y, 52, [exposed], { alpha: b, color: P.unknown });
      nameText(word("scenes.f14.first.20"), BLOCK_X, PATH.y + 86, { alpha: b });
      force("must", BLOCK_X - widest(said) / 2 - 24, PATH.y + 136, 36, e);
      nameText(said, BLOCK_X, PATH.y + 136, { alpha: e });
    }
  }
}
