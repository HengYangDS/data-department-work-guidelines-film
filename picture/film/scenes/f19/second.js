/* Scene 19, sentences 4 and 5: two phrases that are not decisions; and the owner's definition of fidelity, clarity
 * and elegance as the narration says it, its rule, its one line, its three items and the order of precedence when they
 * conflict. Each sentence is one shot; sub-shots cut on a word of the sentence, and names stay in a window of three
 * rows with one role colour. */

import { WEIGHT, arrive, builtLabel, documentMark, force, later, tile } from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { cross } from "../../drawing/symbols.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { partTimes } from "../../timing/anchors.js";
import { shot } from "../../timing/shots.js";
import { ats, sentence, widthOf } from "./parts.js";

const RULE_PAGE = { x: 870, y: 340, w: 180, h: 240 },
  RULE_ALONE_Y = 650,
  RULE_Y = 367,
  ONE_Y = L(470, [470, 504]),
  ITEM_Y = L([570, 642, 696], [570, 638, 694]),
  PREC_Y = 748,
  TERM_X = L(785, 590),
  BODY_X = TERM_X + 60,
  BODY_SIZE = L(LABEL, NOTE);

export function secondShots(s, t, edge) {
  // S3 — two phrases, each a note, their ways to a decision refused in ink.
  {
    const [inPrinciple, progressing, notDecisions] = ats(s, ["in-principle", "progressing", "not-decisions"]),
      NOTE_X = [660, 1260],
      NOTE_Y = 400,
      TILE_Y = 700,
      BEND = 610,
      g = shot(t, edge(3), edge(4));
    if (g > 0) {
      const lead = g * arrive(t, inPrinciple),
        n = g * arrive(t, notDecisions);
      [
        [L("“原则上同意”", "‘Agreed in principle’"), NOTE_X[0], lead],
        [L("“继续推进”", "‘Continue progressing’"), NOTE_X[1], g * arrive(t, progressing)],
      ].forEach(([name, x, a]) => {
        documentMark(x - 55, NOTE_Y - 70, 110, 140, { alpha: a, rows: 1 });
        nameText(name, x, NOTE_Y + 110, { alpha: a });
      });
      tile(L("决定", "Decisions"), 960, TILE_Y, 260, n, { edge: P.authority, size: LABEL });
      link(NOTE_X[0], NOTE_Y + 146, 900, TILE_Y - 36, {
        route: "vhv",
        mid: BEND,
        width: WEIGHT,
        alpha: n,
        draw: { t, at: notDecisions },
      });
      link(NOTE_X[1], NOTE_Y + 146, 1020, TILE_Y - 36, {
        route: "vhv",
        mid: BEND,
        width: WEIGHT,
        alpha: n,
        draw: { t, at: notDecisions },
      });
      cross((NOTE_X[0] + 900) / 2, BEND, 26, { alpha: g * later(t, notDecisions, 0.4), width: WEIGHT, color: P.ink });
      cross((NOTE_X[1] + 1020) / 2, BEND, 26, {
        alpha: g * later(t, notDecisions, 0.4),
        width: WEIGHT,
        color: P.ink,
      });
    }
  }

  // S4 — the definition: the rule over its page, the one line, the three items built down, and the precedence.
  {
    const [writing, mustHave, root, before, xin, da, ya, order, prevails] = ats(s, [
        "writing",
        "must-have",
        "root",
        "before",
        "xin",
        "da",
        "ya",
        "order",
        "prevails",
      ]),
      [xinBody, daBody, yaBody] = ats(s, ["xin-body", "da-body", "ya-body"]),
      head = [L("写给人读的文字，", "Writing for a person "), L("必须做到信、达、雅。", "must have fidelity, clarity and elegance.")],
      start = 960 - widthOf(head) / 2 + 40,
      oneTexts = L(["以信为根，", "达而后雅。"], ["Fidelity is the root; ", "clarity comes before elegance."]),
      precTexts = L(
        ["取舍：三者冲突时，", "信优先于达，达优先于雅。"],
        ["When they conflict, fidelity prevails over clarity and clarity over elegance."],
      ),
      terms = L(["信，是忠实：", "达，是通达：", "雅，是有文采："], ["Fidelity:", "Clarity:", "Elegance:"]),
      xinParts = L(
        ["意思、", "事实、", "限定条件、", "由谁做、", "由谁负责、", "不确定之处，", "都不走样。"],
        [
          "meaning, ",
          "facts, ",
          "conditions and limits, ",
          "who does the work ",
          "and who is responsible, ",
          "and what is uncertain ",
          "all stay intact.",
        ],
      ),
      xinLine2 = partTimes(s, "xin-body", xinParts)[4],
      xinLines = L(
        ["意思、事实、限定条件、由谁做、", "由谁负责、不确定之处，都不走样。"],
        [
          "meaning, facts, conditions and limits, who does the work",
          "and who is responsible, and what is uncertain all stay intact.",
        ],
      ),
      daLines = L(
        ["读者读得懂，也能据此判断和行动。"],
        ["the reader understands the text and can judge and act on it."],
      ),
      yaLines = L(
        ["在信和达之上，让文字得体而有美感。"],
        ["on top of fidelity and clarity, the writing is fitting and beautiful."],
      ),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k);
        if (has("writing") || has("rule")) {
          if (has("rule")) {
            documentMark(start - 92, RULE_Y - 24, 36, 48, { alpha: g, rows: 2 });
            sentence(head, [writing, mustHave], 960, RULE_Y, g, t, 80);
            force("must", start - 24, RULE_Y, 34, g * arrive(t, mustHave));
          } else {
            const a = g * arrive(t, writing);
            documentMark(RULE_PAGE.x, RULE_PAGE.y, RULE_PAGE.w, RULE_PAGE.h, { alpha: a, rows: 5 });
            if (has("mustHave")) {
              sentence(head, [writing, mustHave], 960, RULE_ALONE_Y, g, t, 80);
              force("must", start - 24, RULE_ALONE_Y, 34, g * arrive(t, mustHave));
            } else sentence([head[0]], [writing], 960, RULE_ALONE_Y, g, t);
          }
        }
        if (has("one0") || has("one1")) {
          if (en) {
            if (has("one0")) sentence([oneTexts[0]], [root], 960, ONE_Y[0], g, t);
            if (has("one1")) sentence([oneTexts[1]], [before], 960, ONE_Y[1], g, t);
          } else if (has("one1")) sentence(oneTexts, [root, before], 960, ONE_Y, g, t);
          else sentence([oneTexts[0]], [root], 960, ONE_Y, g, t);
        }
        [
          ["xin", xin, 0],
          ["da", da, 1],
          ["ya", ya, 2],
        ].forEach(([k, word, i]) => {
          if (has(k))
            nameText(terms[i], TERM_X, ITEM_Y[i], {
              align: "right",
              alpha: g * arrive(t, word),
              set: "terms",
            });
        });
        if (has("xb"))
          builtLabel(t, xinLines, [xinBody, xinLine2], BODY_X, ITEM_Y[0], {
            align: "left",
            alpha: g,
            size: BODY_SIZE,
          });
        if (has("db"))
          builtLabel(t, daLines, [daBody], BODY_X, ITEM_Y[1], {
            align: "left",
            alpha: g,
            size: BODY_SIZE,
          });
        if (has("yb"))
          builtLabel(t, yaLines, [yaBody], BODY_X, ITEM_Y[2], {
            align: "left",
            alpha: g,
            size: BODY_SIZE,
          });
        if (has("prec0") || has("prec1")) {
          if (en) sentence(precTexts, [order], 960, PREC_Y, g, t);
          else if (has("prec1")) sentence(precTexts, [order, prevails], 960, PREC_Y, g, t);
          else sentence([precTexts[0]], [order], 960, PREC_Y, g, t);
        }
      },
      shots = [
        [edge(4), mustHave, ["writing"]],
        [mustHave, root, ["writing", "mustHave"]],
        [root, before, ["rule", "one0"]],
        [before, xin, ["one0", "one1"]],
        [xin, xinBody, ["xin"]],
        [xinBody, da, ["xin", "xb"]],
        [da, daBody, ["xin", "da"]],
        [daBody, ya, ["da", "db"]],
        [ya, yaBody, ["da", "ya"]],
        [yaBody, order, ["ya", "yb"]],
        en
          ? [order, null, ["prec0"]]
          : [order, prevails, ["prec0"]],
        ...(en ? [] : [[prevails, null, ["prec0", "prec1"]]]),
      ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }
}
