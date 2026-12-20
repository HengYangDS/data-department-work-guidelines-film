/** Exercise this film's composition on the installed engine's headless runtime: the engine composes the modules under
 * picture/film/ over its library, and the film's modules render on it. Every authored scene against both scripts,
 * speech over a picture, the camera and the label breaks. The engine's own tools are tested in filmkit. */
import test from "node:test";
import assert from "node:assert/strict";

import { engineModule } from "../engine.mjs";
import {
  authoredTimeline,
  emptySpeech,
  openComposition,
  registerFilmHooks,
  scenesThatPaint,
} from "./page.mjs";

const { canvasStandIn } = await import(
  engineModule("picture/headless-composition.mjs")
);

// Five test sites below quote the 1.3.1 edition's sentences and its picture's labels, seven expectations once the
// per-edition loops expand. The December edition replaced those words; its picture work re-derives them (the Change
// adopt-the-december-edition leaves the picture's findings and their tests to the Change that follows it). The sites
// are skipped, never dropped, so each is re-derived from the edition's own text rather than forgotten.

for (const code of ["zh", "en"]) {
  test(`${code} composition paints every authored scene from its own spoken cues`, async () => {
    const film = await authoredTimeline(code);
    const composition = openComposition(code, film);
    assert.equal(scenesThatPaint(composition, film).size, film.segments.length);
    assert.ok(
      composition
        .render(film.duration - 1)
        .texts.some((v) => v.text === "Yang HENG"),
    );
  });
}

for (const code of ["zh", "en"]) {
  test(`${code} speech never plays over an empty picture`, async () => {
    const film = await authoredTimeline(code);
    assert.deepEqual(emptySpeech(openComposition(code, film), film), []);
  });
}

/* The film's modules stand in the render page: its timeline on the window, its canvas and film element in the
 * document, and the resolve hooks the engine's `openModules` registers. */
async function withFilmModules(film, load) {
  const ctx = canvasStandIn(() => {});
  const elements = {
    picture: { getContext: () => ctx },
    film: { dataset: { width: "1920" } },
  };
  globalThis.window = { FILM: film };
  globalThis.document = { getElementById: (id) => elements[id] };
  const hooks = registerFilmHooks();
  try {
    return await load();
  } finally {
    hooks.deregister();
  }
}

test("every scene stands still under the film's camera, and the ground is a colour", async () => {
  const film = await authoredTimeline("zh");
  const { cameraOf, P } = await withFilmModules(film, async () => ({
    ...(await import("filmkit/framing/camera.js")),
    ...(await import("film/palette.js")),
  }));
  for (const segment of film.segments) {
    const camera = cameraOf(segment, (segment.start + segment.end) / 2);
    assert.equal(camera.k, 1, segment.id);
    assert.ok(
      [camera.ox, camera.oy, camera.ax, camera.ay].every(Number.isFinite),
      segment.id,
    );
  }
  assert.match(P.ground, /^#[0-9A-F]{6}$/i);
});

test("a Chinese name breaks only after a list or clause mark, and keeps every character", async () => {
  const { wrapName } = await withFilmModules(
    await authoredTimeline("zh"),
    () => import("film/naming/names.js"),
  );
  const joint = /[、，。；：,]$/u;
  for (const [v, width] of [
    ["生产环境、共享资产，或者风控、监管报送这类关键管理链条", 480],
    ["上报、交人接管或停下", 230],
  ]) {
    const lines = wrapName(v, width, 26);
    assert.equal(lines.join(""), v, lines.join("|"));
    assert.ok(lines.length > 1, v);
    for (const line of lines.slice(0, -1))
      assert.match(line, joint, `${v} broke after ${line}`);
  }
  // Where its lines fit and keep the wrapping rule (names.js), a clause mark ends a line before a list mark does;
  // where they break it, the setting at the marks that keeps it stands: at 400 px the clause mark's first line would
  // span 0.56 of the second (9.5 em, its mark hung, against 17), under the four fifths the gate holds a line to, so
  // the break moves to the next list mark and the name keeps three lines. The two widths below straddle that edge:
  // the narrow one is cut by the rule, the wide one fits in two lines, so the pair shows the rule decides the cut.
  const vault = "生产环境、共享资产，或者风控、监管报送这类关键管理链条";
  assert.deepEqual(wrapName(vault, 400, 26), [
    "生产环境、共享资产，",
    "或者风控、",
    "监管报送这类关键管理链条",
  ]);
  assert.deepEqual(wrapName(vault, 440, 26), [
    "生产环境、共享资产，或者风控、",
    "监管报送这类关键管理链条",
  ]);
  // A name with no mark breaks between characters, so a label whose break would split a word is authored as its lines.
  const plain = wrapName("证据要对得上当前的版本", 230, 26);
  assert.equal(plain.join(""), "证据要对得上当前的版本");
  assert.ok(
    plain.every((line) => line.length <= 9),
    plain.join("|"),
  );
});

test.skip("a label whose words hold no joint stands whole or is authored as its lines", async () => {
  const film = await authoredTimeline("zh"),
    texts = new Set(),
    composition = openComposition("zh", film);
  // Each label is named late in its stage, so the whole segment is read rather than a sample of it.
  for (const segment of film.segments.filter((v) =>
    ["09", "21"].includes(v.id),
  ))
    for (let t = segment.voice_start; t < segment.voice_end; t += 0.5)
      for (const v of composition.render(t).texts) texts.add(v.text);
  // 09's model signal stands whole on one line, so its modifier never leaves its noun; 21's check is authored as its
  // lines.
  for (const line of ["看起来有效的模型信号", "跑完对得上说法的核验"])
    assert.ok(texts.has(line), `missing line ${line}`);
  for (const v of texts)
    assert.ok(!/^的/u.test(v), `a line begins with 的: ${v}`);
});

for (const [code, law, owner, decision] of [
  ["zh", "法律、", "这件事的决策负责人", "明确决定"],
  ["en", "Law,", "The decision owner", "explicitly decides"],
]) {
  test.skip(`${code} order of authority to act ranks the owner's decision, never the owner`, async () => {
    const film = await authoredTimeline(code),
      composition = openComposition(code, film),
      segment = film.segments.find((v) => v.id === "03");
    let ranked = 0;
    for (let t = segment.voice_start; t < segment.end; t += 0.25) {
      const texts = composition
        .render(t)
        .texts.filter((v) => v.scene && v.alpha > 0.35);
      const name = texts.find((v) => v.text === law);
      if (!name) continue;
      // A rank's name stands at the size of the first rank's, so the owner alone is never set at that size.
      assert.ok(
        !texts.some((v) => v.size === name.size && v.text === owner),
        `${owner} stands as a rank at ${t.toFixed(2)}`,
      );
      if (texts.some((v) => v.size === name.size && v.text.includes(decision)))
        ranked++;
    }
    assert.ok(ranked > 0, "the decision never stands as a rank");
  });
}

test.skip("English keeps the two refusals of 17 on one table until missing evidence is named", async () => {
  const film = await authoredTimeline("en"),
    composition = openComposition("en", film),
    segment = film.segments.find((v) => v.id === "17");
  const at = (word) => segment.words.find((v) => v.text === word).start;
  const reached = ["A passing test", "An Agent reports completion"];
  const standing = (t, alpha) =>
    reached.filter((name) =>
      composition
        .render(t)
        .texts.some((v) => v.scene && v.text === name && v.alpha > alpha),
    );
  // The first refusal still stands while the Agent's report is said, and both as the claim begins to narrow.
  assert.deepEqual(
    standing(at("Agent") + 0.5, 0.2).slice(0, 1),
    reached.slice(0, 1),
  );
  assert.deepEqual(standing(at("When") - 0.3, 0.5), reached);
});

test.skip("English grows the table of 17's refusals about the content centre", async () => {
  const film = await authoredTimeline("en"),
    composition = openComposition("en", film),
    segment = film.segments.find((v) => v.id === "17");
  const at = (word) => segment.words.find((v) => v.text === word).start;
  const reached = ["A passing test", "An Agent reports completion"];
  // As each refusal arrives, the names standing in the table stay within the reviewers' 12% balance limit of the
  // content centre (960, 510), so the table never opens high and fills downwards.
  for (const t of [at("prove") + 0.6, at("Agent") + 0.6, at("When") - 0.3]) {
    const boxes = composition
      .render(t)
      .texts.filter((v) => v.scene && reached.includes(v.text) && v.alpha > 0.2)
      .map((v) => v.bounds);
    const top = Math.min(...boxes.map((b) => b[1])),
      bottom = Math.max(...boxes.map((b) => b[3]));
    assert.ok(
      Math.abs((top + bottom) / 2 - 510) / 1080 <= 0.12,
      `${t.toFixed(2)} s: names span ${top}-${bottom}`,
    );
  }
});

for (const code of ["zh", "en"]) {
  test.skip(`${code} keeps 06's case standing below the grid until the inference begins`, async () => {
    const film = await authoredTimeline(code),
      composition = openComposition(code, film),
      segment = film.segments.find((v) => v.id === "06");
    // The start of a phrase's first word at or after `from`: a run of Han characters in Chinese, a word in English.
    const at = (phrase, from = 0) => {
      const units = code === "zh" ? [...phrase] : phrase.split(" ");
      const index = segment.words.findIndex(
        (w, i) =>
          w.start >= from &&
          units.every(
            (unit, k) =>
              segment.words[i + k]?.text.replace(/[^\p{L}]/gu, "") === unit,
          ),
      );
      return segment.words[index].start;
    };
    const hypothesis = at(
        code === "zh" ? "供应商发布晚了" : "Late publication",
      ),
      onTime = at(code === "zh" ? "准时" : "on time", hypothesis),
      startedLate = at(
        code === "zh" ? "启动得晚" : "job started late",
        hypothesis,
      ),
      inference = at(code === "zh" ? "问题就可能" : "scheduling", hypothesis);
    // What 06 paints at t that is lit: its texts and its strokes and fills off the ground, within the content band.
    const lit = (t) => {
      const points = [];
      const layout = composition.render(t, (paint) => {
        if (paint.scene !== "06" || paint.kind === "text" || paint.alpha <= 0.2)
          return;
        if (
          paint.color.toLowerCase() === composition.palette.ground.toLowerCase()
        )
          return;
        for (const sub of paint.subs)
          for (const [x, y] of sub)
            if (y >= 120 && y <= 900) points.push([x, y]);
      });
      const texts = layout.texts.filter(
        (v) =>
          v.scene === "06" &&
          v.role !== "marker" &&
          v.alpha > 0.2 &&
          v.bounds[1] >= 110 &&
          v.bounds[3] <= 905,
      );
      for (const v of texts)
        points.push([v.bounds[0], v.bounds[1]], [v.bounds[2], v.bounds[3]]);
      return { points, texts };
    };
    // While the hypothesis, the premise and the inference are said, and across the cut that clears the case, the lit
    // picture stands within the reviewers' 12% balance limit of the content centre (960, 510) and covers at least a
    // tenth of the content band, and no two of its texts overlap: the grid's first row never stands alone over an
    // empty band.
    for (const t of [
      hypothesis + 1,
      onTime + 0.6,
      startedLate + 0.4,
      inference + 0.1,
      inference + 0.3,
      inference + 1,
    ]) {
      const { points, texts } = lit(t);
      const x0 = Math.min(...points.map((v) => v[0])),
        x1 = Math.max(...points.map((v) => v[0])),
        y0 = Math.min(...points.map((v) => v[1])),
        y1 = Math.max(...points.map((v) => v[1]));
      const off = Math.abs((y0 + y1) / 2 - 510) / 1080,
        cover = ((x1 - x0) * (y1 - y0)) / (1920 * 780);
      assert.ok(
        off <= 0.12 && cover >= 0.1,
        `${t.toFixed(2)} s: lit ${y0}-${y1}, cover ${cover.toFixed(3)}`,
      );
      for (const [i, a] of texts.entries())
        for (const b of texts.slice(i + 1))
          assert.ok(
            a.bounds[2] <= b.bounds[0] ||
              b.bounds[2] <= a.bounds[0] ||
              a.bounds[3] <= b.bounds[1] ||
              b.bounds[3] <= a.bounds[1],
            `${t.toFixed(2)} s: "${a.text}" overlaps "${b.text}"`,
          );
    }
    // The inference's premise is shown on the case as it is said: the hour that was on time, then the late start.
    const shows = (t, name) => lit(t).texts.some((v) => v.text === name);
    assert.ok(
      shows(onTime + 0.4, code === "zh" ? "准时" : "On time"),
      "the on-time hour is named as it is said",
    );
    assert.ok(
      shows(startedLate + 0.4, code === "zh" ? "启动得晚" : "Job started late"),
      "the late start is named as it is said",
    );
  });
}
