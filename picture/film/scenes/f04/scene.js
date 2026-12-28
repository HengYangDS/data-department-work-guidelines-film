/* 04 authority: what can establish a fact. Each spoken sentence is its own shot (design.md, Decision 1): the facts'
 * column lit, the primary record and its four tags, the analysis traced back to its original basis, the five leads and
 * the verified facts they are not, the two kinds of authority that cannot stand in for each other, the conflict
 * reported with the record left whole, and what the strong result cannot establish. Every mark arrives on a word of
 * its sentence and leaves with the sentence's shot. */

import {
  WEIGHT,
  arrive,
  authorityColumns,
  backtestCard,
  documentMark,
  neededRing,
  recordMark,
  ruleRow,
  saidAt,
  tableMark,
  tile,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { box, labelSize, line } from "filmkit/drawing/strokes.js";
import { NOTE } from "filmkit/naming/names.js";
import { LEADING, nameText } from "../../naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { at } from "../../timing/anchors.js";
import { cue } from "../../timing/cues.js";
import { scenes } from "filmkit/scenes/registry.js";
import { sentenceShots, shot } from "../../timing/shots.js";

const ids = (s, names) => names.map((v) => at(s, v));

/* S0 · 事实依据，回答什么能够确立事实。 The facts' column lit: its name, its question and its mark. */
function factsShot(s, t, leave) {
  if (!shot(t, null, leave)) return;
  authorityColumns(430, {
    xs: [960, 960],
    divider: 0,
    act: 0,
    who: 0,
    facts: arrive(t, at(s, "facts")),
    what: arrive(t, at(s, "what-again")),
  });
}

/* S1 · 应当优先采用原始记录和可以重复的观察，并带上来源、时间、对象和范围。 The force of the rule with the record's
 * name, then the record on its own, its tags two at a time on their rail as the sentence says them. */
const PRIMARY = L(
    "原始记录和可以重复的观察",
    "Primary records and repeatable observations",
  ),
  TAGS = [
    L("来源", "Source"),
    L("时间", "Time"),
    L("对象", "Subject"),
    L("范围", "Scope"),
  ],
  TAG_X = [760, 1160],
  TAG_Y = 600,
  TAG_RAIL = 560;
function recordsShot(s, t, from, to) {
  const [primary, source, time, subject, scope] = ids(s, [
      "primary",
      "source",
      "time",
      "subject",
      "scope",
    ]),
    // Both editions name the force last word for word: Chinese opens the sentence with it, English closes it.
    prefer = cue(s, "优先采用", "should be preferred"),
    rule = (enter, leave) => {
      if (shot(t, enter, leave))
        ruleRow(PRIMARY, 960, 490, arrive(t, enter), {
          kind: "should",
          size: LABEL,
        });
    };
  const pair = (gate, anchors, first) => {
    if (!gate) return;
    const p = arrive(t, primary);
    recordMark(915, 320, 90, 110, { alpha: p, rows: 3 });
    nameText(PRIMARY, 960, 490, { alpha: p });
    line(TAG_X[0] - 140, TAG_RAIL, TAG_X[1] + 140, TAG_RAIL, {
      color: P.line,
      width: WEIGHT,
      alpha: p,
    });
    anchors.forEach((anchor, k) => {
      const a = arrive(t, anchor),
        x = TAG_X[k];
      link(x, TAG_RAIL, x, TAG_RAIL + 12, {
        color: P.line,
        width: WEIGHT,
        alpha: a,
      });
      nameText(TAGS[first + k], x, TAG_Y, { alpha: a, size: NOTE });
    });
  };
  if (en) {
    // en — the four tags stand in one row from their words to the sentence cut, the tag being spoken in ink.
    const p = arrive(t, primary),
      anchors = [source, time, subject, scope],
      xs = [600, 840, 1080, 1320];
    if (shot(t, from, to)) {
      // The record mark and its rows arrive a little after the name so its rows never stand firm ahead of it.
      recordMark(915, 320, 90, 110, { alpha: arrive(t, primary + 0.6), rows: 3 });
      line(xs[0] - 140, TAG_RAIL, xs[3] + 140, TAG_RAIL, {
        color: P.line,
        width: WEIGHT,
        alpha: p,
      });
      anchors.forEach((anchor, k) => {
        const a = arrive(t, anchor),
          x = xs[k],
          cur = t >= anchor && (k === 3 || t < anchors[k + 1]);
        link(x, TAG_RAIL, x, TAG_RAIL + 12, {
          color: P.line,
          width: WEIGHT,
          alpha: a,
        });
        nameText(TAGS[k], x, TAG_Y, {
          alpha: a,
          size: NOTE,
          color: cur ? P.ink : P.muted,
          set: "tags",
        });
      });
    }
    if (shot(t, from, prefer)) nameText(PRIMARY, 960, 490, { alpha: p });
    rule(prefer, to);
  } else {
    rule(from, primary);
    pair(shot(t, primary, subject), [source, time], 0);
    pair(shot(t, subject, to), [subject, scope], 2);
  }
}

/* S2 · 分析和正式记录，必须能够追溯到原始依据。 The analysis's document and the original basis it links back to, with
 * the rule of force under them. */
function analysisShot(s, t, enter, leave) {
  if (!shot(t, enter, leave)) return;
  const [analysis, trace] = ids(s, ["analysis", "trace"]),
    a = arrive(t, analysis),
    b = arrive(t, trace);
  documentMark(760, 350, 80, 104, { alpha: a, rows: 2 });
  nameText(L("分析和正式记录", "Analysis and formal records"), 800, 505, {
    alpha: a,
  });
  tableMark(1160, 374, 90, 60, { alpha: b, rows: 2, cols: 3 });
  nameText(L("原始依据", "Their original basis"), 1205, 505, { alpha: b });
  link(844, 402, 1156, 402, {
    color: P.line,
    width: WEIGHT,
    alpha: b,
    draw: { t, at: trace },
  });
  ruleRow(
    L("追溯到原始依据", "Trace back to their original basis"),
    960,
    600,
    b,
    {
      kind: "must",
      size: 26,
    },
  );
}

/* S3 · 转述、缓存、派生视图、智能体的输出和记忆，都是线索，不是核实过的事实。 The five sources stand in their rows from
 * their words to the sentence's cut, the one being spoken in ink; leads, and verified facts refused, stand under them. */
const LEAD = { x: 960, w: 360, h: 56, top: 350, pitch: 66 },
  LEADS = [
    L("转述", "Secondhand accounts"),
    L("缓存", "Caches"),
    L("派生视图", "Generated views"),
    L("智能体的输出", "Agent output"),
    L("记忆", "Memory"),
  ];
function leadsShot(s, t, from, to) {
  if (!shot(t, from, to)) return;
  const items = ids(s, ["account", "cache", "views", "agent-output", "memory"]),
    [lead, notVerified] = ids(s, ["lead", "not-verified"]),
    y = (i) => LEAD.top + i * LEAD.pitch;
  items.forEach((when, i) => {
    const a = arrive(t, when),
      current = t >= when && (i === 4 || t < items[i + 1]);
    box(LEAD.x - LEAD.w / 2, y(i) - LEAD.h / 2, LEAD.w, LEAD.h, {
      fill: P.row,
      stroke: P.line,
      width: WEIGHT,
      alpha: a,
    });
    nameText(LEADS[i], LEAD.x, y(i), {
      alpha: a,
      size: NOTE,
      color: current ? P.ink : P.muted,
      set: "leads",
    });
  });
  nameText(L("线索", "Leads"), 960, 686, {
    alpha: arrive(t, lead),
    size: LABEL,
  });
  ruleRow(L("核实过的事实", "Verified facts"), 960, 754, arrive(t, notVerified), {
    kind: "refused",
    size: 26,
  });
}

/* S4 · 行动依据不能让错误的事实变成真的；事实证据本身，也不授予行动的权限。 The act's column, then the two things
 * neither authority can do, each refused on its own words. */
function authorityShot(s, t, from, to) {
  const [toAct, falseTrue, noPermission] = ids(s, [
    "authority-to-act",
    "false-true",
    "no-permission",
  ]);
  if (shot(t, from, falseTrue))
    authorityColumns(430, {
      xs: [960, 960],
      divider: 0,
      act: arrive(t, toAct),
      who: arrive(t, toAct),
      facts: 0,
      what: 0,
    });
  if (shot(t, falseTrue, to)) {
    ruleRow(
      L("让错误的事实变成真的", "Make a false fact true"),
      960,
      450,
      arrive(t, falseTrue),
      {
        kind: "refused",
        size: 26,
      },
    );
    ruleRow(
      L("授予行动的权限", "Grant permission to act"),
      960,
      560,
      arrive(t, noPermission),
      {
        kind: "refused",
        size: 26,
      },
    );
  }
}

/* S5 · 经授权的要求和核实过的事实冲突时，必须报告冲突和它的影响，不能改动记录，也不能默默地当作一方压过了另一方。
 * The two authorities in conflict, then the report and the two prohibitions, each on its own words. */
function conflictShot(s, t, from, to) {
  const [report, noAlter, noSilent] = ids(s, [
      "report",
      "no-alter",
      "no-silent",
    ]),
    conflictAt = saidAt(s, "conflicts", L("冲突", "conflicts")),
    factsAt = saidAt(s, "conflicts", L("核实过的事实", "verified facts"));
  if (shot(t, from, report)) {
    tile(
      L("经授权的要求", "An authorized request"),
      620,
      420,
      360,
      arrive(t, from),
    );
    tile(
      L("核实过的事实", "Verified facts"),
      1300,
      420,
      360,
      arrive(t, factsAt),
    );
    nameText(L("冲突", "Conflicts"), 960, 420, {
      color: P.unknown,
      alpha: arrive(t, conflictAt),
    });
  }
  if (shot(t, report, noAlter))
    ruleRow(
      L("报告冲突和它的影响", "The conflict and its impact must be reported"),
      960,
      470,
      arrive(t, report),
      {
        kind: "must",
        size: 26,
      },
    );
  if (shot(t, noAlter, noSilent))
    ruleRow(
      L("改动记录", "The record must not be altered"),
      960,
      470,
      arrive(t, noAlter),
      {
        kind: L("refused", "must"),
        size: 26,
      },
    );
  if (shot(t, noSilent, to))
    ruleRow(
      L("默默地当作一方压过了另一方", [
        "No one may silently act as if either",
        "authority had overridden the other",
      ]),
      960,
      470,
      arrive(t, noSilent),
      { kind: L("refused", "must"), size: 26 },
    );
}

/* S6 · 结果再好，也不能确立当时能够知道什么；要确立这一点，需要更正之前的快照、它的可得时间和更正记录。 The strong
 * result, what it cannot establish, and the three things needed, each named on its own words. */
const NEED_X = [620, 960, 1300],
  NEED_RING_Y = 690,
  NEED_RAIL_Y = 728,
  NEED_NAME_Y = 766,
  NEEDS = [
    L("更正之前的快照", "The earlier snapshot"),
    L("它的可得时间", "Its availability time"),
    L("更正记录", "The correction history"),
  ];
function knowableShot(s, t, from, to) {
  const [cannot, needs, snapshot, avail, history] = ids(s, [
    "cannot-establish",
    "needs",
    "snapshot",
    "avail-time",
    "history",
  ]);
  if (shot(t, from, cannot)) {
    backtestCard(1100, 360, 260, 170, {
      alpha: arrive(t, from),
      name: 0,
      on: 1,
      dashed: 1,
    });
    nameText(L("结果", "The result"), 1230, 560, { alpha: arrive(t, from) });
  }
  if (shot(t, cannot, needs))
    ruleRow(
      L("确立当时能够知道什么", "Establish what was knowable then"),
      960,
      470,
      arrive(t, cannot),
      {
        kind: "refused",
        size: 26,
      },
    );
  const place = (gate, count, gloss) => {
    if (!gate) return;
    const ats = [snapshot, avail, history];
    line(NEED_X[0], NEED_RAIL_Y, NEED_X[2], NEED_RAIL_Y, {
      color: P.line,
      width: WEIGHT,
      alpha: arrive(t, needs),
    });
    for (let i = 0; i < count; i++) {
      const a = arrive(t, ats[i]);
      neededRing(NEED_X[i], NEED_RING_Y, { alpha: a });
      nameText(NEEDS[i], NEED_X[i], NEED_NAME_Y, {
        color: P.evidence,
        alpha: a,
        size: NOTE,
      });
    }
    if (gloss)
      nameText(
        L("从何时起可以获得", "when it became accessible"),
        NEED_X[1],
        NEED_NAME_Y + labelSize(NOTE) * LEADING,
        { color: P.muted, alpha: arrive(t, avail), size: NOTE },
      );
  };
  place(shot(t, needs, avail), 1, false);
  place(shot(t, avail, history), 2, true);
  place(shot(t, history, to), 3, false);
}

scenes["04"] = function (s, t) {
  const shots = sentenceShots(s);
  if (shots.length !== 7)
    throw Error(`Scene 04: expected 7 sentences, found ${shots.length}`);
  const edge = (i) => (i < shots.length ? shots[i].from : null);
  factsShot(s, t, edge(1));
  recordsShot(s, t, shots[1].from, edge(2));
  analysisShot(s, t, shots[2].from, edge(3));
  leadsShot(s, t, shots[3].from, edge(4));
  authorityShot(s, t, shots[4].from, edge(5));
  conflictShot(s, t, shots[5].from, edge(6));
  knowableShot(s, t, shots[6].from, edge(7));
};
