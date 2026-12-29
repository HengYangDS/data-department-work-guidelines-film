/* 05 the four boundaries. Each spoken sentence is its own shot (design.md, Decision 1): the four boundaries'
 * heading and the colleagues who rely on one another, then each boundary with what it forbids, the welcome within
 * them, and the two cases — a boundary about to be crossed and a breach — with what must happen. Every mark and name
 * arrives on a word of its sentence and leaves with the sentence's shot, but the four boundaries' names: each stands
 * in one row from its word to the fourth boundary's cut, the one being spoken in ink. */

import {
  WEIGHT,
  arrive,
  boundaryFrame,
  personMark,
  rails,
  ruleRow,
} from "../../case/objects.js";
import { opens } from "../../case/arrival.js";
import { link } from "../../drawing/links.js";
import { dot, measure } from "filmkit/drawing/strokes.js";
import { NOTE } from "filmkit/naming/names.js";
import { nameText, wrapName } from "../../naming/names.js";
import { LABEL, P } from "../../palette.js";
import { en, word } from "../../wording.js";
import { at, partTimes } from "../../timing/anchors.js";
import { scenes } from "filmkit/scenes/registry.js";
import { sentenceShots, shot } from "../../timing/shots.js";
import { flowingSince } from "../f26/marks.js";

const ids = (s, names) => names.map((v) => at(s, v));

/* The four boundaries' names, in one row: each arrives on its word and stays to the fourth's cut, the one being
 * spoken in ink. */
const BOUND_X = [420, 780, 1140, 1500],
  BOUND_Y = 400;
function boundaries(t, g, cur, names) {
  names.forEach(([name, when], i) =>
    nameText(name, BOUND_X[i], BOUND_Y, {
      alpha: g * arrive(t, when),
      color: i === cur ? P.ink : P.muted,
      size: LABEL,
      set: "bounds",
    }),
  );
}
/* One boundary's shot: the four in their row, and under them what this boundary forbids. */
function titleShot(t, s, k, names, block, from, leave, anchors) {
  const g = shot(t, from, leave);
  if (g <= 0) return;
  boundaries(t, g, k, names);
  anchors.forEach((anchor, j) => {
    const text = block[j],
      lines = Array.isArray(text) ? text : wrapName(text, 1100, LABEL);
    nameText(text, 960, 490 + j * (LABEL * 1.3 + 20), {
      alpha: partTimes(s, anchor, lines).map((v) => arrive(t, v)),
      width: 1100,
      size: LABEL,
    });
  });
}

/* A case at a boundary: its small closed frame, its point (on the edge in ink, past it in rust) and its name. */
function caseShot(t, name, color, past, atWord) {
  const a = arrive(t, atWord),
    w = measure(name, LABEL),
    x = 960 - (124 + w) / 2 + 40;
  boundaryFrame(x - 40, 350, x + 40, 410, { alpha: a });
  dot(past ? x + 58 : x + 40, 380, 9, { color, alpha: a });
  nameText(name, x + 84, 380, { align: "left", color, alpha: a });
}

scenes["05"] = function (s, t) {
  const shots = sentenceShots(s);
  if (shots.length !== 6)
    throw Error(`Scene 05: expected 6 sentences, found ${shots.length}`);
  const edge = (i) => (i < shots.length ? shots[i].from : null),
    [
      beyond,
      relyOn,
      first,
      firstQ,
      firstQ2,
      second,
      third,
      fourth,
      within,
      crossing,
      stopEsc,
      breached,
      duties,
    ] = ids(s, [
      "beyond",
      "rely-on",
      "first",
      "first-q",
      "first-q2",
      "second",
      "third",
      "fourth",
      "within",
      "crossing",
      "stop-escalate",
      "breached",
      "breach-duties",
    ]);

  /* S0 a · 有四条底线，不能越过：the heading and its qualifier. */
  if (shot(t, null, relyOn)) {
    nameText(word("scenes.f05.scene.01"), 960, 320, {
      alpha: Math.max(opens(t, s), arrive(t, shots[0].from)),
      size: LABEL,
    });
    nameText(word("scenes.f05.scene.02"), 960, 376, {
      alpha: arrive(t, beyond),
      color: P.muted,
      size: NOTE,
    });
  }
  /* S0 b · 它们是同事之间能够互相依靠的条件：two colleagues joined, their name under them. */
  if (shot(t, relyOn, first)) {
    const c = arrive(t, relyOn),
      y = 560;
    personMark(860, y, { alpha: c, size: 0.8 });
    personMark(1060, y, { alpha: c, size: 0.8 });
    link(884, y, 1036, y, {
      width: WEIGHT,
      alpha: c,
      flowing: flowingSince(t, relyOn) + 0.4,
      end: false,
    });
    nameText(word("scenes.f05.scene.03"), 960, y + 62, {
      alpha: c,
      size: NOTE,
      color: P.muted,
    });
  }
  const names = [
    [word("scenes.f05.scene.04"), first],
    [word("scenes.f05.scene.05"), second],
    [word("scenes.f05.scene.06"), third],
    [word("scenes.f05.scene.07"), fourth],
  ];
  /* S0 c · 第一，说真话：不捏造、不隐瞒、不选择性地呈现事实，也不把不确定说成确定。 */
  const g = shot(t, first, en ? second : edge(1));
  if (g > 0) {
    boundaries(t, g, 0, names);
    nameText(
      word("scenes.f05.scene.08"),
      960,
      490,
      { alpha: arrive(t, firstQ), width: 1100, size: LABEL },
    );
    nameText(
      word("scenes.f05.scene.09"),
      960,
      560,
      {
        alpha: arrive(t, firstQ2),
        width: 1100,
        size: LABEL,
      },
    );
  }
  /* S1 · 第二，守边界：不越过对象、时间、专业能力、权限、数据、安全、合规和行动的限度。 */
  titleShot(
    t,
    s,
    1,
    names,
    [
      word("scenes.f05.scene.10"),
    ],
    en ? second : shots[1].from,
    en ? edge(2) : third,
    ["second-q"],
  );
  /* S2 · 第三，点明负责人：判断、决定、改动和验收，都必须有负责的人。 */
  titleShot(
    t,
    s,
    2,
    names,
    [
      word("scenes.f05.scene.11"),
    ],
    en ? shots[2].from : third,
    en ? edge(3) : fourth,
    ["third-q"],
  );
  /* S3 · 第四，不虚报完成：没有与说法相符的当前证据，不能说结果已经完成、正确、可用，或者已被采用。 */
  titleShot(
    t,
    s,
    3,
    names,
    [
      word("scenes.f05.scene.12"),
    ],
    en ? shots[3].from : fourth,
    edge(4),
    ["fourth-q"],
  );
  /* S4 · 在这四条底线之内，欢迎自主、探索和创造。 The boundaries stand as two rails, the welcome inside them. */
  if (shot(t, shots[4].from, edge(5))) {
    const c = arrive(t, shots[4].from);
    rails(560, 1360, 420, 640, c);
    nameText(word("scenes.f05.scene.13"), 960, 450, {
      alpha: c,
      color: P.ink,
      size: LABEL,
    });
    nameText(
      word("scenes.f05.scene.14"),
      960,
      530,
      {
        alpha: arrive(t, within),
        width: 760,
        size: LABEL,
        color: P.ink,
      },
    );
  }
  /* S5 · 将要越过底线时，必须停下、讲明并上报；已经越过时，必须停止受影响的行动、如实披露、在权限内纠正，并按风险上报。 */
  if (shot(t, shots[5].from, breached)) {
    caseShot(
      t,
      word("scenes.f05.scene.15"),
      P.ink,
      false,
      crossing,
    );
    ruleRow(
      word("scenes.f05.scene.16"),
      960,
      480,
      arrive(t, stopEsc),
      { kind: "must", size: LABEL, width: 800 },
    );
  }
  if (shot(t, breached, duties))
    caseShot(t, word("scenes.f05.scene.17"), P.unknown, true, breached);
  if (shot(t, duties, edge(6))) {
    const words = word("scenes.f05.scene.18"),
      lines = Array.isArray(words) ? words : wrapName(words, 800, LABEL);
    ruleRow(
      words,
      960,
      470,
      partTimes(s, "breach-duties", lines).map((v) => arrive(t, v)),
      { kind: "must", size: LABEL, width: 800 },
    );
  }
};
