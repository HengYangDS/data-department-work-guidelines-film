/* Scene 18, sentences 4 and 5: "I don't know" said plainly, and a position overturned by new evidence revised at
 * once; then the pointer to the communication page's six pairs of vague assurances and checkable statements, the
 * practices for meetings, decision documents and review before sending, the three states of decision readiness, and
 * the parts that are required. Each sentence is one shot; sub-shots cut on a word of the sentence, and names stay in a
 * window of three rows with one role colour. */

import {
  WEIGHT,
  arrive,
  balanceMark,
  builtLabel,
  documentMark,
  force,
  later,
  rowBar,
  ruleRow,
  tile,
} from "../../case/objects.js";
import { ctx } from "../../canvas.js";
import { link } from "../../drawing/links.js";
import { line, stroke } from "filmkit/drawing/strokes.js";
import { nameText, wrapName } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { LABEL, P } from "../../palette.js";
import { en, L, word, wordLines } from "../../wording.js";
import { cue } from "../../timing/cues.js";
import { mix } from "filmkit/timing/easing.js";
import { shot } from "../../timing/shots.js";
import { ahead } from "../f26/marks.js";
import { ats, forcedName, inkFact, ring, widest } from "./parts.js";

const WHAT_X = L(760, 780),
  RULE_X = L(1190, 1225),
  ROW_Y = [430, 700],
  ROW_W = L(Infinity, 600),
  RULES = [word("scenes.f18.second.01"), word("scenes.f18.second.02")],
  rulesLeft = () => RULE_X - Math.max(...RULES.map((v) => widest(v))) / 2 - 24,
  PAIRS = { mid: 960, top: 350, bottom: 720, head: 410, rows: L(470, 490), pitch: 40 },
  VAGUE_X = L(862, 800),
  CHECK_X = L(1110, 1150),
  PRACTICE = { x: 580, y: [370, 510, 650] },
  READY = { x: 1320, y: 400, w: 80, h: 144 },
  ANALYSIS_X = 1360;

function leftForced(t, name, left, y, q, joins, kind, bar = q * arrive(t, joins[0])) {
  const lines = wrapName(name, ROW_W);
  force(kind, left, y, rowBar(LABEL, lines.length - 1), bar);
  builtLabel(t, lines, joins, left + 24, y, { align: "left", alpha: q, size: LABEL });
}

export function secondShots(s, t, edge) {
  // S3 — "I don't know" must be said plainly; new evidence overturning a position must be revised at once.
  {
    const [unknown, said, overturned, revised] = ats(s, ["unknown", "said", "overturned", "revised"]),
      evidence = L(overturned, cue(s, "新证据", "new evidence")),
      [fx, bx] = [WHAT_X - 110, WHAT_X + 110],
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, unknown),
          o = g * arrive(t, overturned),
          e = g * arrive(t, evidence),
          turned = later(t, overturned, 0.4, 1.2);
        if (has("unknown")) {
          ring(WHAT_X, ROW_Y[0], { alpha: lead, r: 50 });
          nameText(word("scenes.f18.second.03"), WHAT_X, ROW_Y[0] - 84, { alpha: lead });
        }
        if (has("rule1")) leftForced(t, RULES[0], rulesLeft(), ROW_Y[0], g, [said], "must");
        if (has("evidence")) {
          inkFact(fx, ROW_Y[1], { alpha: e });
          nameText(word("scenes.f18.second.04"), fx, ROW_Y[1] - 62, { alpha: e });
          link(fx + 36, ROW_Y[1], bx - 50, ROW_Y[1], { width: WEIGHT, alpha: e, draw: { t, at: evidence } });
        }
        if (has("pos")) {
          balanceMark(bx, ROW_Y[1] + 6, { alpha: o, tilt: mix(0, 0.38, turned) });
          nameText(word("scenes.f18.second.05"), bx, ROW_Y[1] - 62, { alpha: o });
        }
        if (has("rule2")) leftForced(t, RULES[1], rulesLeft(), ROW_Y[1], g, [revised], "must");
      },
      shots = [
        [edge(3), said, ["unknown"]],
        [said, overturned, ["unknown", "rule1"]],
        [overturned, revised, ["rule1", "pos", "evidence"]],
        [revised, edge(4), ["pos", "evidence", "rule2"]],
      ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S4 — the pointer: the communication page's pairs, the practices, the states of decision readiness, the analysis
  // page, and the parts that are required.
  {
    const [vague, checkable, page, readiness, pages, required] = ats(s, [
        "vague",
        "checkable",
        "page",
        "readiness",
        "pages",
        "required",
      ]),
      [meetings, documents, sending] = ats(s, ["meetings", "documents", "sending"]),
      practice = [meetings, documents, sending],
      enter = L(practice, [ahead(s, "meetings", 1.3), practice[1], ahead(s, "sending", 0.8)]),
      joins = en ? [enter[0], enter[1], sending] : enter,
      pKeys = ["meet", "doc", "send"],
      pNames = [word("scenes.f18.second.06"), word("scenes.f18.second.07"), word("scenes.f18.second.08")],
      states = [word("scenes.f18.second.09"), word("scenes.f18.second.10"), word("scenes.f18.second.11")],
      rowsOf = (a, b) => () => {
        for (let k = 0; k < 6; k++) {
          const y = PAIRS.rows + k * PAIRS.pitch;
          ctx.moveTo(a, y);
          ctx.lineTo(b, y);
        }
      },
      draw = (g, keys) => {
        const has = (k) => keys.includes(k),
          lead = g * arrive(t, vague),
          c = g * arrive(t, checkable);
        if (has("vague") || has("check")) {
          line(PAIRS.mid, PAIRS.top, PAIRS.mid, PAIRS.bottom, { color: P.line, width: WEIGHT, alpha: lead });
          stroke(rowsOf(L(800, 740), PAIRS.mid - 30), { color: P.muted, width: WEIGHT, alpha: lead });
          stroke(rowsOf(PAIRS.mid + 30, 1200), { color: P.ink, width: WEIGHT, alpha: c });
        }
        if (has("vague"))
          nameText(word("scenes.f18.second.12"), VAGUE_X, PAIRS.head, { alpha: lead, color: P.muted });
        if (has("check"))
          forcedName(
            en ? wordLines("scenes.f18.second.13") : word("scenes.f18.second.13"),
            CHECK_X,
            PAIRS.head + L(0, 16),
            c,
            "should",
          );
        if (has("tile"))
          tile(word("scenes.f02.scene.12"), PAIRS.mid, 300, 300, g * arrive(t, page), {
            edge: P.authority,
            h: 72,
          });
        pNames.forEach((name, i) => {
          if (!has(pKeys[i])) return;
          const a = g * arrive(t, joins[i]);
          documentMark(PRACTICE.x - 28, PRACTICE.y[i], 56, 72, { alpha: a, rows: 0 });
          nameText(name, PRACTICE.x, PRACTICE.y[i] + 98, {
            alpha: a,
            size: NOTE,
            ...(en
              ? { color: curPractice(i) ? P.ink : P.muted, set: "practices" }
              : {}),
          });
        });
        if (has("three")) {
          documentMark(READY.x, READY.y, READY.w, READY.h, { alpha: g * arrive(t, readiness), rows: 0 });
          nameText(
            en ? wordLines("scenes.f18.second.14") : word("scenes.f18.second.14"),
            READY.x + READY.w / 2,
            L(582, 608),
            { alpha: g * arrive(t, readiness), size: NOTE },
          );
        }
        states.forEach((name, k) => {
          if (!has("s" + k)) return;
          const r = later(t, readiness, 0.35 * (k + 1)),
            a = g * r,
            y = READY.y + 34 + k * 40;
          line(READY.x + 16, y, READY.x + 56, y, { color: P.ink, width: WEIGHT, alpha: a });
          nameText(name, READY.x + READY.w + 24, y, {
            align: "left",
            alpha: a,
            size: NOTE,
            ...(en
              ? {
                  color:
                    r > 0 && (k === 2 || later(t, readiness, 0.35 * (k + 2)) <= 0) && t < sending
                      ? P.ink
                      : P.muted,
                  set: "states",
                }
              : {}),
          });
        });
        if (has("analysis"))
          tile(word("scenes.f18.second.15"), ANALYSIS_X, 300, L(200, 340), g * arrive(t, en ? readiness : pages), {
            edge: P.authority,
            h: 72,
          });
        if (has("required"))
          ruleRow(word("scenes.f18.second.16"), PAIRS.mid, 750, g * arrive(t, required), {
            kind: "must",
            size: LABEL,
          });
      },
      s0 = readiness + 0.35,
      s1 = readiness + 0.7,
      s2 = readiness + 1.05,
      // The en sentence holds the practices and the states from their words to the cut where the closing line arrives,
      // each list's one being spoken in ink and the rest in muted ink.
      curPractice = (i) =>
        t >= joins[i] && t < (i === 0 ? joins[1] : i === 1 ? readiness : required),
      shots = en
        ? [
            [edge(4), checkable, ["vague"]],
            [checkable, page, ["vague", "check"]],
            [page, enter[0], ["check", "tile"]],
            [enter[0], documents, ["tile", "meet"]],
            [documents, readiness, ["meet", "doc"]],
            [readiness, sending, ["meet", "doc", "three", "s0", "s1", "s2"]],
            [sending, required, ["meet", "doc", "three", "s0", "s1", "s2", "send"]],
            [required, null, ["tile", "analysis", "required"]],
          ]
        : [
            [edge(4), checkable, ["vague"]],
            [checkable, page, ["vague", "check"]],
            [page, meetings, ["vague", "check", "tile"]],
            [meetings, documents, ["check", "tile", "meet"]],
            [documents, readiness, ["tile", "meet", "doc"]],
            [readiness, s0, ["meet", "doc", "three"]],
            [s0, s1, ["doc", "three", "s0"]],
            [s1, s2, ["three", "s0", "s1"]],
            [s2, sending, ["s0", "s1", "s2"]],
            [sending, pages, ["s1", "s2", "send"]],
            [pages, required, ["tile", "send", "analysis"]],
            [required, null, ["tile", "analysis", "required"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }
}
