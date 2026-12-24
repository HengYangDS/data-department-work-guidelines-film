/* 05 the four boundaries. Each spoken sentence is its own shot (design.md, Decision 1): the four boundaries'
 * heading and the colleagues who rely on one another, then each boundary with what it forbids, the welcome within
 * them, and the two cases — a boundary about to be crossed and a breach — with what must happen. Every mark and name
 * arrives on a word of its sentence and leaves with the sentence's shot. */

import {
  WEIGHT,
  arrive,
  boundaryFrame,
  force,
  personMark,
  rails,
  rowBar,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { dot, measure } from "filmkit/drawing/strokes.js";
import { NOTE } from "filmkit/naming/names.js";
import { nameText, wrapName } from "../../naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L } from "filmkit/timeline.js";
import { at } from "../../timing/anchors.js";
import { scenes } from "filmkit/scenes/registry.js";
import { sentenceShots, shot } from "../../timing/shots.js";
import { flowingSince } from "../f26/marks.js";

const ids = (s, names) => names.map((v) => at(s, v));

/* A rule of force with a solid bar, its lines wrapped to `width` so the bar sits at the block's left edge. */
function mustRule(v, y, alpha, width = Infinity) {
  const lines = Array.isArray(v) ? v : wrapName(v, width, LABEL),
    w = Math.max(...lines.map((line) => measure(line, LABEL)));
  force("must", 960 - w / 2 - 24, y, rowBar(LABEL, lines.length - 1), alpha);
  nameText(lines, 960, y, { alpha, size: LABEL });
}

/* A heading and its text, centred: the four boundaries' names and what each forbids. */
function titleShot(t, heading, block, from, leave, anchors) {
  if (!shot(t, from, leave)) return;
  nameText(heading, 960, 400, {
    alpha: arrive(t, from),
    color: P.ink,
    size: LABEL,
  });
  anchors.forEach((anchor, k) => {
    nameText(block[k], 960, 490 + k * (LABEL * 1.3 + 20), {
      alpha: arrive(t, anchor),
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
      secondQ,
      thirdQ,
      fourthQ,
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
      "second-q",
      "third-q",
      "fourth-q",
      "within",
      "crossing",
      "stop-escalate",
      "breached",
      "breach-duties",
    ]);

  /* S0 a · 有四条底线，不能越过：the heading and its qualifier. */
  if (shot(t, null, relyOn)) {
    nameText(L("四条底线", "Four boundaries"), 960, 320, {
      alpha: arrive(t, shots[0].from),
      size: LABEL,
    });
    nameText(L("不能越过", "Non-negotiable"), 960, 376, {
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
    nameText(L("同事", "Colleagues"), 960, y + 62, {
      alpha: c,
      size: NOTE,
      color: P.muted,
    });
  }
  /* S0 c · 第一，说真话：不捏造、不隐瞒、不选择性地呈现事实，也不把不确定说成确定。 */
  if (shot(t, first, edge(1))) {
    nameText(L("说真话", "Tell the truth"), 960, 400, {
      alpha: arrive(t, first),
      color: P.ink,
      size: LABEL,
    });
    nameText(
      L(
        "不捏造、不隐瞒、不选择性地呈现事实，",
        "no fabricating, hiding or selectively presenting facts,",
      ),
      960,
      490,
      { alpha: arrive(t, firstQ), width: 1100, size: LABEL },
    );
    nameText(
      L("也不把不确定说成确定", "and no uncertainty dressed as certainty"),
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
    L("守边界", "Stay in bounds"),
    [
      L(
        "不越过对象、时间、专业能力、权限、数据、安全、合规和行动的限度",
        "no crossing the limits of subject, time, professional competence, permission, data, security, compliance or action",
      ),
    ],
    shots[1].from,
    edge(2),
    [secondQ],
  );
  /* S2 · 第三，点明负责人：判断、决定、改动和验收，都必须有负责的人。 */
  titleShot(
    t,
    L("点明负责人", "Name the owner"),
    [
      L(
        "判断、决定、改动和验收，都必须有负责的人",
        "judgments, decisions, changes and acceptances must each have an accountable person",
      ),
    ],
    shots[2].from,
    edge(3),
    [thirdQ],
  );
  /* S3 · 第四，不虚报完成：没有与说法相符的当前证据，不能说结果已经完成、正确、可用，或者已被采用。 */
  titleShot(
    t,
    L("不虚报完成", "Do not claim false completion"),
    [
      L(
        "没有与说法相符的当前证据，不能说结果已经完成、正确、可用，或者已被采用",
        "no result may be called complete, correct, usable or adopted without current evidence matching that claim",
      ),
    ],
    shots[3].from,
    edge(4),
    [fourthQ],
  );
  /* S4 · 在这四条底线之内，欢迎自主、探索和创造。 The boundaries stand as two rails, the welcome inside them. */
  if (shot(t, shots[4].from, edge(5))) {
    rails(560, 1360, 420, 640, arrive(t, shots[4].from));
    nameText(
      L(
        "欢迎自主、探索和创造",
        "autonomy, exploration and creative work are welcome",
      ),
      960,
      530,
      {
        alpha: arrive(t, within),
        width: 700,
        size: LABEL,
        color: P.ink,
      },
    );
  }
  /* S5 · 将要越过底线时，必须停下、讲明并上报；已经越过时，必须停止受影响的行动、如实披露、在权限内纠正，并按风险上报。 */
  if (shot(t, shots[5].from, breached)) {
    caseShot(
      t,
      L("将要越过底线", "A boundary would be crossed"),
      P.ink,
      false,
      crossing,
    );
    mustRule(
      L("停下、讲明并上报", "stop, make it visible and escalate"),
      480,
      arrive(t, stopEsc),
      800,
    );
  }
  if (shot(t, breached, duties))
    caseShot(t, L("已经越过", "After a breach"), P.unknown, true, breached);
  if (shot(t, duties, edge(6)))
    mustRule(
      L(
        "停止受影响的行动、如实披露、在权限内纠正，并按风险上报",
        "the affected action must stop, and the breach must be disclosed, corrected within authority and escalated according to risk",
      ),
      470,
      arrive(t, duties),
      800,
    );
};
