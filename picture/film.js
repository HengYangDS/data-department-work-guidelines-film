/* Generated from picture/film/ by npm run compose: edit the modules, not this file. */
"use strict";

// picture/film/layout.js
var SCREEN = Object.freeze({ w: 1920, h: 1080 });
var box = (w, h) => ({ w, h });
var refuse = (what, value, known) => {
  if (!known.includes(value))
    throw Error(`layout: ${what} ${JSON.stringify(value)} is not one of ${known.join(", ")}`);
};
function row(cells, { gap = 0, pitch = null, align = "top" } = {}) {
  refuse("row align", align, ["top", "middle", "bottom"]);
  const h = Math.max(0, ...cells.map((c) => c.h)), widest17 = Math.max(0, ...cells.map((c) => c.w));
  if (pitch !== null && (gap || pitch < widest17))
    throw Error(`layout: a row's pitch ${pitch} takes no gap and holds its widest cell, ${widest17}`);
  let x = 0;
  const placed = cells.map((c, i) => {
    const y = align === "middle" ? (h - c.h) / 2 : align === "bottom" ? h - c.h : 0;
    const cell = { ...c, x: pitch === null ? x : widest17 / 2 + i * pitch - c.w / 2, y };
    x += c.w + gap;
    return cell;
  });
  const w = pitch === null ? x - gap : widest17 + (cells.length - 1) * pitch;
  return { w: Math.max(0, w), h, cells: placed };
}
function column(cells, { gap = 0, align = "left" } = {}) {
  refuse("column align", align, ["left", "center", "right"]);
  const gaps = Array.isArray(gap) ? gap : cells.slice(1).map(() => gap);
  if (gaps.length !== Math.max(0, cells.length - 1))
    throw Error(
      `layout: a column of ${cells.length} cells takes ${cells.length - 1} gaps, not ${gaps.length}`
    );
  const w = Math.max(0, ...cells.map((c) => c.w));
  let y = 0;
  const placed = cells.map((c, i) => {
    const x = align === "center" ? (w - c.w) / 2 : align === "right" ? w - c.w : 0;
    const cell = { ...c, x, y };
    y += c.h + (gaps[i] ?? 0);
    return cell;
  });
  return { w, h: y, cells: placed };
}
var moved = (cell, dx, dy) => {
  const x = cell.x + dx, y = cell.y + dy;
  return cell.cells ? { ...cell, x, y, cells: cell.cells.map((c) => moved(c, x, y)) } : { ...cell, x, y };
};
function place(group, { x = null, y = null, centerX = null, centerY = null } = {}) {
  const at2 = centerX === null ? x ?? 0 : centerX - group.w / 2;
  const down = centerY === null ? y ?? 0 : centerY - group.h / 2;
  return { ...group, x: at2, y: down, cells: group.cells.map((c) => moved(c, at2, down)) };
}
var STAGE_MIDDLE = 510;
var boxAt = (x, y, w = 0, h = 0) => ({ x, y, w, h });
function attach(anchor2, cell, { side = "below", gap = 0, align = "center" } = {}) {
  refuse("attach side", side, ["above", "below", "left", "right"]);
  refuse("attach align", align, ["start", "center", "end"]);
  const along2 = (from, room, size) => align === "start" ? from : align === "end" ? from + room - size : from + (room - size) / 2;
  if (side === "above" || side === "below")
    return {
      ...cell,
      x: along2(anchor2.x, anchor2.w, cell.w),
      y: side === "above" ? anchor2.y - gap - cell.h : anchor2.y + anchor2.h + gap
    };
  return {
    ...cell,
    x: side === "left" ? anchor2.x - gap - cell.w : anchor2.x + anchor2.w + gap,
    y: along2(anchor2.y, anchor2.h, cell.h)
  };
}

// picture/film/canvas.js
var canvas = document.getElementById("picture");
var ctx = canvas.getContext("2d", { alpha: false });
var resolution = Number(document.getElementById("film").dataset.width) / SCREEN.w;
var layout = { texts: [], scene: null };
var sceneFade = 1;
var wordFade = 1;
var measuring = false;
function setDrawing(next) {
  if ("ctx" in next) ctx = next.ctx;
  if ("layout" in next) layout = next.layout;
  if ("sceneFade" in next) sceneFade = next.sceneFade;
  if ("wordFade" in next) wordFade = next.wordFade;
  if ("measuring" in next) measuring = next.measuring;
}

// picture/film/scenes/registry.js
var scenes = {};

// picture/film/timeline.js
var film = window.FILM;
var en = film.edition === "en";
var L = (zh, english) => en ? english : zh;

// picture/film/timing/easing.js
var clamp = (q) => Math.max(0, Math.min(1, q));
var mix = (a, b, q) => a + (b - a) * q;
var ease = (q) => {
  q = clamp(q);
  return q * q * (3 - 2 * q);
};
var ramp = (t, start, duration = 0.7) => ease((t - start) / duration);

// picture/film/timing/cues.js
var units = (v) => v.replace(/[^\p{L}\p{N}]/gu, "").toLowerCase();
var phraseEnd = /* @__PURE__ */ new Map();
var cueCache = /* @__PURE__ */ new WeakMap();
var clauseCache = /* @__PURE__ */ new WeakMap();
function clauseEnds(s) {
  if (!clauseCache.has(s)) {
    const ends = [];
    let n = 0;
    for (const ch of s.spoken_text ?? s.text) {
      if (/[\p{L}\p{N}]/u.test(ch)) n += units(ch).length;
      else if (/[，。；：！？,.;:!?—]/u.test(ch)) ends.push(n);
    }
    clauseCache.set(s, ends);
  }
  return clauseCache.get(s);
}
var clauseStartCache = /* @__PURE__ */ new WeakMap();
function clauseStart(at2) {
  const s = film.segments.find(
    (v) => v.words.length && v.words[0].start - 0.5 <= at2 && at2 <= v.words.at(-1).end + 0.5
  );
  if (!s) return -Infinity;
  if (!clauseStartCache.has(s)) {
    const ends = clauseEnds(s), starts = [];
    let before = 0, previous = 0;
    s.words.forEach((w, k) => {
      if (!k || ends.some((e) => e > previous && e <= before)) starts.push(w.start);
      previous = before;
      before += units(w.text).length;
    });
    clauseStartCache.set(s, starts);
  }
  let start = -Infinity;
  for (const v of clauseStartCache.get(s)) {
    if (v <= at2 + 0.2) start = v;
    else break;
  }
  return start;
}
function cue(s, zh, english, { last = false, end = false } = {}) {
  let memo = cueCache.get(s);
  if (!memo) cueCache.set(s, memo = /* @__PURE__ */ new Map());
  const key = `${zh}:${english}:${last}:${end}`;
  if (memo.has(key)) return memo.get(key);
  const target = units(L(zh, english));
  const spoken2 = s.words.map((w) => units(w.text)).join("");
  const index = last ? spoken2.lastIndexOf(target) : spoken2.indexOf(target);
  if (index < 0 || !target) throw Error(`Missing spoken cue ${key}`);
  const clause = clauseEnds(s).find((n) => n >= index + target.length) ?? spoken2.length;
  let cursor = 0, first = null, close = null, said = null;
  for (const w of s.words) {
    const n = units(w.text).length;
    if (first === null && cursor + n > index) first = w.start;
    if (close === null && cursor + n >= index + target.length) close = w.end;
    if (cursor + n >= clause) {
      said = w.end;
      break;
    }
    cursor += n;
  }
  if (first === null || close === null) throw Error(`Unresolved spoken cue ${key}`);
  phraseEnd.set(
    first,
    Math.max(phraseEnd.get(first) ?? 0, Math.min(said ?? close, first + 4.5), close)
  );
  const value = end ? close : first;
  memo.set(key, value);
  return value;
}

// picture/film/timing/pauses.js
var RECEDE = 0.6;
var thoughtJoins = (() => {
  const joins = [];
  let previous = null;
  for (const s of film.segments) {
    let k = 0;
    for (const group of s.utterance_groups) {
      const need = units(group).length, first = k;
      let n = 0;
      while (k < s.words.length && n < need) n += units(s.words[k++].text).length;
      if (previous !== null) joins.push([previous, s.words[first].start]);
      previous = s.words[k - 1].end;
    }
  }
  return joins;
})();
var pauseHold = (at2, lasting = RECEDE) => {
  for (const [end, next] of thoughtJoins) if (at2 + lasting > end && at2 < next) return next;
  return at2;
};
var thoughtStart = (at2) => {
  let start = -Infinity;
  for (const [, next] of thoughtJoins) {
    if (next > at2 + 0.2) break;
    start = next;
  }
  return start;
};
var thoughtEnd = (at2) => {
  for (const [end] of thoughtJoins) if (end >= at2) return end;
  return Infinity;
};
var HOLD = 0.05;
var SETTLE = 0.45;
var covered = (x) => x ** 3 - x ** 4 / 2;
var easings = (() => {
  const joins = thoughtJoins.map(([end, next]) => {
    const middle = (end + next) / 2;
    return { rest: Math.min(end + HOLD, middle), resume: Math.max(next - HOLD, middle) };
  });
  joins.forEach((j, k) => {
    j.down = Math.min(SETTLE, k ? (j.rest - joins[k - 1].resume) / 2 : j.rest);
    j.up = Math.min(SETTLE, k + 1 < joins.length ? (joins[k + 1].rest - j.resume) / 2 : SETTLE);
  });
  let taken = 0;
  for (const j of joins) {
    j.before = taken;
    taken += j.down / 2 + (j.resume - j.rest) + j.up / 2;
  }
  return joins;
})();
var voiceTime = (t) => {
  let lo = 0, hi = easings.length;
  while (lo < hi) {
    const mid = lo + hi >> 1;
    if (easings[mid].rest - easings[mid].down <= t) lo = mid + 1;
    else hi = mid;
  }
  if (!lo) return t;
  const { rest, resume, down, up, before } = easings[lo - 1];
  if (t < rest) return t - before - down * covered((t - rest + down) / down);
  if (t < resume) return t - before - down / 2 - (t - rest);
  if (t < resume + up) {
    const x = (t - resume) / up;
    return t - before - down / 2 - (resume - rest) - up * (x - covered(x));
  }
  return t - before - down / 2 - (resume - rest) - up / 2;
};
var pausedAt = easings.map(({ rest }) => voiceTime(rest));

// picture/film/framing/camera.js
var CAMERA = {
  push: ["01", "03", "05", "07", "13", "17", "21", "24", "27", "29"],
  reveal: ["02", "04", "09", "12", "14", "18", "22", "26", "28"],
  drift: ["10", "11", "15", "16", "19", "20", "23", "25", "30"]
};
var FUSED_STILL = new Set(Array.from({ length: 29 }, (_, i) => String(i + 1).padStart(2, "0")));
var STILL = Object.freeze({ k: 1, ox: 960, oy: 500, ax: 960, ay: 500 });
function cameraOf(s, t, amount = scenes[s.id]?.push ?? 0.02) {
  if (FUSED_STILL.has(s.id)) return { ...STILL };
  const cx = film.segments.indexOf(s) % 2 ? 840 : 1080, cy = 500;
  const from = voiceTime(s.start), q = ease(clamp((voiceTime(t) - from) / Math.max(1, voiceTime(s.end) - from)));
  if (CAMERA.drift.includes(s.id))
    return { k: 1 + amount * 0.5, ox: 960 + mix(-12, 12, q), oy: cy, ax: 960, ay: cy };
  const k = CAMERA.reveal.includes(s.id) ? 1 + amount * (1 - q) : CAMERA.push.includes(s.id) ? 1 + amount * q : 1;
  return { k, ox: cx, oy: cy, ax: cx, ay: cy };
}
function push(s, t) {
  const c = cameraOf(s, t);
  ctx.translate(c.ox, c.oy);
  ctx.scale(c.k, c.k);
  ctx.translate(-c.ax, -c.ay);
}

// picture/film/palette.js
var P = {
  ground: "#0F1519",
  row: "#1E2932",
  line: "#63758B",
  ink: "#ECE8DF",
  muted: "#9BA8B1",
  evidence: "#79B1D1",
  authority: "#C2A668",
  unknown: "#C9785C"
};
var LABEL = 26;
var TYPE = 1.12;

// picture/film/drawing/colour.js
var groundLuminance = /* @__PURE__ */ (() => {
  const lin = (c) => {
    c /= 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return (rgb) => 0.2126 * lin(rgb[0]) + 0.7152 * lin(rgb[1]) + 0.0722 * lin(rgb[2]);
})();
var rgbOf = (v) => /^#[0-9a-f]{6}$/i.test(v ?? "") ? [1, 3, 5].map((i) => parseInt(v.slice(i, i + 2), 16)) : null;
var GROUND = rgbOf(P.ground);
function contrastOf(color, alpha) {
  const rgb = rgbOf(color);
  if (!rgb) return 1;
  const mixed = rgb.map((v, i) => alpha * v + (1 - alpha) * GROUND[i]);
  return (groundLuminance(mixed) + 0.05) / (groundLuminance(GROUND) + 0.05);
}
function legibleAt(color, ratio) {
  let lo = 0, hi = 1;
  for (let i = 0; i < 40; i++) {
    const m = (lo + hi) / 2;
    if (contrastOf(color, m) >= ratio) hi = m;
    else lo = m;
  }
  return Math.ceil(hi * 100 - 1e-9) / 100;
}
function luma(color) {
  const [r, g, b] = rgbOf(color);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
var toneShare = (color) => (luma(color) - luma(P.ground)) / (luma(P.ink) - luma(P.ground));
function blend(a, b, q) {
  const rgb = (v) => [1, 3, 5].map((i) => parseInt(v.slice(i, i + 2), 16));
  const [x, y] = [rgb(a), rgb(b)];
  return "#" + x.map(
    (c, i) => Math.round(mix(c, y[i], clamp(q))).toString(16).padStart(2, "0")
  ).join("");
}

// picture/film/framing/measuring.js
function measuringContext() {
  let m = [1, 0, 0, 1, 0, 0], path2 = [], last = [0, 0];
  const stack = [], marks = { strong: null, seen: null };
  const keys = [
    "globalAlpha",
    "strokeStyle",
    "fillStyle",
    "lineWidth",
    "lineCap",
    "lineJoin",
    "font",
    "textAlign",
    "textBaseline",
    "letterSpacing"
  ];
  const tx = (x, y) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
  const by = (b) => {
    const a = m;
    m = [
      a[0] * b[0] + a[2] * b[1],
      a[1] * b[0] + a[3] * b[1],
      a[0] * b[2] + a[2] * b[3],
      a[1] * b[2] + a[3] * b[3],
      a[0] * b[4] + a[2] * b[5] + a[4],
      a[1] * b[4] + a[3] * b[5] + a[5]
    ];
  };
  const add = (key, [x, y]) => {
    const e = marks[key] ?? (marks[key] = [x, y, x, y]);
    e[0] = Math.min(e[0], x);
    e[1] = Math.min(e[1], y);
    e[2] = Math.max(e[2], x);
    e[3] = Math.max(e[3], y);
  };
  const sizeOf = () => Number(/(\d+(?:\.\d+)?)px/.exec(meter.font)?.[1] ?? 30);
  const widthOf2 = (v) => [...v].reduce(
    (w, ch) => w + (/[\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]/u.test(ch) ? 1.02 : /[A-Z]/.test(ch) ? 0.72 : 0.6),
    0
  ) * sizeOf();
  function paint(color, points) {
    if (meter.globalAlpha <= 0.15) return;
    const strong = contrastOf(color, meter.globalAlpha) >= 3;
    for (const point of points) {
      add("seen", point);
      if (strong) add("strong", point);
    }
  }
  function arcPoints(x, y, rx, ry, a0, a1) {
    const n = Math.max(4, Math.ceil(Math.abs(a1 - a0) / (Math.PI / 12)));
    for (let i = 0; i <= n; i++) {
      const a = a0 + (a1 - a0) * i / n;
      path2.push(tx(x + rx * Math.cos(a), y + ry * Math.sin(a)));
    }
    last = [x + rx * Math.cos(a1), y + ry * Math.sin(a1)];
  }
  const meter = {
    marks,
    globalAlpha: 1,
    strokeStyle: "#000000",
    fillStyle: "#000000",
    lineWidth: 1,
    lineCap: "butt",
    lineJoin: "miter",
    font: "30px DDWG",
    textAlign: "left",
    textBaseline: "middle",
    letterSpacing: "0px",
    save() {
      stack.push([m, keys.map((k) => meter[k])]);
    },
    restore() {
      const [saved, values] = stack.pop();
      m = saved;
      keys.forEach((k, i) => {
        meter[k] = values[i];
      });
    },
    setTransform(a, b, c, d, e, f) {
      m = [a, b, c, d, e, f];
    },
    getTransform() {
      return { a: m[0], b: m[1], c: m[2], d: m[3], e: m[4], f: m[5] };
    },
    translate(x, y) {
      by([1, 0, 0, 1, x, y]);
    },
    scale(x, y) {
      by([x, 0, 0, y, 0, 0]);
    },
    setLineDash() {
    },
    fillRect() {
    },
    beginPath() {
      path2 = [];
    },
    closePath() {
    },
    moveTo(x, y) {
      path2.push(tx(x, y));
      last = [x, y];
    },
    lineTo(x, y) {
      path2.push(tx(x, y));
      last = [x, y];
    },
    arc(x, y, r, a0, a1) {
      arcPoints(x, y, r, r, a0, a1);
    },
    ellipse(x, y, rx, ry, rotation, a0, a1) {
      arcPoints(x, y, rx, ry, a0, a1);
    },
    quadraticCurveTo(cx, cy, x, y) {
      const [x0, y0] = last;
      for (let i = 1; i <= 8; i++) {
        const q = i / 8, u = 1 - q;
        path2.push(
          tx(u * u * x0 + 2 * u * q * cx + q * q * x, u * u * y0 + 2 * u * q * cy + q * q * y)
        );
      }
      last = [x, y];
    },
    roundRect(x, y, w, h) {
      path2.push(tx(x, y), tx(x + w, y), tx(x + w, y + h), tx(x, y + h));
      last = [x, y];
    },
    stroke() {
      paint(meter.strokeStyle, path2);
    },
    fill() {
      paint(meter.fillStyle, path2);
    },
    measureText(v) {
      const size = sizeOf(), width = widthOf2(v), left = meter.textAlign === "center" ? width / 2 : meter.textAlign === "right" ? width : 0;
      const ascent = meter.textBaseline === "top" ? 0 : meter.textBaseline === "middle" ? size * 0.52 : size * 0.8;
      const descent = meter.textBaseline === "top" ? size * 1.05 : meter.textBaseline === "middle" ? size * 0.52 : size * 0.22;
      return {
        width,
        actualBoundingBoxLeft: left,
        actualBoundingBoxRight: width - left,
        actualBoundingBoxAscent: ascent,
        actualBoundingBoxDescent: descent
      };
    },
    fillText(v, x, y) {
      const b = meter.measureText(v);
      paint(meter.fillStyle, [
        tx(x - b.actualBoundingBoxLeft, y - b.actualBoundingBoxAscent),
        tx(x + b.actualBoundingBoxRight, y + b.actualBoundingBoxDescent)
      ]);
    }
  };
  return meter;
}

// picture/film/framing/screen.js
var CUT_LAG = 0.6;
var continues = (i) => i > 0 && film.segments[i - 1].chapter === film.segments[i].chapter;
var firstTexts = /* @__PURE__ */ new Map();
function firstTextOf(s) {
  if (firstTexts.has(s.id)) return firstTexts.get(s.id);
  const saved = {
    ctx,
    layout,
    sceneFade,
    wordFade,
    scene: window.__sceneId,
    measuring
  };
  const meter = measuringContext();
  let found = Infinity;
  setDrawing({ measuring: true, ctx: meter });
  try {
    for (let t = s.voice_start - 0.3; t <= s.voice_start + CUT_LAG + 0.2; t += 1 / 60) {
      setDrawing({
        layout: { texts: [], scene: s.id },
        sceneFade: 1,
        wordFade: 1
      });
      meter.setTransform(1, 0, 0, 1, 0, 0);
      meter.save();
      push(s, t);
      scenes[s.id](s, t);
      meter.restore();
      if (layout.texts.some((v) => contrastOf(v.color, v.alpha) >= 4.5)) {
        found = t;
        break;
      }
    }
  } finally {
    setDrawing(saved);
    window.__sceneId = saved.scene;
  }
  firstTexts.set(s.id, found);
  return found;
}
var cutAt = (v) => {
  const voice = Math.max(v.start, v.voice_start, v.words?.[0]?.start ?? -Infinity);
  return scenes[v.id]?.carries ? voice : Math.min(voice + CUT_LAG, Math.max(voice, firstTextOf(v)));
};
var visualStart = (i) => continues(i) ? cutAt(film.segments[i]) : film.segments[i].start;
function onScreen(t) {
  const index = Math.max(
    0,
    film.segments.findLastIndex((v) => v.start <= t)
  );
  const s = film.segments[index];
  const next = film.segments[index + 1], prev = film.segments[index - 1];
  let shown = index;
  while (shown > 0 && continues(shown) && t < visualStart(shown)) shown--;
  if (next && continues(index + 1) && t >= visualStart(index + 1)) shown = index + 1;
  const fadeIn = index === 0 || prev && prev.chapter === s.chapter ? 1 : ramp(t, s.start, 0.6);
  const fadeOut = next && next.chapter === s.chapter ? 1 : 1 - ramp(t, s.end - 0.5, 0.5);
  return { s, next, shown: film.segments[shown], keep: Math.min(fadeIn, fadeOut) };
}

// picture/film/timing/stages.js
var STAGE_CUT = 0.18;
var stageCuts = /* @__PURE__ */ new Map();
var declareCut = (at2) => {
  const id = layout.scene;
  if (id === null) return;
  const v = stageCuts.get(id) ?? /* @__PURE__ */ new Set();
  v.add(at2);
  stageCuts.set(id, v);
};
var stageOut = (t, word) => {
  declareCut(word + STAGE_CUT);
  return t < word + STAGE_CUT ? 1 : 0;
};
var stageIn = (t, word) => {
  declareCut(word + STAGE_CUT);
  return t < word + STAGE_CUT ? 0 : 1;
};

// picture/film/timing/pace.js
var GLIDE_PEAK = 420;
var GLIDE_MIN = 0.6;
var smoother = (q) => {
  q = clamp(q);
  return q * q * q * (q * (q * 6 - 15) + 10);
};
var glideTime = (d, min = GLIDE_MIN) => Math.max(min, 1.875 * Math.abs(d) / GLIDE_PEAK);
var glide = (t, start, d, min = GLIDE_MIN) => smoother((voiceTime(t) - voiceTime(start)) / glideTime(d, min));
var DRAW_PACE = 820;
var drawTime = (length, least = 0.4) => Math.max(least, 1.5 * Math.abs(length) / DRAW_PACE);
var drawnShare = (draw, length, extent = 1) => {
  const [start, time] = drawSpan(draw, length * extent), share = ease((voiceTime(draw.t) - start) / time);
  layout.draws?.push({
    scene: layout.scene,
    at: draw.at,
    share,
    pace: 1.5 * length * extent / time
  });
  return extent * share;
};
var LANDING = 0.15;
var landedShare = (draw, length, extent = 1) => {
  const [start, time] = drawSpan(draw, length * extent), landing = Math.min(LANDING, time);
  return ease((voiceTime(draw.t) - start - (time - landing)) / landing);
};
var WHOLE_BY = 0.3;
var drawSpan = (draw, length) => {
  const v = voiceTime(draw.at), time = drawTime(length, draw.least ?? 0.4), by = voiceTime(thoughtEnd(draw.at) - WHOLE_BY) - time;
  if (by >= v) return [v, time];
  const cuts = [...stageCuts.get(layout.scene) ?? []].filter((c) => c <= draw.at + 1e-6), from = (word) => Math.min(v, Math.max(by, voiceTime(Math.max(word, ...cuts)))), rest = voiceTime(thoughtEnd(draw.at) + HOLD);
  let start = from(clauseStart(draw.at));
  if (start + time > rest) start = from(thoughtStart(draw.at));
  return [start, Math.max(1e-3, Math.min(time, rest - start))];
};

// picture/film/drawing/strokes.js
function font(size, bold, sample) {
  const latin = !/[一-鿿]/u.test(sample);
  return `${bold ? "700 " : ""}${size}px ${latin ? bold ? "DDWGLatinBold" : "DDWGLatin" : bold ? "DDWGBold" : "DDWG"}`;
}
var labelSize = (size) => size * TYPE;
var typeset = (v) => v.replaceAll("'", "’");
function measure(v, size = LABEL, bold = false, role = "label") {
  v = typeset(v);
  ctx.save();
  ctx.font = font(role === "label" ? labelSize(size) : size, bold, v);
  const w = ctx.measureText(v).width;
  ctx.restore();
  return w;
}
function text(v, x, y, size = LABEL, {
  color = P.ink,
  alpha = 1,
  align = "left",
  bold = false,
  baseline = "middle",
  role = "label",
  tracking = 0,
  group = null,
  whole = null,
  set = null
} = {}) {
  if (alpha < 0.015 || !v) return null;
  v = typeset(v);
  whole = whole === null ? null : typeset(whole);
  ctx.save();
  ctx.globalAlpha = clamp(alpha) * wordFade;
  ctx.font = font(role === "label" ? labelSize(size) : size, bold, v);
  ctx.letterSpacing = `${tracking}px`;
  ctx.textAlign = align;
  ctx.textBaseline = baseline;
  ctx.fillStyle = color;
  ctx.fillText(v, x, y);
  const m = ctx.measureText(v), tr = ctx.getTransform();
  const box3 = [
    x - m.actualBoundingBoxLeft,
    y - m.actualBoundingBoxAscent,
    x + m.actualBoundingBoxRight,
    y + m.actualBoundingBoxDescent
  ];
  const toScreen = (px, py) => [
    (tr.a * px + tr.c * py + tr.e) / resolution,
    (tr.b * px + tr.d * py + tr.f) / resolution
  ];
  const [x0, y0] = toScreen(box3[0], box3[1]), [x1, y1] = toScreen(box3[2], box3[3]);
  ctx.restore();
  const record = {
    text: v,
    bounds: [Math.min(x0, x1), Math.min(y0, y1), Math.max(x0, x1), Math.max(y0, y1)],
    alpha: clamp(alpha) * wordFade,
    role,
    scene: layout.scene,
    color,
    group,
    whole: whole ?? v,
    placed: whole !== null,
    size,
    set
  };
  layout.texts.push(record);
  return record;
}
var STRUCTURE = /* @__PURE__ */ new Set([P.line, P.muted]);
function stroke(build, { color = P.line, width = 2, alpha = 1, dash = null, cap = "round" } = {}) {
  if (alpha < 0.01) return;
  const structure = STRUCTURE.has(color), a = structure ? 1 - (1 - clamp(alpha)) ** 2 : clamp(alpha);
  ctx.save();
  ctx.globalAlpha = a * sceneFade;
  ctx.strokeStyle = color;
  ctx.lineWidth = structure ? Math.max(2, width) : width;
  ctx.lineCap = cap;
  ctx.lineJoin = "round";
  if (dash) ctx.setLineDash(dash);
  ctx.beginPath();
  build();
  ctx.stroke();
  ctx.restore();
}
function fill(build, { color = P.row, alpha = 1 } = {}) {
  if (alpha < 0.01) return;
  ctx.save();
  ctx.globalAlpha = clamp(alpha) * sceneFade;
  ctx.fillStyle = color;
  ctx.beginPath();
  build();
  ctx.fill();
  ctx.restore();
}
var line = (x1, y1, x2, y2, o = {}) => stroke(() => {
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
}, o);
var dashed = (x1, y1, x2, y2, o = {}) => line(x1, y1, x2, y2, { dash: [8, 9], ...o });
function box2(x, y, w, h, { fill: f = null, stroke: s = null, width = 2, alpha = 1, radius = 8, dash = null } = {}) {
  if (f) fill(() => ctx.roundRect(x, y, w, h, radius), { color: f, alpha });
  if (s) stroke(() => ctx.roundRect(x, y, w, h, radius), { color: s, width, alpha, dash });
}
function dot(x, y, r, { color = P.evidence, alpha = 1, hollow = false, width = 2 } = {}) {
  if (hollow) stroke(() => ctx.arc(x, y, r, 0, Math.PI * 2), { color, alpha, width });
  else fill(() => ctx.arc(x, y, r, 0, Math.PI * 2), { color, alpha });
}
function path(points, { upto = 1, draw = null, ...o } = {}) {
  if (points.length < 2) return;
  if (draw) upto = drawnShare(draw, lengthOf(points), clamp(upto));
  if (upto <= 0) return;
  const drawn = upto >= 1 ? points : along(points, upto).kept;
  if (drawn.length < 2) return;
  stroke(() => drawn.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)), {
    width: 2.5,
    color: P.ink,
    ...o
  });
}
var lengthOf = (points) => points.slice(1).reduce((sum, pt, i) => sum + Math.hypot(pt[0] - points[i][0], pt[1] - points[i][1]), 0);
function along(points, q) {
  const lengths = points.slice(1).map((pt, i) => Math.hypot(pt[0] - points[i][0], pt[1] - points[i][1])), total = lengths.reduce((a, b) => a + b, 0);
  let left = clamp(q) * total;
  const kept2 = [points[0]];
  for (let i = 0; i < lengths.length; i++) {
    if (left >= lengths[i]) {
      kept2.push(points[i + 1]);
      left -= lengths[i];
      continue;
    }
    const f = lengths[i] ? left / lengths[i] : 0, a = points[i], b = points[i + 1];
    kept2.push([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]);
    break;
  }
  return { point: kept2.at(-1), kept: kept2 };
}

// picture/film/framing/captions.js
var CAPTION_JOIN = 0.5;
function caption(t) {
  const caps = film.captions;
  const joined = (a2, b) => a2 && b && b.start - a2.end < CAPTION_JOIN;
  let i = caps.findIndex((v) => v.start <= t && t < v.end);
  if (i < 0)
    i = caps.findIndex((v, k) => v.end <= t && t < caps[k + 1]?.start && joined(v, caps[k + 1]));
  if (i < 0) return;
  const c = caps[i];
  const a = (joined(caps[i - 1], c) ? 1 : ramp(t, c.start - 0.04, 0.12)) * (joined(c, caps[i + 1]) ? 1 : 1 - ramp(t, c.end - 0.1, 0.1));
  text((c.display_text ?? c.text).trim(), 960, 970, 26, {
    align: "center",
    color: P.ink,
    alpha: 0.94 * Math.max(a, 1e-3),
    role: "caption"
  });
}

// picture/film/drawing/levels.js
var LEGIBLE = 4.6;
var SECOND = legibleAt(P.muted, LEGIBLE);
var MUTED_SECOND = 0.83;
var mutedLevel = (a) => a < SECOND ? a * MUTED_SECOND / SECOND : mix(MUTED_SECOND, 1, (a - SECOND) / (1 - SECOND));
var MARK_LEVEL = Object.fromEntries(
  [P.authority, P.evidence, P.unknown].map((color) => [color, legibleAt(color, LEGIBLE)])
);
var restMark = (color, level = 0) => Math.max(level, MARK_LEVEL[color] ?? 0);

// picture/film/drawing/symbols.js
function check(x, y, s, { color = P.evidence, alpha = 1, upto = 1, draw = null, width = 3.5 } = {}) {
  path(
    [
      [x - s * 0.5, y],
      [x - s * 0.12, y + s * 0.38],
      [x + s * 0.55, y - s * 0.42]
    ],
    { color, alpha, upto, draw, width }
  );
}
function cross(x, y, s, { color = P.unknown, alpha = 1, width = 3.5 } = {}) {
  line(x - s / 2, y - s / 2, x + s / 2, y + s / 2, { color, alpha, width });
  line(x + s / 2, y - s / 2, x - s / 2, y + s / 2, { color, alpha, width });
  if (layout.crosses && alpha > 0) {
    const tr = ctx.getTransform(), at2 = (px, py) => [
      (tr.a * px + tr.c * py + tr.e) / resolution,
      (tr.b * px + tr.d * py + tr.f) / resolution
    ], [x0, y0] = at2(x - s / 2, y - s / 2), [x1, y1] = at2(x + s / 2, y + s / 2);
    layout.crosses.push({ box: [x0, y0, x1, y1], alpha: alpha * sceneFade, scene: layout.scene });
  }
}
function ring(x, y, r, {
  color = P.evidence,
  alpha = 1,
  width = 2,
  upto = 1,
  draw = null,
  start = -Math.PI / 2,
  dash = null
} = {}) {
  if (draw) upto = drawnShare(draw, 2 * Math.PI * r, clamp(upto));
  if (upto <= 0) return;
  stroke(() => ctx.ellipse(x, y, r, r, start, 0, Math.PI * 2 * clamp(upto)), {
    color,
    alpha,
    width,
    dash
  });
}
function pill(label, x, y, {
  alpha = 1,
  ink = null,
  color = P.ink,
  border = P.line,
  fillColor = P.row,
  size = LABEL,
  align = "center",
  padX = 18,
  h = null,
  bold = false,
  dash = null,
  dashed: dashed2 = null,
  group = null,
  role = "label"
} = {}) {
  if (alpha < 0.015) return null;
  const w = measure(label, size, bold, role) + padX * 2, height = h ?? size * TYPE + 22;
  const left = align === "center" ? x - w / 2 : align === "right" ? x - w : x;
  box2(left, y - height / 2, w, height, { fill: fillColor, alpha, radius: height / 2 });
  if (dashed2 === null)
    box2(left, y - height / 2, w, height, { stroke: border, alpha, radius: height / 2, dash });
  else {
    box2(left, y - height / 2, w, height, {
      stroke: border,
      alpha: alpha * (1 - clamp(dashed2)),
      radius: height / 2
    });
    box2(left, y - height / 2, w, height, {
      stroke: border,
      alpha: alpha * clamp(dashed2),
      radius: height / 2,
      dash: dash ?? [6, 6]
    });
  }
  text(label, left + w / 2, y + 1, size, {
    align: "center",
    color,
    alpha: ink ?? alpha,
    bold,
    group,
    role
  });
  return { left, right: left + w, top: y - height / 2, bottom: y + height / 2, width: w };
}

// picture/film/framing/chapters.js
var chapterOrder = film.chapters.map((c) => c.id);
var chapterNumber = (id) => String(chapterOrder.indexOf(id) + 1).padStart(2, "0");
var opensChapter = (s) => {
  const i = film.segments.indexOf(s);
  return i > 0 && film.segments[i - 1].chapter !== s.chapter;
};
var CARD_IN = 0.3;
var CARD_LEAD = 0.1;
var CARD_OUT = 0.35;
var CARD_STANDS = 0.6;
var AHEAD = 0.15;
var HEAD_INK = 0.8;
var opening = (s) => opensChapter(s) ? Math.max(
  s.start,
  Math.min(s.voice_start - 0.55, Math.max(s.voice_start - 0.75, s.start + CARD_STANDS))
) : s.start - 0.25;
var cardLeaves = (s) => opening(s) - AHEAD;
function chapterCard(s, t) {
  if (!opensChapter(s)) return;
  const shown = ramp(t, s.start - CARD_LEAD, CARD_IN) * (1 - ramp(t, cardLeaves(s), CARD_OUT));
  if (shown <= 0) return;
  const chapter = film.chapters.find((c) => c.id === s.chapter), number = chapterNumber(s.chapter);
  const size = en ? 54 : 60;
  ctx.save();
  ctx.font = font(24, false, `${number}  ${chapter.title}`);
  const prefix = ctx.measureText(`${number}  `).width;
  ctx.restore();
  const gap = prefix * size / 24, left = 960 - (gap + measure(chapter.title, size, false, "chapter")) / 2;
  text(number, left, 540, size, { color: P.evidence, alpha: shown, role: "chapter" });
  text(chapter.title, left + gap, 540, size, { color: P.ink, alpha: shown, role: "chapter" });
  line(900, 600, 1020, 600, { color: P.line, alpha: shown });
}
function illustrative(alpha) {
  if (alpha < 0.015 || measuring) return;
  ctx.save();
  ctx.setTransform(resolution, 0, 0, resolution, 0, 0);
  pill(L("示意", "Illustrative"), 1824, 74, {
    alpha,
    color: P.muted,
    border: P.line,
    size: 22 * TYPE,
    align: "right",
    padX: 14,
    h: 36,
    role: "marker"
  });
  ctx.restore();
}
function runningHead(s, t) {
  if (t < film.segments[0].voice_start) return;
  const first = film.segments.find((v) => v.chapter === s.chapter), next = film.segments[film.segments.indexOf(s) + 1];
  const enters = first === film.segments[0] ? ramp(t, first.voice_start, 0.6) : ramp(t, cardLeaves(first), CARD_OUT), leaves = next && next.chapter !== s.chapter ? ramp(t, s.end - 0.5, 0.5) : 0;
  const chapter = film.chapters.find((c) => c.id === s.chapter);
  text(`${chapterNumber(s.chapter)}  ${chapter.title}`, 96, 72, 24, {
    color: P.muted,
    alpha: HEAD_INK * enters * (1 - leaves),
    role: "chapter"
  });
}

// picture/film/framing/titles.js
var TITLE_DY = -107;
function titleSignature(alpha, signed = alpha, dy = TITLE_DY) {
  text("DDWG", 237, 300 + dy, 300, {
    bold: true,
    tracking: -4,
    alpha,
    baseline: "top",
    role: "title"
  });
  line(260, 652 + dy, 1624, 652 + dy, { color: P.line, width: 2, alpha });
  text(L("数据部门工作指南", "Data Department Work Guidelines"), 260, 724 + dy, en ? 42 : 50, {
    alpha,
    role: "title"
  });
  text("Yang HENG", 1624, 846 + dy, 34, { align: "right", alpha: signed, role: "title" });
}
function credits(t) {
  const start = film.duration - film.credits_duration;
  const a = ramp(t, start, 0.5);
  titleSignature(a, ramp(t, start + 0.2, 0.5), 0);
  text(L("旁白为合成语音", "Narration: synthetic voice"), 1624, 902, 24, {
    align: "right",
    color: P.muted,
    alpha: ramp(t, start + 0.1, 0.35),
    role: "title"
  });
}

// picture/film/case/weight.js
var WEIGHT = 4;

// picture/film/naming/lists.js
var listLevel = (t, ats2, i, until = Infinity) => {
  const last = ats2.at(-1), said = pauseHold(Math.max(last + 1.5, (phraseEnd.get(last) ?? last) + 0.3), 0.4);
  const cut = Math.min(
    ...[...stageCuts.get(layout.scene) ?? []].filter((c) => c > last && c < thoughtEnd(last))
  );
  const end = Math.min(thoughtEnd(last), cut);
  const done = Math.min(said, Math.max(last - 0.1, end - 0.45)), back = Math.min(0.4, Math.max(0.15, end - 0.05 - done));
  const dims = i + 1 < ats2.length && done - ats2[i + 1] > 0.6;
  const level = i + 1 < ats2.length ? mix(
    mix(1, SECOND, dims ? ramp(t, pauseHold(ats2[i + 1] - 0.15, 0.3), 0.3) : 0),
    1,
    ramp(t, done, back)
  ) : 1;
  return level * (1 - ramp(t, pauseHold(until, 0.4), 0.4));
};
function beats(t, x, y, r, ats2, { color = P.ink, alpha = 1, lit = 0 } = {}) {
  const flash = Math.max(
    0,
    ...ats2.map((at2) => {
      const p = clamp((t - at2 - 0.05) / 0.5);
      return p > 0 && p < 1 ? Math.sin(Math.PI * p) : 0;
    })
  );
  const level = Math.max(flash, lit);
  if (level > 0.02)
    ring(x, y, r, {
      color,
      alpha: alpha * restMark(color, 0.5) * level,
      width: Math.max(1, 3.5 * flash, lit > 0 ? 2 : 0)
    });
}
var building = (t, ats2, step = 48, lead = 0.1) => step * ats2.slice(1).reduce((v, at2) => v + 1 - glide(t, at2 - lead, step), 0);

// picture/film/case/arrival.js
var ENTER = 0.4;
var opens = (t, s) => ramp(t, s.words[0].start - 0.45, ENTER);
var arriveAt = (at2) => {
  const from = at2 - 0.15;
  for (const [end, next] of thoughtJoins) if (from > end && from < next) return next + 0.05;
  return from;
};
var arrive = (t, at2, d = ENTER) => ramp(t, arriveAt(at2), d);
var later = (t, at2, delay, d = ENTER, { whole = false } = {}) => {
  const start = voiceTime(arriveAt(at2)) + delay, held = whole ? pausedAt.find((v) => start < v && v < start + d) : void 0;
  return ramp(voiceTime(t), held ?? start, d);
};
var completes = (t, at2, delay, d = ENTER) => {
  const from = arriveAt(at2);
  return ramp(t, Math.max(from, Math.min(from + delay, thoughtEnd(at2) - d)), d);
};
var listArrive = (t, ats2, i, until = Infinity) => arrive(t, ats2[i]) * listLevel(t, ats2, i, until);
var PLACE = 0.3;
var LIT_GRAY = 48;
var FIRM = 0.35;
var strokeShare = (width) => Math.min(1, width / 7);
function placeFor(color, width = WEIGHT) {
  const ground = luma(P.ground), lit = (LIT_GRAY - ground) / ((luma(color) - ground) * strokeShare(width));
  if (lit >= FIRM)
    throw new Error(`placeFor: ${color} at ${width} px is lit only above the firm floor`);
  return PLACE > lit ? PLACE : (lit + FIRM) / 2;
}

// picture/film/case/prices.js
var X0 = 300;
var X1 = 1600;
var DEC = [560, 800, 1040];
var CORR = [460, 1060];
var CORR_DATE = 1300;
var DAY = 10;
var dayMove = (i) => {
  const v = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
  return v - Math.floor(v) - 0.5;
};
function priceAt(x) {
  const u = (x - X0) / (X1 - X0), d = (x - X0) / DAY, i = Math.floor(d), w = Math.floor(d / 4);
  const day = mix(dayMove(i), dayMove(i + 1), d - i) * 13 + mix(dayMove(w + 500), dayMove(w + 501), d / 4 - w) * 10;
  return 520 - 72 * Math.sin(u * 5.1 + 0.4) - 38 * Math.sin(u * 13.7 + 1.2) - 16 * Math.sin(u * 31.3) + 60 * u + day;
}
function corrected(x) {
  const w = clamp((x - CORR[0]) / 40) * clamp((CORR[1] - x) / 40);
  return priceAt(x) - 34 * w * (0.6 + 0.4 * Math.sin((x - CORR[0]) / 55));
}

// picture/film/case/figure.js
function chartOf({ x0 = 300, x1 = 1080, axis = 720, cy = 590, sy = 1.05 } = {}) {
  const domain = (x) => X0 + (x - x0) / (x1 - x0) * (X1 - X0), xOf = (d) => x0 + (d - X0) / (X1 - X0) * (x1 - x0), yOf = (v) => cy + (v - 552) * sy;
  const sample = (fn, a = x0, b = x1, step = 3) => {
    const out = [];
    for (let x = a; x <= b; x += step) out.push([x, yOf(fn(domain(x)))]);
    return out;
  };
  const published = sample(priceAt), top = Math.min(...published.map(([, y]) => y), ...sample(corrected).map(([, y]) => y));
  return {
    x0,
    x1,
    axis,
    top,
    published: (a, b) => sample(priceAt, a, b),
    revised: (a, b) => sample(corrected, a, b),
    decisions: DEC.map(xOf),
    window: CORR.map(xOf),
    republished: xOf(CORR_DATE)
  };
}
function axes(c, alpha) {
  line(c.x0, c.axis, c.x1, c.axis, { color: P.line, width: WEIGHT, alpha });
  line(c.x0, c.axis, c.x0, c.axis - 300, {
    color: P.line,
    width: WEIGHT,
    alpha
  });
}
var trace = (points, { draw = null, color = P.ink, alpha = 1, upto = 1, dash = null } = {}) => path(points, { draw, upto, color, alpha, width: WEIGHT, dash });
function correction(c, alpha, { published = 1 } = {}) {
  const [a, b] = c.window;
  trace(c.published(c.x0, a), { alpha });
  trace(c.published(a, b), { alpha: alpha * published });
  trace(c.published(b, c.x1), { alpha });
  trace(c.revised(a, b), { color: P.unknown, alpha });
}
var TICK = 16;
function republication(c, alpha) {
  line(c.republished, c.axis - TICK, c.republished, c.axis + TICK, {
    color: P.unknown,
    width: WEIGHT,
    alpha
  });
}
function miniSeries(c, alpha) {
  line(c.x0, c.axis, c.x1, c.axis, { color: P.line, width: WEIGHT, alpha });
  line(c.x0, c.axis, c.x0, c.axis - 150, {
    color: P.line,
    width: WEIGHT,
    alpha
  });
  correction(c, alpha, { published: 0.62 });
}

// picture/film/naming/names.js
var NAME_GAP = 22;
var LEADING = 1.3;
var LEADS = new Set(
  "a an the of in on at by to for with from into onto over under about after before between through without within against per via as than like and or but nor its their his her our your my this that these those each every any no some which who whose whom what when where why how whether if because although though while unless until since is are was were be been can will would should may must not".split(" ")
);
var LINE_SHARE = 0.8;
var LAST_SHARE = 0.6;
var HAN = /[一-鿿]/u;
var CLOSING = "、，。；：！？）」』”》】’…";
var OPENING = "（「『“《【";
var CLOSES = new RegExp(`[${CLOSING}]$`, "u");
var OPENS = new RegExp(`^[${OPENING}]`, "u");
var OPENS_CLOSED = new RegExp(`^[${CLOSING}]`, "u");
var wordsOf = (v) => v.trim().split(/\s+/u).filter((w) => /[\p{L}\p{N}]/u.test(w));
var bare = (v) => v.toLowerCase().replaceAll("’", "'").replace(/^[^\p{L}\p{N}']+|[^\p{L}\p{N}']+$/gu, "");
var dividedPhrases = (lines) => HAN.test(lines.join("")) ? 0 : lines.slice(1).filter((v, i) => !/[,;:]$/u.test(lines[i].trim()) && !LEADS.has(bare(wordsOf(v)[0] ?? ""))).length;
var phraseBreaks = (lines) => lines.slice(0, -1).every((v) => !LEADS.has(bare(wordsOf(v).at(-1) ?? ""))) && (lines.flatMap(wordsOf).length < 3 || wordsOf(lines.at(-1)).length > 1);
var lineSpan = (v, size = LABEL) => measure(v, size) - (HAN.test(v) ? 0.5 * labelSize(size) * (CLOSES.test(v) + OPENS.test(v)) : 0);
function evenBlock(lines, size = LABEL, spans = lines.map((v) => lineSpan(v, size)), margin = 0) {
  const top = Math.max(...spans);
  return spans.slice(0, -1).every((w) => w >= (LINE_SHARE + margin) * top) && spans.at(-1) >= (LAST_SHARE + margin) * top;
}
function keepsRule(lines, size = LABEL, spans = void 0, margin = 0) {
  if (lines.length < 2) return true;
  if (!evenBlock(lines, size, spans, margin)) return false;
  return HAN.test(lines.join("")) ? lines.slice(1).every((v) => !OPENS_CLOSED.test(v)) : phraseBreaks(lines);
}
function runStarts(count, n, from = 0) {
  if (n === 1) return from < count ? [[from]] : [];
  const out = [];
  for (let k = from + 1; k <= count - n + 1; k++)
    for (const rest of runStarts(count, n - 1, k)) out.push([from, ...rest]);
  return out;
}
var SET_MARGIN = 0.01;
function ruledSetting(units2, width, size = LABEL, from = 2) {
  const count = units2.length, starts = units2.map((u, i) => i === 0 || /[\p{L}\p{N}一-鿿]/u.test(u.text)), texts = /* @__PURE__ */ new Map(), textOf = (a, b) => {
    const key = `${a},${b}`;
    if (!texts.has(key)) {
      const v = units2.slice(a, b).map((u) => u.text).join("");
      texts.set(key, { v, trimmed: v.trim(), fits: measure(v.trim(), size) <= width });
    }
    return texts.get(key);
  }, spans = /* @__PURE__ */ new Map(), spanOf = (a, b) => {
    const key = `${a},${b}`;
    if (!spans.has(key)) spans.set(key, lineSpan(textOf(a, b).trimmed, size));
    return spans.get(key);
  };
  for (let n = Math.max(2, from); n <= Math.min(count, from + 2); n++) {
    let best = null;
    for (const cut of runStarts(count, n)) {
      if (!cut.every((a) => starts[a])) continue;
      const ends = [...cut.slice(1), count];
      if (!cut.every((a, i) => textOf(a, ends[i]).fits)) continue;
      const lines = cut.map((a, i) => textOf(a, ends[i]).trimmed), ws = cut.map((a, i) => spanOf(a, ends[i]));
      if (!keepsRule(lines, size, ws, SET_MARGIN)) continue;
      const worst = Math.max(...ws), divided = dividedPhrases(lines);
      if (!best || divided < best.divided || divided === best.divided && worst < best.worst - 0.5)
        best = { cut, ends, worst, divided };
    }
    if (best)
      return best.cut.map(
        (a, i) => units2.slice(a, best.ends[i]).reduce((pieces, u) => {
          const last = pieces.at(-1);
          if (last && last[0] === u.k) last[1] += u.text;
          else pieces.push([u.k, u.text]);
          return pieces;
        }, [])
      );
  }
  return null;
}
var unitsOf = (v, k = 0) => (HAN.test(v) ? v.split(/(?<=[、，。；：])/u) : v.split(/(?<=\s)/u)).filter(Boolean).map((text2) => ({ k, text: text2 }));
var NAME_JOINT = /[、，。；：,]$/u;
var CLAUSE_JOINT = /[，。；：,]$/u;
function wrapName(v, width, size = LABEL) {
  if (Array.isArray(v)) return v;
  if (typeof v === "string" && v.includes("\n")) return v.split("\n");
  if (!Number.isFinite(width) || measure(v, size) <= width) return [v];
  const lines = balancedLines(v, width, size), joined = (ruled2) => ruled2.map(
    (line2) => line2.map(([, text2]) => text2).join("").trim()
  );
  if (keepsRule(lines, size)) {
    if (!dividedPhrases(lines)) return lines;
    const ruled2 = ruledSetting(unitsOf(v), width, size, lines.length), other = ruled2 && joined(ruled2);
    return other && other.length === lines.length && dividedPhrases(other) < dividedPhrases(lines) ? other : lines;
  }
  const ruled = ruledSetting(unitsOf(v), width, size);
  return ruled ? joined(ruled) : lines;
}
function balancedLines(v, width, size) {
  const latin = !/[一-鿿]/u.test(v), tokens = latin ? v.split(/(?<= )/) : [...v], splits = [];
  for (let k = 1; k < tokens.length; k++) {
    const a = tokens.slice(0, k).join("").trimEnd(), b = tokens.slice(k).join("").trimStart();
    if (!a || !b || /^[、，。；：）”]/u.test(b)) continue;
    splits.push({
      a,
      b,
      joint: !latin && NAME_JOINT.test(a),
      worst: Math.max(measure(a, size), measure(b, size))
    });
  }
  const joints = splits.filter((s) => s.joint), fitting = joints.filter((s) => s.worst <= width);
  const clauses = fitting.filter((s) => CLAUSE_JOINT.test(s.a));
  const pool = clauses.length ? clauses : fitting.length ? fitting : joints.length ? joints : splits;
  if (!pool.length) return [v];
  const narrowest = (list) => list.reduce((x, s) => s.worst < x.worst ? s : x);
  const even = latin || pool === splits ? [] : pool.filter((s) => s.worst <= width && evenBlock([s.a, s.b], size));
  const best = narrowest(even.length ? even : pool);
  let lines;
  if (best.worst <= width || tokens.length < 3) lines = [best.a, best.b];
  else {
    const within5 = (x) => measure(x, size) <= width ? [x] : balancedLines(x, width, size);
    const [head, ...rest] = within5(best.a);
    lines = [head, ...within5([...rest, best.b].join(latin ? " " : ""))];
  }
  if (!latin || tokens.length > 16 || phraseBreaks(lines) && evenBlock(lines, size)) return lines;
  const options = runStarts(tokens.length, lines.length).map(
    (starts) => starts.map(
      (k, i) => tokens.slice(k, starts[i + 1]).join("").trim()
    )
  ).filter((ls) => phraseBreaks(ls) && ls.every((line2) => measure(line2, size) <= width)).map((ls) => ({
    ls,
    even: evenBlock(ls, size),
    worst: Math.max(...ls.map((line2) => measure(line2, size)))
  }));
  if (!options.length) return lines;
  const kept2 = options.filter((o) => o.even);
  return (kept2.length ? kept2 : options).reduce((x, o) => o.worst < x.worst ? o : x).ls;
}
var hangOf = (line2, align, size = LABEL) => /[、，。；：！？]$/u.test(line2) ? (align === "right" ? 0.5 : align === "center" ? 0.3 : 0) * labelSize(size) : 0;
var wholeOf = (pieces) => /[一-鿿]/u.test(pieces.join("")) ? pieces.join("") : pieces.reduce(
  (w, v) => w && v && !/\s$/u.test(w) && !/^[\s,.;:!?)\]…]/u.test(v) ? `${w} ${v}` : w + v,
  ""
);
function nameText(v, x, y, {
  width = Infinity,
  size = LABEL,
  valign = "middle",
  align = "center",
  color = P.muted,
  ...o
} = {}) {
  const lines = Array.isArray(v) ? v : wrapName(v, width, size), em = labelSize(size), step = em * LEADING;
  const top = valign === "top" ? y + em / 2 : valign === "bottom" ? y - em / 2 - step * (lines.length - 1) : y - step * (lines.length - 1) / 2;
  lines.forEach(
    (line2, k) => text(line2, x + hangOf(line2, align, size), top + k * step, size, {
      align,
      color,
      ...o,
      whole: wholeOf(lines)
    })
  );
  return { lines, top: top - em / 2, bottom: top + step * (lines.length - 1) + em / 2 };
}
var nameBox = (v) => box(measure(v, LABEL), labelSize(LABEL));
var nameIn = (v, cell, o = {}) => nameText(v, o.align === "left" ? cell.x : cell.x + cell.w / 2, cell.y + cell.h / 2, o);

// picture/film/naming/parts.js
var HAN2 = /[一-鿿]/u;
var lineCaches = /* @__PURE__ */ new WeakMap();
function partLines(parts, width = Infinity, size = LABEL) {
  const cache = lineCaches.get(ctx) ?? /* @__PURE__ */ new Map(), key = `${width}${size}${parts.join("")}`;
  lineCaches.set(ctx, cache);
  if (cache.has(key)) return cache.get(key);
  const greedy = [[]];
  parts.forEach((part, k) => {
    const line2 = greedy.at(-1);
    if (line2.length && measure([...line2.map((j) => parts[j]), part].join(""), size) > width)
      greedy.push([k]);
    else line2.push(k);
  });
  let lines = greedy;
  const n = greedy.length, span = (a, b) => measure(parts.slice(a, b).join(""), size), latin = !/[一-鿿]/u.test(parts.join(""));
  const lead = (v) => v.match(/^[、，,;；\s]+/u)?.[0] ?? "";
  const texts = (starts, ends) => starts.map(
    (a, i) => (i ? parts[a].slice(lead(parts[a]).length) : parts[a]) + parts.slice(a + 1, ends[i]).join("") + (i + 1 < starts.length ? lead(parts[starts[i + 1]]).replace(/\s+/gu, "") : "")
  );
  const widths = greedy.map((line2) => span(line2[0], line2.at(-1) + 1)), painted = texts(
    greedy.map((line2) => line2[0]),
    greedy.map((line2) => line2.at(-1) + 1)
  );
  if (n > 1 && parts.length <= 16 && !((!latin || phraseBreaks(painted)) && evenBlock(painted, size))) {
    const options = runStarts(parts.length, n).map((starts) => {
      const ends = [...starts.slice(1), parts.length], ws = ends.map((end, i) => span(starts[i], end));
      return {
        starts,
        ends,
        ls: texts(starts, ends),
        fit: ws.every((w, i) => w <= width || ends[i] - starts[i] === 1),
        worst: Math.max(...ws),
        spread: ws.reduce((sum, v) => sum + v * v, 0)
      };
    }).filter((o) => o.fit);
    const phrased = options.filter((o) => !latin || phraseBreaks(o.ls)), even = phrased.filter((o) => evenBlock(o.ls, size));
    const pool = even.length ? even : phrased.length ? phrased : widths.at(-1) < 0.4 * Math.max(...widths) ? options : [];
    const seed = pool === phrased ? pool.find((o) => o.starts.join() === greedy.map((line2) => line2[0]).join()) ?? null : null;
    const best = pool.reduce(
      (x, o) => !x || o.worst < x.worst - 0.5 || Math.abs(o.worst - x.worst) <= 0.5 && o.spread < x.spread ? o : x,
      seed
    );
    if (best)
      lines = best.ends.map(
        (end, i) => Array.from({ length: end - best.starts[i] }, (_, j) => best.starts[i] + j)
      );
  }
  cache.set(key, lines);
  return lines;
}
var blockHeight = (lines, size = LABEL) => labelSize(size) * (1 + LEADING * (lines - 1));
var textCaches = /* @__PURE__ */ new WeakMap();
function growTexts(parts, width = Infinity, size = LABEL) {
  const cache = textCaches.get(ctx) ?? /* @__PURE__ */ new Map(), key = `${width}${size}${parts.join("")}`;
  textCaches.set(ctx, cache);
  if (cache.has(key)) return cache.get(key);
  const lines = partLines(parts, width, size).map((line2) => line2.map((k) => [k, parts[k]]));
  lines.forEach((line2, r) => {
    const [k, v] = line2[0], lead = r ? v.match(/^[、，,;；\s]+/u)?.[0] ?? "" : "";
    if (!lead) return;
    line2[0] = [k, v.slice(lead.length)];
    const mark = lead.replace(/\s+/gu, "");
    if (mark) lines[r - 1].push([k, mark]);
  });
  const painted = lines.map(
    (line2) => line2.map(([, v]) => v).join("").trim()
  ), units2 = () => parts.flatMap(
    (v, k) => unitsOf(
      k + 1 < parts.length && !HAN2.test(v) && /[\p{L}\p{N}]$/u.test(v) && /^[\p{L}\p{N}]/u.test(parts[k + 1]) ? `${v} ` : v,
      k
    )
  ), lineTexts = (set2) => set2.map(
    (line2) => line2.map(([, v]) => v).join("").trim()
  );
  let set = lines;
  if (lines.length > 1 && !keepsRule(painted, size))
    set = ruledSetting(units2(), width, size) ?? lines;
  else if (lines.length > 1 && dividedPhrases(painted)) {
    const other = ruledSetting(units2(), width, size, lines.length);
    if (other && other.length === lines.length && dividedPhrases(lineTexts(other)) < dividedPhrases(painted))
      set = other;
  }
  cache.set(key, set);
  return set;
}
function growName(t, parts, ats2, x, y, {
  width = Infinity,
  size = LABEL,
  valign = "top",
  alpha = 1,
  build = false,
  align = "left",
  ...o
} = {}) {
  const em = labelSize(size), step = em * LEADING, lines = growTexts(parts, width, size);
  const top = valign === "top" ? y + em / 2 : valign === "bottom" ? y - em / 2 - step * (lines.length - 1) : y - step * (lines.length - 1) / 2;
  lines.forEach((line2, r) => {
    const span = line2.reduce((w, [, v]) => w + measure(v, size), 0);
    let left = (align === "center" ? x - span / 2 : align === "right" ? x - span : x) + hangOf(line2.map(([, v]) => v).join(""), align, size);
    line2.forEach(([k, v]) => {
      const at2 = build ? ats2[k] ?? ats2[0] : ats2[0];
      text(v, left, top + r * step, size, {
        align: "left",
        ...o,
        alpha: alpha * ramp(t, at2 - 0.15, 0.4),
        whole: o.whole ?? wholeOf(parts)
      });
      left += measure(v, size);
    });
  });
  return {
    lines: lines.length,
    top: top - em / 2,
    bottom: top + step * (lines.length - 1) + em / 2
  };
}

// picture/film/naming/terms.js
var NOTE = 22;

// picture/film/case/signs.js
function backtestCard(x, y, w, h, { alpha = 1, draw = null, name = 1, on = 0, dashed: dashed2 = 0, rise = h - 130 } = {}) {
  box2(x, y, w, h, { fill: P.row, alpha, radius: 10 });
  box2(x, y, w, h, {
    stroke: P.line,
    width: WEIGHT,
    alpha: alpha * (1 - dashed2),
    radius: 10
  });
  if (dashed2 > 0)
    box2(x, y, w, h, {
      stroke: P.line,
      width: WEIGHT,
      alpha: alpha * dashed2,
      radius: 10,
      dash: [10, 8]
    });
  if (name > 0) nameText(L("回测", "Backtest"), x + w / 2, y + 40, { alpha: alpha * name });
  const curve = [];
  for (let i = 0; i <= 40; i++) {
    const q = i / 40;
    curve.push([
      x + 30 + q * (w - 60),
      y + h - 34 - rise * (q ** 1.3 + 0.05 * Math.sin(q * 15) * (1 - q))
    ]);
  }
  path(curve, { draw, color: P.ink, alpha: alpha * (1 - on), width: WEIGHT });
  if (on > 0) path(curve, { color: P.unknown, alpha: alpha * on, width: WEIGHT });
}
function agentMark(x, y, { alpha = 1, size = 1 } = {}) {
  stroke(
    () => {
      const r = 22 * size;
      ctx.moveTo(x, y - r);
      ctx.lineTo(x + r, y);
      ctx.lineTo(x, y + r);
      ctx.lineTo(x - r, y);
      ctx.closePath();
    },
    { color: P.evidence, width: WEIGHT, alpha }
  );
  dot(x, y, 5 * size, { color: P.evidence, alpha });
}
function balanceMark(x, y, { alpha = 1, color = P.ink, tilt = 0 } = {}) {
  if (tilt) {
    const dx = 34 * Math.cos(tilt), dy = 34 * Math.sin(tilt), ends = [
      [x - dx, y - 18 - dy],
      [x + dx, y - 18 + dy]
    ];
    stroke(
      () => {
        ctx.moveTo(...ends[0]);
        ctx.lineTo(...ends[1]);
        ctx.moveTo(x, y - 30);
        ctx.lineTo(x, y + 24);
        ctx.moveTo(x - 18, y + 24);
        ctx.lineTo(x + 18, y + 24);
        for (const [ex, ey] of ends) {
          ctx.moveTo(ex - 12, ey + 20);
          ctx.lineTo(ex, ey);
          ctx.lineTo(ex + 12, ey + 20);
          ctx.closePath();
        }
      },
      { color, width: WEIGHT, alpha }
    );
    return;
  }
  stroke(
    () => {
      ctx.moveTo(x - 34, y - 18);
      ctx.lineTo(x + 34, y - 18);
      ctx.moveTo(x, y - 30);
      ctx.lineTo(x, y + 24);
      ctx.moveTo(x - 18, y + 24);
      ctx.lineTo(x + 18, y + 24);
      ctx.moveTo(x - 46, y + 2);
      ctx.lineTo(x - 34, y - 18);
      ctx.lineTo(x - 22, y + 2);
      ctx.closePath();
      ctx.moveTo(x + 22, y + 2);
      ctx.lineTo(x + 34, y - 18);
      ctx.lineTo(x + 46, y + 2);
      ctx.closePath();
    },
    { color, width: WEIGHT, alpha }
  );
}
var markBox = (w, h, ax, ay) => ({ w, h, ax, ay });
var outlinedBox = (w, h) => markBox(w + WEIGHT, h + WEIGHT, WEIGHT / 2, WEIGHT / 2);
var FACT_R = 32;
var FACT_POINT = 10;
function factMark(x, y, { alpha = 1, size = 1 } = {}) {
  stroke(() => ctx.ellipse(x, y, FACT_R * size, FACT_R * size, 0, 0, Math.PI * 2), {
    color: P.evidence,
    width: WEIGHT,
    alpha
  });
  dot(x, y, FACT_POINT * size, { color: P.evidence, alpha });
}
function factBox(size = 1) {
  const half = FACT_R * size + WEIGHT / 2;
  return markBox(2 * half, 2 * half, half, half);
}
var TAG_LIFT = 12;
function extensionTag(x, y, alpha, align = "right") {
  if (alpha < 0.015) return;
  y -= TAG_LIFT;
  const v = L("延伸", "Extension"), w = measure(v, NOTE) + 32, h = 44, left = align === "right" ? x - w : x;
  box2(left, y - h / 2, w, h, { fill: P.ground, alpha, radius: 4 });
  box2(left, y - h / 2, w, h, {
    stroke: P.line,
    width: WEIGHT,
    alpha,
    radius: 4,
    dash: [6, 5]
  });
  text(v, left + w / 2, y + 1, NOTE, {
    color: P.muted,
    alpha,
    align: "center",
    role: "marker"
  });
}
function recordMark(x, y, w, h, { alpha = 1, rows = 3, color = P.ink } = {}) {
  box2(x, y, w, h, {
    fill: P.row,
    stroke: color,
    width: WEIGHT,
    alpha,
    radius: 6
  });
  for (let i = 0; i < rows; i++) {
    const ry = y + h * (0.3 + i * 0.5 / Math.max(1, rows));
    line(x + w * 0.18, ry, x + w * (i % 2 ? 0.6 : 0.82), ry, {
      color: P.evidence,
      width: WEIGHT,
      alpha
    });
  }
}
var PERSON = { r: 15, head: 1.15, body: 1.9, arc: 1.55, from: 1.08, to: 1.92, line: 3 };
var shoulders = (size) => Math.max(WEIGHT, PERSON.line * size);
function personMark(x, y, { color = P.ink, alpha = 1, size = 1, outline = false } = {}) {
  const r = PERSON.r * size, head = y - r * PERSON.head, { body, arc, from, to } = PERSON;
  if (outline)
    stroke(() => ctx.ellipse(x, head, r - WEIGHT / 2, r - WEIGHT / 2, 0, 0, Math.PI * 2), {
      color,
      alpha,
      width: WEIGHT
    });
  else dot(x, head, r, { color, alpha });
  stroke(() => ctx.arc(x, y + r * body, r * arc, Math.PI * from, Math.PI * to), {
    color,
    alpha,
    width: shoulders(size)
  });
}
function personBox(size = 1) {
  const r = PERSON.r * size, cap = shoulders(size) / 2, end = Math.PI * PERSON.from, half = -r * PERSON.arc * Math.cos(end) + cap, crown = r * (PERSON.head + 1), foot = r * PERSON.body + r * PERSON.arc * Math.sin(end) + cap;
  return markBox(2 * half, crown + foot, half, crown);
}
var documentBox = outlinedBox;
function documentMark(x, y, w, h, { alpha = 1, color = P.ink, rows = 3 } = {}) {
  const c = Math.min(22, w * 0.2), outline = () => {
    ctx.moveTo(x, y);
    ctx.lineTo(x + w - c, y);
    ctx.lineTo(x + w, y + c);
    ctx.lineTo(x + w, y + h);
    ctx.lineTo(x, y + h);
    ctx.closePath();
  };
  fill(outline, { color: P.row, alpha });
  const frame = w >= 120 && h >= 100, lines = () => {
    for (let i = 0; i < rows; i++) {
      const ry = y + h * (0.32 + i * 0.5 / Math.max(1, rows));
      ctx.moveTo(x + w * 0.18, ry);
      ctx.lineTo(x + w * (i % 2 ? 0.6 : 0.8), ry);
    }
  };
  stroke(
    () => {
      outline();
      ctx.moveTo(x + w - c, y);
      ctx.lineTo(x + w - c, y + c);
      ctx.lineTo(x + w, y + c);
      if (!frame) lines();
    },
    { color, width: WEIGHT, alpha }
  );
  if (frame) stroke(lines, { color, width: WEIGHT, alpha });
}
function tableMark(x, y, w, h, { alpha = 1, rows = 3, cols = 3 } = {}) {
  box2(x, y, w, h, { fill: P.row, alpha, radius: 6 });
  stroke(
    () => {
      ctx.roundRect(x, y, w, h, 6);
      for (let r = 1; r < rows; r++) {
        ctx.moveTo(x, y + h * r / rows);
        ctx.lineTo(x + w, y + h * r / rows);
      }
      for (let k = 1; k < cols; k++) {
        ctx.moveTo(x + w * k / cols, y);
        ctx.lineTo(x + w * k / cols, y + h);
      }
    },
    { color: P.ink, width: WEIGHT, alpha }
  );
}
function gearMark(x, y, r, { alpha = 1, color = P.ink, turn = 0, xs = [x] } = {}) {
  stroke(
    () => {
      for (const cx of xs) {
        for (let k = 0; k < 8; k++) {
          const a = k * Math.PI / 4 + Math.PI / 8 + turn;
          ctx.moveTo(cx + Math.cos(a) * r, y + Math.sin(a) * r);
          ctx.lineTo(cx + Math.cos(a) * r * 1.32, y + Math.sin(a) * r * 1.32);
        }
        ctx.moveTo(cx + r, y);
        ctx.ellipse(cx, y, r, r, 0, 0, Math.PI * 2);
        ctx.moveTo(cx + r * 0.34, y);
        ctx.ellipse(cx, y, r * 0.34, r * 0.34, 0, 0, Math.PI * 2);
      }
    },
    { color, width: WEIGHT, alpha, cap: "butt" }
  );
}
function sealMark(x, y, r, { alpha = 1 } = {}) {
  stroke(
    () => {
      ctx.moveTo(x + r, y);
      ctx.ellipse(x, y, r, r, 0, 0, Math.PI * 2);
      ctx.moveTo(x + r * 0.6, y);
      ctx.ellipse(x, y, r * 0.6, r * 0.6, 0, 0, Math.PI * 2);
    },
    { color: P.authority, width: WEIGHT, alpha }
  );
}
function stopMark(x, y, r, { alpha = 1 } = {}) {
  stroke(
    () => {
      for (let i = 0; i < 8; i++) {
        const a = Math.PI / 8 + i * Math.PI / 4;
        const px = x + r * Math.cos(a), py = y + r * Math.sin(a);
        i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
      }
      ctx.closePath();
      ctx.moveTo(x - r * 0.45, y);
      ctx.lineTo(x + r * 0.45, y);
    },
    { color: P.unknown, width: WEIGHT, alpha }
  );
}
function pileMark(x, y, w, h, n, { alpha = 1, color = P.ink, step = 12 } = {}) {
  for (let k = n - 1; k >= 0; k--)
    box2(x + k * step, y - k * step, w, h, { fill: P.row, alpha, radius: 4 });
  stroke(
    () => {
      for (let k = n - 1; k >= 0; k--) ctx.roundRect(x + k * step, y - k * step, w, h, 4);
    },
    { color, width: WEIGHT, alpha }
  );
}
function archiveMark(x, y, w, h, { alpha = 1 } = {}) {
  box2(x, y, w, h, { fill: P.row, alpha, radius: 6 });
  stroke(
    () => {
      ctx.roundRect(x, y, w, h, 6);
      ctx.moveTo(x - 10, y + 26);
      ctx.lineTo(x + w + 10, y + 26);
      ctx.moveTo(x + w / 2 - 22, y + 56);
      ctx.lineTo(x + w / 2 + 22, y + 56);
    },
    { color: P.ink, width: WEIGHT, alpha }
  );
}
function chainMark(xs, y, r, { alpha = 1, color = P.ink } = {}) {
  stroke(
    () => {
      xs.forEach((x, i) => {
        ctx.moveTo(x + r, y);
        ctx.ellipse(x, y, r, r, 0, 0, Math.PI * 2);
        if (i + 1 < xs.length) {
          ctx.moveTo(x + r, y);
          ctx.lineTo(xs[i + 1] - r, y);
        }
      });
    },
    { color, width: WEIGHT, alpha }
  );
}
function filmMark(x, y, { alpha = 1 } = {}) {
  box2(x - 32, y - 22, 64, 44, {
    fill: P.row,
    stroke: P.ink,
    width: WEIGHT,
    alpha,
    radius: 6
  });
  fill(
    () => {
      ctx.moveTo(x - 8, y - 11);
      ctx.lineTo(x + 12, y);
      ctx.lineTo(x - 8, y + 11);
      ctx.closePath();
    },
    { color: P.ink, alpha }
  );
}

// picture/film/naming/rejected.js
var CLOSING_INK = { "”": 0.376, "」": 0.35, "』": 0.35, "’": 0.194 };
var closingBlank = (line2, size = LABEL) => {
  const ink = /[一-鿿]/u.test(line2) ? CLOSING_INK[line2.at(-1)] : void 0;
  return ink === void 0 ? 0 : Math.max(0, measure(line2, size) - measure(line2.slice(0, -1), size) - ink * labelSize(size));
};
function rejectedName(v, x, y, {
  alpha = 1,
  mark = 1,
  size = LABEL,
  align = "center",
  valign = "middle",
  width = Infinity,
  set = null,
  markLeft = null
} = {}) {
  const s = Math.min(26, labelSize(size) * 0.9), cx = align === "center" && markLeft === null ? x - (16 + s) / 2 : x;
  const block = nameText(v, cx, y, { align, valign, width, size, color: P.muted, alpha, set });
  const w = Math.max(...block.lines.map((line2) => measure(line2, size))), left = align === "left" ? cx : align === "right" ? cx - w : cx - w / 2;
  const reach = Math.max(
    ...block.lines.map((line2) => {
      const lw = measure(line2, size);
      return (align === "left" ? left + lw : align === "right" ? cx : cx + lw / 2) - closingBlank(line2, size);
    })
  );
  const at2 = markLeft ?? Math.max(reach + 16, left + w + 5);
  cross(at2 + s / 2, (block.top + block.bottom) / 2, s, { alpha: alpha * mark, width: 3 });
  return { ...block, left, right: at2 + s };
}

// picture/film/timing/anchors.js
var kept = /* @__PURE__ */ new Set();
function anchor(s, id) {
  const a = s.anchors?.[id];
  if (!a) throw Error(`Segment ${s.id} marks no anchor ${id}`);
  return a;
}
function at(s, id, { end = false } = {}) {
  const a = anchor(s, id);
  const key = `${s.id}:${id}`;
  if (!kept.has(key) && Array.isArray(a.units)) {
    kept.add(key);
    const clause = clauseEnds(s).find((n) => n >= a.units[1]) ?? Infinity;
    let cursor = 0, said = a.end;
    for (const w of s.words) {
      cursor += units(w.text).length;
      if (cursor >= clause) {
        said = w.end;
        break;
      }
    }
    phraseEnd.set(
      a.start,
      Math.max(phraseEnd.get(a.start) ?? 0, Math.min(said, a.start + 4.5), a.end)
    );
  }
  return end ? a.end : a.start;
}
var ats = (s, ids47) => ids47.map((id) => at(s, id));
function spanParts(s, id, n) {
  const a = anchor(s, id), from = at(s, id);
  return [...Array(n)].map((_, k) => from + (a.end - a.start) * k / n);
}
var spokenUnits = /* @__PURE__ */ new WeakMap();
function spoken(s) {
  if (!spokenUnits.has(s)) {
    let text2 = "";
    const starts = [];
    for (const w of s.words) {
      const u = units(w.text);
      text2 += u;
      for (let k = 0; k < u.length; k++) starts.push(w.start);
    }
    spokenUnits.set(s, { text: text2, starts });
  }
  return spokenUnits.get(s);
}
function partTimes(s, id, parts) {
  const a = anchor(s, id), from = at(s, id), { text: text2, starts } = spoken(s);
  let cursor = null;
  return parts.map((part) => {
    const u = units(part);
    if (!u) return from;
    const k = text2.indexOf(u, cursor ?? Math.max(0, (a.units?.[0] ?? 0) - u.length));
    if (k < 0) throw Error(`Segment ${s.id} does not say ${JSON.stringify(part)} at ${id}`);
    cursor = k + u.length;
    return Math.max(from, starts[k]);
  });
}

// picture/film/case/text.js
var NEGATED = /不|没有|无|未|别(?!人)|勿|\b(no|not|cannot|never|neither|nor|none)\b/iu;
var REACH = 60;
var apartBy = (a, b) => Math.max(0, a[0] - b[2], b[0] - a[2], a[1] - b[3], b[1] - a[3]);
function refusals(record) {
  const found = [];
  for (const c of record.crosses ?? []) {
    if (c.alpha < 0.3) continue;
    for (const v of record.texts)
      if (v.alpha >= 0.3 && v.role !== "caption" && v.scene === c.scene && apartBy(c.box, v.bounds) <= REACH && NEGATED.test(v.whole))
        found.push({ scene: c.scene, cross: c.box.map(Math.round), words: v.whole });
  }
  if (found.length) throw Error(`A cross stands beside a negated phrase: ${JSON.stringify(found)}`);
  return found;
}
function refusedName(v, x, y, o = {}) {
  const words = (Array.isArray(v) ? v.join(" ") : v).trim();
  if (NEGATED.test(words)) throw Error(`A cross would negate a negative phrase: ${words}`);
  const { alpha = 1, size = LABEL } = o, block = rejectedName(v, x, y, { ...o, mark: 0 }), s = Math.min(26, labelSize(size) * 0.9);
  cross(block.right - s / 2, (block.top + block.bottom) / 2, s, {
    alpha,
    width: WEIGHT
  });
  return block;
}
function builtNote(t, s, spans, x, y, {
  align = "left",
  width = Infinity,
  size = NOTE,
  centred = false,
  wholeLines = centred,
  ...o
} = {}) {
  const list = typeof spans[0] === "string" ? [spans] : spans, parts = [], ats2 = [];
  for (const [id, own] of list) {
    parts.push(...own);
    ats2.push(...partTimes(s, id, own).map((v) => arriveAt(v) + 0.15));
  }
  const lines = growTexts(parts, width, size), widest17 = Math.max(...lines.map((line2) => measure(line2.map(([, v]) => v).join(""), size))), left = centred || align === "center" ? x - widest17 / 2 : align === "right" ? x - widest17 : x, joins = [...ats2];
  if (wholeLines) for (const line2 of lines) for (const [k] of line2) joins[k] = ats2[line2[0][0]];
  return {
    ...growName(t, parts, joins, centred ? x : left, y, {
      size,
      width,
      build: true,
      ...o,
      align: centred ? "center" : "left"
    }),
    parts,
    left,
    widest: widest17,
    size,
    // When each line begins to join: the join of its earliest part.
    lineJoins: lines.map((line2) => Math.min(...line2.map(([k]) => joins[k]))),
    first: ats2[0] - 0.15
  };
}
var saidAt = (s, id, words) => partTimes(s, id, [words])[0];
function boundaryFrame(left, top, right, bottom, { alpha = 1 } = {}) {
  box2(left, top, right - left, bottom - top, {
    stroke: P.ink,
    width: WEIGHT,
    alpha
  });
}
function builtRule(t, s, spans, x, y, { kind = "must", alpha = 1, align = "center", bar = "block", ...o } = {}) {
  const block = builtNote(t, s, spans, x, y, { alpha, align, ...o });
  if (kind === "must" || kind === "should") {
    const step = labelSize(block.size) * LEADING, joined = block.lineJoins.slice(1).reduce((n, at2) => n + ramp(t, at2 - 0.15, 0.4), 0), unjoined = block.lines - 1 - joined, reach = block.bottom - step * unjoined, [middle, h] = bar === "row" ? [(block.top + block.bottom) / 2 - step * unjoined / 2, rowBar(block.size, joined)] : [(block.top + reach) / 2, reach - block.top];
    force(kind, block.left - 24, middle, h, alpha * ramp(t, block.first, 0.4));
  }
  return block;
}
function builtLabel(t, lines, ats2, x, y, { alpha = 1, size = NOTE, color = P.ink, set = null, align = "center", valign = "middle" } = {}) {
  const parts = Array.isArray(lines) ? lines : [lines], em = labelSize(size), step = em * LEADING, top = valign === "top" ? y + em / 2 : y - step * (parts.length - 1) / 2, whole = wholeOf(parts);
  parts.forEach(
    (line2, k) => text(line2, x, top + k * step, size, {
      align,
      color,
      alpha: alpha * arrive(t, ats2[Math.min(k, ats2.length - 1)]),
      whole,
      set
    })
  );
}

// picture/film/case/forms.js
function pips(x, y, count, filled, { alpha = 1, color = P.ink, pitch = 34, r = 9 } = {}) {
  const left = x - (count - 1) * pitch / 2;
  for (let i = 0; i < count; i++) {
    const q = clamp(filled[i] ?? 0);
    dot(left + i * pitch, y, r, { color, alpha, hollow: true, width: WEIGHT });
    if (q > 0) dot(left + i * pitch, y, r * q, { color, alpha });
  }
}
function force(kind, x, y, h, alpha) {
  if (kind === "must") box2(x, y - h / 2, 8, h, { fill: P.authority, alpha, radius: 2 });
  if (kind === "should")
    box2(x, y - h / 2, 10, h, {
      stroke: P.authority,
      width: WEIGHT,
      alpha,
      radius: 2
    });
}
var rowBar = (size, further) => labelSize(size) * (1 + 0.3 * further) + 8;
var PAGES = [
  ["总纲", "Charter"],
  ["分析与决定", "Analysis and Decisions"],
  ["数据质量与采用", "Data Quality and Adoption"],
  ["执行与交付", "Execution and Delivery"],
  ["沟通", "Communication"],
  ["人与人工智能的协作", "Human–AI Collaboration"],
  ["实践与演进", "Practice and Evolution"],
  ["职级、评定等级与成长", "Grades, Tiers, and Growth"]
];
var TILE = { w: 384, h: 96, gapX: 20, gapY: 22 };
var tileAt = (i, cy) => ({
  x: 960 + (i % 4 - 2) * (TILE.w + TILE.gapX) + TILE.gapX / 2,
  y: cy - TILE.h - TILE.gapY / 2 + Math.floor(i / 4) * (TILE.h + TILE.gapY),
  ...TILE
});
function pageMap(cy, { alpha = 1, lit = -1, lift = 0, inked = [] } = {}) {
  PAGES.forEach(([zh, english], i) => {
    const tile2 = tileAt(i, cy), ink = clamp(inked[i] ?? 0);
    if (alpha <= 0) return;
    box2(tile2.x, tile2.y, tile2.w, tile2.h, { fill: P.row, alpha, radius: 10 });
    const edge = (color, a) => box2(tile2.x, tile2.y, tile2.w, tile2.h, {
      stroke: color,
      width: WEIGHT,
      alpha: a,
      radius: 10
    });
    if (i === lit) {
      edge(P.line, alpha * (1 - lift));
      edge(P.authority, alpha * lift);
    } else {
      edge(P.line, alpha * (1 - ink));
      edge(P.ink, alpha * ink);
    }
    nameText(L(zh, english), tile2.x + tile2.w / 2, tile2.y + tile2.h / 2, {
      alpha,
      size: NOTE,
      set: "pages"
    });
  });
}
function rails(left, right, top, bottom, alpha, inner = [], { role = null } = {}) {
  const xs = [left, ...inner, right];
  stroke(
    () => {
      for (const x of xs) {
        ctx.moveTo(x, top);
        ctx.lineTo(x, bottom);
      }
    },
    { color: P.line, width: WEIGHT, alpha }
  );
  if (role === "frame" && alpha >= 0.01)
    layout.draws?.push({
      kind: "frame",
      scene: layout.scene,
      alpha,
      lines: xs.map((x) => [
        [x, top],
        [x, bottom]
      ])
    });
}
function neededRing(x, y, { alpha = 1, r = 20 } = {}) {
  stroke(() => ctx.ellipse(x, y, r, r, 0, 0, Math.PI * 2), {
    color: P.evidence,
    width: WEIGHT,
    alpha,
    dash: [8, 7]
  });
}
var TIER = { w: 320, h: 64 };
var COLUMN_X = [620, 1300];
var PERSON2 = 1.2;
var PERSON_RISE = 2.15 * 15 * PERSON2;
var PERSON_DROP = 15 * PERSON2 * (1.9 - 1.55 * Math.sin(0.08 * Math.PI));
var FACT_R2 = 32 + WEIGHT / 2;
function authorityColumns(cy, o) {
  const [act, facts] = o.xs ?? COLUMN_X, head = cy - 64, asked = head + labelSize(LABEL) * LEADING;
  nameText(L("行动依据", "Authority to act"), act, head, {
    color: P.authority,
    alpha: o.act ?? 0
  });
  const who = nameText(L("谁可以决定", "Who may decide"), act, asked, {
    alpha: o.who ?? 0
  });
  nameText(L("事实依据", "Authority about facts"), facts, head, {
    color: P.evidence,
    alpha: o.facts ?? 0
  });
  const what = nameText(L("能够确立事实", "What can establish a fact"), facts, asked, {
    alpha: o.what ?? 0
  });
  const person = { x: act, y: who.bottom + NAME_GAP + PERSON_RISE }, factY = what.bottom + NAME_GAP + FACT_R2;
  personMark(person.x, person.y, {
    color: P.authority,
    alpha: o.who ?? 0,
    size: PERSON2
  });
  factMark(facts, factY, { alpha: o.what ?? 0 });
  line(960, o.dividerTop ?? cy - 80, 960, Math.max(person.y + PERSON_DROP, factY + FACT_R2), {
    color: P.line,
    width: WEIGHT,
    alpha: o.divider ?? 0
  });
  return person;
}
function ruleRow(v, x, y, alpha, { kind = "must", size = NOTE, align = "center" } = {}) {
  if (kind === "refused") return refusedName(v, x, y, { alpha, size });
  const lines = Array.isArray(v) ? v : [v], w = Math.max(...lines.map((line2) => measure(line2, size))), left = align === "left" ? x : x - w / 2;
  if (kind === "must" || kind === "should")
    force(kind, left - 24, y, rowBar(size, lines.length - 1), alpha);
  return nameText(v, x, y, { alpha, size, align });
}
function tile(v, cx, cy, w, alpha, { edge = P.line, h = 64, size = NOTE, dashed: dashed2 = 0, color = P.ink, set = null } = {}) {
  if (alpha <= 0) return;
  const x = cx - w / 2, y = cy - h / 2;
  box2(x, y, w, h, { fill: P.row, alpha, radius: 8 });
  box2(x, y, w, h, {
    stroke: edge,
    width: WEIGHT,
    alpha: alpha * (1 - dashed2),
    radius: 8
  });
  if (dashed2 > 0)
    box2(x, y, w, h, {
      stroke: edge,
      width: WEIGHT,
      alpha: alpha * dashed2,
      radius: 8,
      dash: [10, 8]
    });
  nameText(v, cx, cy, { alpha, size, color, set });
}
function delegationCard(left, right, top, bottom, alpha, { strip = alpha } = {}) {
  const h = (bottom - top) / 4, parts = openBoard(
    left,
    right,
    top,
    bottom,
    alpha,
    [1, 2, 3].map((k) => top + k * h)
  );
  const [s0, s1] = parts[3];
  box2(left + 18, s0 + 16, 8, s1 - s0 - 32, { fill: P.unknown, alpha: strip, radius: 2 });
  return parts;
}
function openBoard(left, right, top, bottom, alpha, cuts) {
  const edges = [top, ...cuts, bottom], parts = edges.slice(0, -1).map((y, k) => [y, edges[k + 1]]);
  stroke(
    () => {
      for (const x of [left, right]) {
        ctx.moveTo(x, top);
        ctx.lineTo(x, bottom);
      }
      for (const y of cuts) {
        ctx.moveTo(left, y);
        ctx.lineTo(right, y);
      }
    },
    { color: P.line, width: WEIGHT, alpha }
  );
  return parts;
}

// picture/film/drawing/flows.js
var pass = (q, edge = 0.12) => clamp(q / edge) * clamp((1 - q) / edge);
var FLOW_EDGE = 24;
var flowDot = (x, y, r, q, o, length = Infinity) => {
  const size = r * pass(q, Math.min(0.5, Math.max(0.12, FLOW_EDGE / length)));
  if (size >= 1.5) dot(x, y, size, o);
};
var FLOW_PACE = 160;
var FLOW_GAP = 1 / 30;
var loopPhase = (flowing, length, lag = 0, last = Infinity) => {
  if (flowing === null || !(length >= 1)) return null;
  const travel = length / FLOW_PACE, period = travel + FLOW_GAP, run = flowing - lag * period;
  if (run < 0 || last === null || run - run % period + lag * period > last) return null;
  const u = run % period;
  return u < travel ? u / travel : null;
};

// picture/film/drawing/links.js
function rounded(corners, r) {
  const out = [corners[0]];
  for (let i = 1; i < corners.length - 1; i++) {
    const [ax, ay] = corners[i - 1], [bx, by] = corners[i], [cx2, cy2] = corners[i + 1];
    const d1 = Math.hypot(bx - ax, by - ay), d2 = Math.hypot(cx2 - bx, cy2 - by);
    if (d1 < 1e-6 || d2 < 1e-6) continue;
    const k = Math.min(r, d1 / 2, d2 / 2), p = [bx - (bx - ax) / d1 * k, by - (by - ay) / d1 * k], q = [bx + (cx2 - bx) / d2 * k, by + (cy2 - by) / d2 * k];
    for (let n = 0; n <= 6; n++) {
      const u = n / 6;
      out.push([
        (1 - u) ** 2 * p[0] + 2 * (1 - u) * u * bx + u * u * q[0],
        (1 - u) ** 2 * p[1] + 2 * (1 - u) * u * by + u * u * q[1]
      ]);
    }
  }
  out.push(corners.at(-1));
  return out;
}
function link(x1, y1, x2, y2, {
  route = null,
  mid = null,
  r = 14,
  color = P.line,
  alpha = 1,
  upto = 1,
  draw = null,
  width = 2,
  dash = null,
  flow = null,
  flowing = null,
  lag = 0,
  last = Infinity,
  span = null,
  fade = 1,
  end = true,
  land = 0.1
} = {}) {
  if (alpha < 0.01 || upto <= 0 || Math.hypot(x2 - x1, y2 - y1) < 1) return;
  const kind = route ?? (Math.abs(x1 - x2) < 0.5 || Math.abs(y1 - y2) < 0.5 ? "straight" : "vhv");
  const m = mid ?? (kind === "vhv" ? (y1 + y2) / 2 : (x1 + x2) / 2);
  const corners = {
    straight: [
      [x1, y1],
      [x2, y2]
    ],
    vhv: [
      [x1, y1],
      [x1, m],
      [x2, m],
      [x2, y2]
    ],
    hvh: [
      [x1, y1],
      [m, y1],
      [m, y2],
      [x2, y2]
    ],
    vh: [
      [x1, y1],
      [x1, y2],
      [x2, y2]
    ],
    hv: [
      [x1, y1],
      [x2, y1],
      [x2, y2]
    ]
  }[kind];
  const points = rounded(corners, r), length = lengthOf(points), extent = clamp(upto);
  if (draw) upto = drawnShare(draw, length, extent);
  if (upto <= 0) return;
  const drawn = along(points, upto).kept;
  if (drawn.length > 1)
    stroke(() => drawn.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)), {
      color,
      alpha,
      width,
      dash
    });
  const arrived = draw && extent >= 1 ? landedShare(draw, length) : clamp((upto - (1 - land)) / land);
  if (end) dot(x2, y2, (width + 2.5) * arrived, { color, alpha: alpha * arrived });
  if (flowing === null && flow === null) return;
  const way = span ?? length, q = flowing !== null ? loopPhase(flowing, way, lag, last) : flow;
  if (q !== null && q < upto && fade > 0.01) {
    const [px, py] = along(points, q).point;
    flowDot(px, py, width + 2, q, { color, alpha: alpha * fade }, way);
  }
}

// picture/film/scenes/f01/work.js
var WORK_TRACE_W = 2.5;
var WORK_FIELD_LEFT = 180;
var WORK_FIELD_W = 480;
var WORK_FIELD_H = 500;
var WORK_FIELD_GATHER = 180;
var WORK_FIELD_STEP = 3;
var WORK_FIELD_READINGS = 20;
var WORK_FIELD_TONE = 0.5;
var WORK_SPAN = 1e3;
var WORK_BEAM_H = 56;
var WORK_SEAMS = 2;
var WORK_SEAM_W = 3.5;
var WORK_JOINT = 160;
var WORK_JUDGE_GAP = 30;
var WORK_FIELD_GAP = 28;
var WORK_PLUMB_AT = 0.62;
var WORK_PLUMB_DROP = 92;
var WORK_DATUM_SEED = 90;
var WORK_BAND_GAP = 40;
var WORK_BAND_INSET = 60;
var WORK_BAND_H = 34;
var WORK_BAND_PITCH = 92;
var WORK_RULE_IN = 0.3;
var WORK_ASSET_GAP = 24;
var WORK_PLATE = 10;
var WORK_PLATE_REACH = 8;
var WORK_SIGNAL_GAP = 30;
var WORK_BODY = 0.5;
var WORK_BREAK = 34;
var WORK_OUT = 96;
var WORK_NAMES = [L("判断", "Judgments"), L("数据资产", "Data assets"), L("行动", "Actions")];
var WORK_QUALITIES = ["explained", "checked", "relied", "limits"];
var workCut = (s) => at(s, "signals");
var fields = /* @__PURE__ */ new Map();
function fieldOf({ x: x0, y: y0, w, h }, gy) {
  const key = [x0, y0, w, h, gy].join();
  if (fields.has(key)) return fields.get(key);
  const x1 = x0 + w, n = WORK_FIELD_READINGS, xs = [];
  for (let x = x0; x < x1; x += WORK_FIELD_STEP) xs.push(x);
  xs.push(x1);
  const field2 = Array.from({ length: n }, (_, k) => {
    const a = 300 + k * 47, b = a + 460, read = xs.map((x) => [x, priceAt(a + (x - x0) / (x1 - x0) * (b - a))]);
    const lo = Math.min(...read.map(([, v]) => v)), hi = Math.max(...read.map(([, v]) => v)), band = y0 + 0.62 * h * k / (n - 1), span = h * 0.34;
    return read.map(([x, v], i) => {
      if (i === read.length - 1) return [x1, gy];
      const u = (x - x0) / (x1 - x0), gather = Math.max(0, (u - 0.55) / 0.45) ** 2.4, natural = band + (v - lo) / (hi - lo) * span;
      return [x, natural + (gy - natural) * gather];
    });
  });
  fields.set(key, field2);
  return field2;
}
function workStage(s, t, q) {
  if (q <= 0) return;
  const [judgeName, assetName, actName] = WORK_NAMES, signalName = L("信号", "Signals"), judge = nameBox(judgeName), signal = nameBox(signalName), stack = place(
    column([judge, box(WORK_SPAN, WORK_BEAM_H), box(WORK_FIELD_W, WORK_FIELD_H), signal], {
      gap: [WORK_JUDGE_GAP, WORK_FIELD_GAP, WORK_SIGNAL_GAP]
    }),
    { x: WORK_FIELD_LEFT, centerY: STAGE_MIDDLE }
  ), [, beamCell, fog] = stack.cells, member = boxAt(fog.x + fog.w, beamCell.y, beamCell.w, beamCell.h), head = member.x, tailX = member.x + member.w, beamY = member.y + member.h / 2, gatherY = fog.y + WORK_FIELD_GATHER, datumY = beamY + WORK_PLUMB_DROP, band = boxAt(
    head + WORK_BAND_INSET,
    datumY + WORK_BAND_GAP,
    tailX - head - WORK_BAND_INSET,
    WORK_BAND_H
  ), plumb = head + WORK_SPAN * WORK_PLUMB_AT, cut = workCut(s) + STAGE_CUT, [judgedAt, assetsAt, actsAt] = ats(s, ["judgments", "assets", "actions"]), [explained, checked, relied, limits] = ats(s, WORK_QUALITIES), bodyAt = Math.max(Math.min(explained, judgedAt), cut + drawTime(gatherY - beamY)), fuseAt = relied, dropAt = Math.max(bodyAt, checked), limitAt = Math.max(dropAt + 0.2, limits, bodyAt + WORK_BODY);
  stroke(
    () => {
      for (const points of fieldOf(fog, gatherY))
        points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    },
    { color: P.line, width: WORK_TRACE_W, alpha: q * WORK_FIELD_TONE }
  );
  path(
    [
      [head, gatherY],
      [head, beamY]
    ],
    { draw: { t, at: cut }, color: P.ink, width: WORK_TRACE_W, alpha: q }
  );
  const body = ramp(t, bodyAt, WORK_BODY), fused = ramp(t, fuseAt, 0.5);
  line(head, beamY, tailX, beamY, {
    color: P.ink,
    width: mix(WORK_TRACE_W, WORK_BEAM_H, body),
    alpha: q,
    cap: "butt"
  });
  for (let i = 1; i <= WORK_SEAMS; i++) {
    const y = beamY - WORK_BEAM_H / 2 + i * WORK_BEAM_H / (WORK_SEAMS + 1), inset = (i - 1) * WORK_JOINT;
    line(head + inset, y, tailX - inset, y, {
      color: P.ground,
      width: WORK_SEAM_W * body,
      alpha: q * body * (1 - fused),
      cap: "butt"
    });
  }
  const dropIn = ramp(t, dropAt, 0.55), datumIn = ramp(t, dropAt + 0.4, 0.5);
  if (dropIn > 0)
    line(plumb, beamY, plumb, beamY + WORK_PLUMB_DROP * dropIn, {
      color: P.evidence,
      width: WORK_TRACE_W,
      alpha: q
    });
  if (datumIn > 0)
    line(plumb - WORK_DATUM_SEED * datumIn, datumY, plumb + WORK_DATUM_SEED * datumIn, datumY, {
      color: P.line,
      width: WEIGHT,
      alpha: q
    });
  const limitIn = ramp(t, limitAt, 0.5), reach = (WORK_BEAM_H / 2 + WORK_PLATE_REACH) * limitIn;
  if (limitIn > 0)
    fill(() => ctx.roundRect(tailX, beamY - reach, WORK_PLATE, reach * 2, 0), {
      color: P.evidence,
      alpha: q
    });
  const records = Math.round(band.w / WORK_BAND_PITCH), pitch = band.w / records, grown = drawnShare({ t, at: assetsAt }, band.w) * band.w, ruleIn = (x) => ease((band.x + grown - x) / Math.min(DRAW_PACE * WORK_RULE_IN, band.x + band.w - x));
  if (grown > 0) {
    fill(() => ctx.roundRect(band.x, band.y, grown, band.h, 0), { color: P.row, alpha: q });
    stroke(
      () => {
        ctx.moveTo(band.x, band.y);
        ctx.lineTo(band.x + grown, band.y);
        ctx.moveTo(band.x, band.y + band.h);
        ctx.lineTo(band.x + grown, band.y + band.h);
      },
      { color: P.line, width: WEIGHT, alpha: q }
    );
    for (let k = 1; k < records; k++) {
      const x = band.x + k * pitch;
      line(x, band.y + 5, x, band.y + band.h - 5, {
        color: P.line,
        width: WEIGHT,
        alpha: q * ruleIn(x)
      });
    }
  }
  const actIn = ramp(t, actsAt, 0.5), actFrom = tailX + WORK_PLATE + WORK_BREAK, actTo = actFrom + (SCREEN.w - WORK_OUT - actFrom) * actIn;
  if (actIn > 0)
    line(actFrom, beamY, actTo, beamY, { color: P.line, width: WORK_TRACE_W, alpha: q });
  nameIn(judgeName, attach(member, judge, { side: "above", gap: WORK_JUDGE_GAP }), {
    alpha: q * arrive(t, judgedAt)
  });
  nameIn(assetName, attach(band, nameBox(assetName), { side: "below", gap: WORK_ASSET_GAP }), {
    alpha: q * arrive(t, assetsAt)
  });
  nameIn(
    actName,
    attach(boxAt(actFrom, beamY, SCREEN.w - WORK_OUT - actFrom), nameBox(actName), {
      side: "above",
      gap: NAME_GAP,
      align: "start"
    }),
    { alpha: q * arrive(t, actsAt) }
  );
  nameIn(signalName, attach(fog, signal, { side: "below", gap: WORK_SIGNAL_GAP }), { alpha: q });
}

// picture/film/scenes/f01/four.js
var FOUR_TEXT = box(1200, 456);
var FOUR_ROWS = 7;
var FOUR_ROW_W = 24;
var FOUR_ROW_STEP = 72;
var FOUR_ROW_SHARE = [1, 1, 0.92, 0.74, 0.88, 1, 0.62];
var FOUR_LEAD_ROWS = [1, 5];
var FOUR_LEAD = 90;
var FOUR_SIZE = 1.5;
var FOUR_PERSON = 1.25 * FOUR_SIZE;
var FOUR_RECORD = box(68 * FOUR_SIZE, 88 * FOUR_SIZE);
var FOUR_ACT = 264;
var FOUR_ACT_TONE = toneShare(P.muted);
var FOUR_ITEM_X = 220;
var FOUR_NAMES = [
  [L("事实", "Facts"), P.evidence],
  [L("责任", "Responsibility"), P.authority],
  // 行动's name carries the annotation tone, never the focus's ink (§4: nothing outside the focus reaches 74%).
  [L("行动", "Action"), P.muted],
  [L("证据", "Evidence"), P.evidence]
];
function fourStage(s, t, q) {
  if (q <= 0) return;
  const apart = at(s, "apart"), things = ats(s, ["facts", "responsibility", "action", "evidence"]), guideName = L("数据部门工作指南", "Data Department Work Guidelines"), guide = place(
    column([box(FOUR_TEXT.w, FOUR_TEXT.h), nameBox(guideName)], {
      gap: NAME_GAP,
      align: "center"
    }),
    { centerX: SCREEN.w / 2, centerY: STAGE_MIDDLE }
  ), [block, guideNameCell] = guide.cells, x0 = block.x, x1 = block.x + block.w, rowY = (i) => block.y + FOUR_ROW_W / 2 + i * FOUR_ROW_STEP, top = rowY(FOUR_LEAD_ROWS[0]), bottom = rowY(FOUR_LEAD_ROWS[1]), leftX = FOUR_ITEM_X, rightX = SCREEN.w - FOUR_ITEM_X, nameAt = (v, cx, y) => {
    const b = nameBox(v);
    return { x: cx - b.w / 2, y, w: b.w, h: b.h };
  };
  const rules = (from, to) => () => {
    for (let i = from; i < to; i++) {
      const reach = FOUR_TEXT.w * FOUR_ROW_SHARE[i], y = rowY(i);
      ctx.moveTo(x0 + FOUR_ROW_W / 2, y);
      ctx.lineTo(x0 + reach - FOUR_ROW_W / 2, y);
    }
  };
  stroke(rules(0, 2), { color: P.ink, width: FOUR_ROW_W, alpha: q });
  stroke(rules(2, FOUR_ROWS), { color: P.ink, width: FOUR_ROW_W, alpha: q });
  nameIn(guideName, guideNameCell, { alpha: q });
  const lead = q * ramp(t, apart - 0.15, 0.4);
  stroke(
    () => {
      for (const y of [top, bottom]) {
        ctx.moveTo(x0 - FOUR_LEAD, y);
        ctx.lineTo(x0, y);
        ctx.moveTo(x1, y);
        ctx.lineTo(x1 + FOUR_LEAD, y);
      }
    },
    { color: P.line, width: WEIGHT, alpha: lead, cap: "butt" }
  );
  const aFacts = q * listArrive(t, things, 0), fact = factBox(FOUR_SIZE);
  factMark(leftX, top, { alpha: aFacts, size: FOUR_SIZE });
  nameIn(FOUR_NAMES[0][0], nameAt(FOUR_NAMES[0][0], leftX, top + fact.h / 2 + NAME_GAP), {
    color: FOUR_NAMES[0][1],
    alpha: aFacts,
    set: "four"
  });
  const aResp = q * listArrive(t, things, 1), person = personBox(FOUR_PERSON);
  personMark(leftX, bottom, { color: P.authority, alpha: aResp, size: FOUR_PERSON });
  nameIn(
    FOUR_NAMES[1][0],
    nameAt(FOUR_NAMES[1][0], leftX, bottom + person.h - person.ay + NAME_GAP),
    {
      color: FOUR_NAMES[1][1],
      alpha: aResp,
      set: "four"
    }
  );
  const aAct = q * listArrive(t, things, 2), grow = ramp(t, things[2] - 0.15, 0.5), actX = x1 + FOUR_LEAD;
  line(actX, top, actX + (FOUR_ACT - FOUR_LEAD) * grow, top, {
    color: P.ink,
    width: WORK_TRACE_W,
    alpha: aAct * FOUR_ACT_TONE,
    cap: "butt"
  });
  nameIn(
    FOUR_NAMES[2][0],
    nameAt(FOUR_NAMES[2][0], x1 + FOUR_ACT / 2, top + WORK_TRACE_W / 2 + NAME_GAP),
    { color: FOUR_NAMES[2][1], alpha: aAct, set: "four" }
  );
  const aEv = q * listArrive(t, things, 3), rec = FOUR_RECORD;
  recordMark(rightX - rec.w / 2, bottom - rec.h / 2, rec.w, rec.h, {
    alpha: aEv,
    color: P.evidence
  });
  nameIn(
    FOUR_NAMES[3][0],
    nameAt(FOUR_NAMES[3][0], rightX, bottom + rec.h / 2 + WEIGHT / 2 + NAME_GAP),
    { color: FOUR_NAMES[3][1], alpha: aEv, set: "four" }
  );
}

// picture/film/scenes/f01/scene.js
var CASE_LEFT = 300;
var CASE_RIGHT = 1600;
var CASE_PERSON = 1.15;
var CASE_DOC = box(58, 74);
var CASE_CARD_W = 360;
var CASE_CARD_H = 290;
var CASE_CARD_GAP = 160;
var CASE_HEADER_TOP = 199;
var CASE_BODY_TOP = 430;
var CASE_BAND_H = 300;
var CASE_SERIES_CY = 170;
var CASE_VENDOR_GAP = 42;
var CASE_TAG_GAP = 40;
var CASE_ROW = place(
  row(
    [
      box(CASE_RIGHT - CASE_LEFT - CASE_CARD_W - CASE_CARD_GAP, CASE_BAND_H),
      box(CASE_CARD_W, CASE_CARD_H)
    ],
    { gap: CASE_CARD_GAP, align: "bottom" }
  ),
  { x: CASE_LEFT, y: CASE_BODY_TOP }
);
var [CASE_BAND, CASE_CARD] = CASE_ROW.cells;
var CHART = chartOf({
  x0: CASE_BAND.x,
  x1: CASE_BAND.x + CASE_BAND.w,
  axis: CASE_BAND.y + CASE_BAND.h,
  cy: CASE_BAND.y + CASE_SERIES_CY
});
var WAY_PAD = 12;
var voiceCut = (s) => s.voice_start - STAGE_CUT;
function caseStage(s, t, q) {
  if (q <= 0) return;
  const c = CHART, [who, prices, run, strong] = ats(s, ["researcher", "prices", "backtest", "strong"]), [vendor, corrected2, republished, used] = ats(s, ["vendor", "corrected", "republished", "used"]), [shown, where, extended] = ats(s, ["illustrative", "where", "extended"]);
  const whoIn = q * arrive(t, Math.min(who, s.voice_start - 0.1)), vendorIn = q * arrive(t, vendor), personName = L("研究员", "Researcher"), person = place(
    column([personBox(CASE_PERSON), nameBox(personName)], { gap: NAME_GAP, align: "center" }),
    { centerX: SCREEN.w / 2, y: CASE_HEADER_TOP }
  ), [personCell, personNameCell] = person.cells, personX = personCell.x + personCell.ax, personY = personCell.y + personCell.ay;
  personMark(personX, personY, { color: P.authority, alpha: whoIn, size: CASE_PERSON });
  nameIn(personName, personNameCell, { alpha: whoIn });
  const strategy = s.words.find((w) => w.text.replace(/\W/g, "") === "strategy"), chartAt = run < prices && strategy ? strategy.start : prices - 0.4, chartIn = q * arrive(t, chartAt), fixed = arrive(t, corrected2);
  axes(c, chartIn);
  line(c.x1, c.axis, CASE_CARD.x + CASE_CARD.w, c.axis, {
    color: P.line,
    width: WEIGHT,
    alpha: chartIn
  });
  correction(c, chartIn * fixed, { published: 0.62 });
  trace(c.published(), { alpha: chartIn * (1 - fixed) });
  const pricesName = L("历史价格", "Historical prices");
  nameIn(
    pricesName,
    attach(CASE_BAND, nameBox(pricesName), { side: "above", gap: NAME_GAP, align: "start" }),
    { align: "left", alpha: chartIn }
  );
  const vendorName = L("数据供应商", "Data vendor"), vendorGroup = place(
    row([documentBox(CASE_DOC.w, CASE_DOC.h), nameBox(vendorName)], {
      gap: CASE_VENDOR_GAP,
      align: "middle"
    }),
    { x: c.x0, y: CASE_HEADER_TOP }
  ), [docCell, vendorNameCell] = vendorGroup.cells;
  documentMark(docCell.x + docCell.ax, docCell.y + docCell.ay, CASE_DOC.w, CASE_DOC.h, {
    color: P.evidence,
    alpha: vendorIn,
    rows: 2
  });
  nameIn(vendorName, vendorNameCell, { align: "left", alpha: vendorIn });
  const card = CASE_CARD, cardAt = en ? run : run - 0.6, cardIn = q * arrive(t, cardAt), left = card.x;
  const [first, second] = [Math.min(where, extended), Math.max(where, extended)];
  backtestCard(left, card.y, card.w, card.h, {
    alpha: cardIn,
    draw: { t, at: cardAt + 0.1 },
    on: ramp(t, used, at(s, "used", { end: true }) - used),
    dashed: ramp(t, first, 0.45)
  });
  beats(t, personX, personY, 50, [shown], { color: P.authority, alpha: whoIn });
  beats(
    t,
    docCell.x + docCell.w / 2,
    docCell.y + docCell.h / 2,
    58,
    [at(s, "illustrative", { end: true })],
    {
      color: P.evidence,
      alpha: vendorIn
    }
  );
  link(personX, person.y + person.h + WAY_PAD, left + card.w / 2, card.y, {
    route: "vhv",
    mid: (person.y + person.h + WAY_PAD + card.y) / 2,
    color: P.line,
    width: WEIGHT,
    alpha: cardIn,
    draw: { t, at: cardAt }
  });
  const strongName = L("看上去很好", "Looks strong");
  nameIn(strongName, attach(card, nameBox(strongName), { side: "below", gap: NAME_GAP }), {
    alpha: q * arrive(t, strong)
  });
  extensionTag(card.x + card.w, card.y - CASE_TAG_GAP, q * ramp(t, second, 0.4));
  const [a, b] = c.window, stretchTop = Math.min(
    ...c.revised(a, b).map(([, y]) => y),
    ...c.published(a, b).map(([, y]) => y)
  );
  const correctedName = L("更正", "Corrected");
  nameIn(
    correctedName,
    attach(boxAt(a, stretchTop, b - a, 0), nameBox(correctedName), {
      side: "above",
      gap: NAME_GAP
    }),
    { color: P.unknown, alpha: q * arrive(t, corrected2) }
  );
  const againIn = q * arrive(t, republished);
  republication(c, againIn);
  const republishedName = L("重新发布", "Republished");
  nameIn(
    republishedName,
    attach(boxAt(c.republished, c.axis - TICK, 0, 2 * TICK), nameBox(republishedName), {
      side: "below",
      gap: NAME_GAP
    }),
    { color: P.unknown, alpha: againIn }
  );
  link(c.x1 + WAY_PAD, card.y + card.h / 2, left, card.y + card.h / 2, {
    color: P.unknown,
    width: WEIGHT,
    alpha: q * arrive(t, used),
    draw: { t, at: used }
  });
  illustrative(q * arrive(t, shown));
}
var THEN_LEFT = 365;
var THEN_RIGHT = 1605;
var THEN_AXIS = 665;
var THEN_CY = 505;
var THEN_RING = 36;
var THEN_RING_GAP = 48;
var THEN_BRACKET_GAP = 26;
var THEN_BRACKET_LEG = 14;
var THEN_TODAY_GAP = 132;
var WIDE = chartOf({
  x0: THEN_LEFT,
  x1: THEN_RIGHT,
  axis: THEN_AXIS,
  cy: THEN_CY,
  sy: 1.2
});
function thenStage(s, t, q) {
  if (q <= 0) return;
  const c = WIDE, [each, available, today, then] = ats(s, ["each-time", "available", "today", "then"]);
  axes(c, q);
  correction(c, q, { published: 0.62 });
  const lit = at(s, "department"), pulse = Math.sin(Math.PI * Math.min(1, Math.max(0, (t - lit) / 1.2))), [wa, wb] = c.window;
  for (const part of [c.published(c.x0, wa), c.published(wb, c.x1)])
    path(part, { color: P.evidence, alpha: q * pulse, width: WEIGHT + 4 * pulse });
  republication(c, q);
  const republishedName = L("重新发布", "Republished");
  nameIn(
    republishedName,
    attach(boxAt(c.republished, c.axis - TICK, 0, 2 * TICK), nameBox(republishedName), {
      side: "below",
      gap: NAME_GAP
    }),
    { color: P.unknown, alpha: q }
  );
  illustrative(q);
  const decIn = q * arrive(t, saidAt(s, "decisions", L("决策", "decisions"))), [d0, d1, d2] = c.decisions, bracket2 = attach(boxAt(d0, c.axis, d2 - d0, 0), box(d2 - d0, THEN_BRACKET_LEG), {
    side: "below",
    gap: THEN_BRACKET_GAP
  }), under = bracket2.y + bracket2.h;
  stroke(
    () => {
      for (const x of c.decisions) {
        ctx.moveTo(x, bracket2.y);
        ctx.lineTo(x, under);
      }
      ctx.moveTo(d0, under);
      ctx.lineTo(d2, under);
    },
    { color: P.authority, width: WEIGHT, alpha: decIn }
  );
  const decisionName = L("决策", "Decisions");
  nameIn(
    decisionName,
    attach(boxAt(d1, under), nameBox(decisionName), { side: "below", gap: NAME_GAP }),
    {
      color: P.authority,
      alpha: decIn
    }
  );
  const rings = c.decisions.map(
    (x) => attach(boxAt(x, c.top), box(THEN_RING, THEN_RING), { side: "above", gap: THEN_RING_GAP })
  );
  const ringIn = q * arrive(t, Math.min(each, available));
  if (ringIn > 0)
    stroke(
      () => {
        for (const r of rings) {
          const x = r.x + r.w / 2;
          ctx.moveTo(x, c.axis);
          ctx.lineTo(x, r.y + r.h);
          ctx.moveTo(r.x + r.w, r.y + r.h / 2);
          ctx.ellipse(x, r.y + r.h / 2, r.w / 2, r.h / 2, 0, 0, Math.PI * 2);
        }
      },
      { color: P.evidence, width: WEIGHT, alpha: ringIn, dash: [8, 7] }
    );
  const availableName = L("当时可得", "Available then");
  nameIn(
    availableName,
    attach(rings[1], nameBox(availableName), { side: "above", gap: NAME_GAP }),
    {
      color: P.evidence,
      alpha: ringIn
    }
  );
  const todayIn = q * arrive(t, today), thenIn = q * arrive(t, then), todayName = L("更正后的序列", "The corrected series"), last = rings[rings.length - 1], todayCell = attach(last, nameBox(todayName), { side: "right", gap: THEN_TODAY_GAP }), hang = Math.max(
    last.x + last.w + WAY_PAD,
    Math.min(todayCell.x + todayCell.w / 2, c.republished - 40)
  ), foot = c.revised(hang, hang)[0][1], from = last.x + last.w + WAY_PAD, to = todayCell.x - WAY_PAD;
  nameIn(todayName, todayCell, { align: "left", alpha: todayIn });
  link(hang, todayCell.y + todayCell.h + WAY_PAD, hang, foot, {
    color: P.line,
    width: WEIGHT,
    alpha: todayIn,
    draw: { t, at: today }
  });
  const middle = last.y + last.h / 2;
  line(from, middle, to, middle, { color: P.line, width: WEIGHT, alpha: thenIn });
  cross((from + to) / 2, middle, 26, { alpha: thenIn, width: WEIGHT });
}
scenes["01"] = function(s, t) {
  const first = voiceCut(s);
  const needs = at(s, "simulates"), work = workCut(s), four = at(s, "guidelines");
  caseStage(s, t, stageIn(t, first) * stageOut(t, needs));
  thenStage(s, t, stageIn(t, needs) * stageOut(t, work));
  workStage(s, t, stageIn(t, work) * stageOut(t, four));
  fourStage(s, t, stageIn(t, four));
};
scenes["01"].outside = function(s, t) {
  const title = stageOut(t, voiceCut(s));
  if (title > 0) titleSignature(title, title);
};

// picture/film/scenes/f02/values.js
var ids = (s, names) => names.map((v) => at(s, v));
var H = { left: 700, right: 1220, cx: 960, cy: 540, top: 386, bottom: 694 };
var PLACE2 = [
  [H.left, -1],
  [H.right, -1],
  [H.left, 1],
  [H.right, 1]
];
function valueStage(s, t, q) {
  if (q <= 0) return;
  const lead = q * arrive(t, at(s, "value"));
  const heading = L("数据工作的价值", "The value of data work"), half = measure(heading) / 2 + 24;
  nameText(heading, H.cx, H.cy, { alpha: lead });
  const rail = { color: P.line, width: WEIGHT, alpha: lead };
  line(H.left, H.cy, H.cx - half, H.cy, rail);
  line(H.cx + half, H.cy, H.right, H.cy, rail);
  for (const x of [H.left, H.right]) line(x, H.top, x, H.bottom, rail);
  const items = ids(s, ["file", "table", "report", "process"]);
  [
    L("一个文件", "A file"),
    L("一张表", "A table"),
    L("一份报告", "A report"),
    L("启动一个流程", "A process started")
  ].forEach((name, i) => {
    const a = q * listArrive(t, items, i), [x, side] = PLACE2[i], my = side < 0 ? H.top - 48 : H.bottom + 48;
    if (i === 0) documentMark(x - 34, my - 44, 68, 88, { alpha: a, rows: 2 });
    if (i === 1) tableMark(x - 50, my - 35, 100, 70, { alpha: a });
    if (i === 2) documentMark(x - 40, my - 44, 80, 88, { alpha: a, rows: 4 });
    if (i === 3) {
      line(x - 60, my, x + 60, my, {
        color: P.line,
        width: WEIGHT,
        alpha: a
      });
      for (const dx of [-60, 0, 60]) dot(x + dx, my, 12, { color: P.ink, alpha: a });
    }
    refusedName(name, x, my + side * 72, { alpha: a, set: "not-value" });
  });
}

// picture/film/scenes/f02/contract.js
var ids2 = (s, names) => names.map((v) => at(s, v));
var AXIS = L(972, 990);
var HALF_PITCH = L(182, 198);
var FAILURE_PLACES = [530, 700].flatMap((y) => [
  [AXIS - HALF_PITCH, y],
  [AXIS + HALF_PITCH, y]
]);
var RULE_ENDS = [AXIS - L(400, 455), AXIS + L(400, 455)];
var FAILURE_RULE_Y = 870;
var BUILT = /* @__PURE__ */ new Set(["reasoning-q", "no-one"]);
function noteTimes(s, notes) {
  const times = [];
  for (let k = 0; k < notes.length; ) {
    const id = notes[k][1], group = [];
    while (k < notes.length && notes[k][1] === id) group.push(notes[k++][0]);
    times.push(...BUILT.has(id) ? partTimes(s, id, group) : group.map(() => at(s, id)));
  }
  return times;
}
var CARD_W = L(340, 368);
var CARD_H = 156;
function contractStage(s, t, q) {
  if (q <= 0) return;
  const lead = q * arrive(t, at(s, "contract"));
  documentMark(AXIS - 55, 199, 110, 140, { alpha: lead, rows: 5 });
  nameText(L("工作质量契约", "Work-quality contract"), AXIS, 396, {
    alpha: lead
  });
  const names = ids2(s, ["reasoning", "patch", "communication", "ai"]), four = at(s, "four-failures"), countAt = en ? Math.max(at(s, "contract"), four - 1.3) : partTimes(s, "four-failures", ["针对"])[0] - 0.25, head = q * arrive(t, countAt), count = L("四种失败", "Four failures"), PIPS = { pitch: 34, n: 4 }, group = measure(count) + 24 + (PIPS.n - 1) * PIPS.pitch + 18, from = AXIS - group / 2;
  nameText(count, from, FAILURE_RULE_Y, {
    align: "left",
    color: P.unknown,
    alpha: head
  });
  pips(
    AXIS + group / 2 - 9 - (PIPS.n - 1) * PIPS.pitch / 2,
    FAILURE_RULE_Y,
    PIPS.n,
    names.map((w) => ramp(t, w - 0.1, 0.35)),
    { alpha: head, color: P.unknown }
  );
  const rule = {
    color: P.line,
    width: WEIGHT,
    alpha: q * arrive(t, Math.max(at(s, "contract"), countAt - 0.4))
  };
  line(RULE_ENDS[0], FAILURE_RULE_Y, from - 24, FAILURE_RULE_Y, rule);
  line(AXIS + group / 2 + 24, FAILURE_RULE_Y, RULE_ENDS[1], FAILURE_RULE_Y, rule);
  const failures = [
    [
      L("推理混乱", "Disordered reasoning"),
      L(
        [
          ["把事实", "reasoning-q"],
          ["和选择", "reasoning-q"],
          ["混为一谈", "reasoning-q"]
        ],
        [
          ["confuses facts ", "reasoning-q"],
          ["with ", "reasoning-q"],
          ["choices", "reasoning-q"]
        ]
      )
    ],
    [
      L("临时修补", "A quick fix"),
      L(
        [["背后的机制原封不动", "patch-q"]],
        [
          ["leaves the underlying ", "patch-q"],
          ["mechanism untouched", "patch-q"]
        ]
      )
    ],
    [
      L("沟通", "Communication"),
      L(
        [
          ["没有人", "no-one"],
          ["能够决定", "no-one"],
          ["或行动", "no-one"]
        ],
        [
          ["leaves no one able ", "no-one"],
          ["to decide ", "no-one"],
          ["or act", "no-one"]
        ]
      )
    ],
    [
      L("人工智能", "AI"),
      L(
        [
          ["只增加材料，", "material"],
          ["判断和结果", "material-q"],
          ["并没有因此更可靠", "material-q"]
        ],
        [
          ["produces more material ", "material"],
          ["without making judgment ", "material-q"],
          ["or outcomes more reliable", "material-q"]
        ]
      )
    ]
  ];
  const noteLines = failures.map(
    ([, notes]) => growTexts(
      notes.map(([v]) => v),
      CARD_W - 36,
      NOTE
    ).length
  ), pad = (i) => (CARD_H - labelSize(LABEL) - 9 - blockHeight(Math.max(noteLines[i & 2], noteLines[i | 1]), NOTE)) / 2;
  failures.forEach(([name, notes], i) => {
    const a = q * listArrive(t, names, i), [x, y] = FAILURE_PLACES[i], top = y - CARD_H / 2, nameY = top + pad(i) + labelSize(LABEL) / 2;
    box2(x - CARD_W / 2, top, CARD_W, CARD_H, {
      fill: P.row,
      stroke: P.line,
      width: WEIGHT,
      alpha: a
    });
    nameText(name, x, nameY, { alpha: a, set: "failures" });
    growName(
      t,
      notes.map(([v]) => v),
      noteTimes(s, notes),
      x,
      nameY + labelSize(LABEL) / 2 + 9,
      {
        align: "center",
        valign: "top",
        width: CARD_W - 36,
        size: NOTE,
        color: P.muted,
        alpha: q,
        build: true
      }
    );
  });
}

// picture/film/scenes/f02/nine.js
var ids3 = (s, names) => names.map((v) => at(s, v));
var SIX = [
  L("信息采集", ["Information", "acquisition"]),
  L("开发生产", ["Development", "and production"]),
  // One line each in English (the wrapping rule, second pass of 27 November): neither name has a two-line break that
  // keeps it, so the English grid's columns are wide enough to hold them (GRID).
  L("分析建模", "Analysis and modeling"),
  L("数据科学", "Data science"),
  L("平台工程", "Platform engineering"),
  L("基础设施", "Infrastructure")
];
var THREE = [
  L("范式研究", "Paradigm research"),
  L("产品治理", "Product governance"),
  L("运营交付", "Operations and delivery")
];
var GRID = {
  left: L(240, 120),
  right: L(1680, 1800),
  top: 360,
  names: 414,
  base: 470,
  bandTop: 484,
  band: 50,
  pitch: 60,
  bottom: 650
};
function nineStage(s, t, q) {
  if (q <= 0) return;
  const [count, six, three, methods, tradeoffs, binds] = ids3(s, [
    "this-contract",
    "six",
    "three",
    "methods",
    "tradeoffs",
    "binds"
  ]), head = q * arrive(t, count), pitch = (GRID.right - GRID.left) / 6, columnAt = (k) => arriveAt(six) + 0.15 + 0.25 * k, bandAt = (k) => arriveAt(three) + 0.15 + 0.25 * k;
  nameText(L("全部九类职能", "The department’s functions"), 960, 292, {
    alpha: head
  });
  pips(
    960,
    334,
    9,
    [
      ...SIX.map((_, k) => ramp(t, columnAt(k) - 0.1, 0.35)),
      ...THREE.map((_, k) => ramp(t, bandAt(k) - 0.1, 0.35))
    ],
    { alpha: head }
  );
  stroke(
    () => {
      for (let k = 0; k <= 6; k++) {
        ctx.moveTo(GRID.left + k * pitch, GRID.top);
        ctx.lineTo(GRID.left + k * pitch, k % 6 ? GRID.base - 10 : GRID.bottom);
      }
    },
    { color: P.line, width: WEIGHT, alpha: head }
  );
  SIX.forEach((name, k) => {
    nameText(name, GRID.left + (k + 0.5) * pitch, GRID.names, {
      alpha: q * ramp(t, columnAt(k) - 0.15, 0.4),
      size: NOTE,
      set: "six"
    });
  });
  link(GRID.left, GRID.base, GRID.right, GRID.base, {
    width: WEIGHT,
    alpha: q * arrive(t, tradeoffs),
    draw: { t, at: tradeoffs },
    end: false
  });
  const wide = ramp(t, arriveAt(methods), 0.4);
  THREE.forEach((name, k) => {
    const a = q * ramp(t, bandAt(k) - 0.15, 0.4), y = GRID.bandTop + k * GRID.pitch;
    box2(GRID.left, y, GRID.right - GRID.left, GRID.band, {
      fill: P.row,
      alpha: a,
      radius: 6
    });
    for (const [color, share] of [
      [P.line, 1 - wide],
      [P.ink, wide]
    ])
      if (share > 0)
        box2(GRID.left, y, GRID.right - GRID.left, GRID.band, {
          stroke: color,
          width: WEIGHT,
          alpha: a * share,
          radius: 6
        });
    nameText(name, 960, y + GRID.band / 2, {
      alpha: a,
      size: NOTE,
      set: "three"
    });
  });
  const reach = q * arrive(t, binds), member = q * arrive(t, at(s, "members"));
  nameText(
    L(
      "责任领域，不是下设部门或组织架构图",
      "Areas of responsibility, not departments or an organization chart"
    ),
    960,
    // 7 px lower (035i), halfway between the third band (it stood 12 px under it) and the bracket that joins it on
    // "binds": 19 px from each.
    687,
    {
      color: P.muted,
      alpha: q * arrive(t, three) * (1 - member / Math.max(q, 1e-6)),
      size: NOTE
    }
  );
  const bound = q * arrive(t, at(s, "agents"));
  stroke(
    () => {
      ctx.moveTo(GRID.left, 704);
      ctx.lineTo(GRID.left, 720);
      ctx.lineTo(GRID.right, 720);
      ctx.lineTo(GRID.right, 704);
      ctx.moveTo(760, 720);
      ctx.lineTo(760, 734);
      ctx.moveTo(1160, 720);
      ctx.lineTo(1160, 734);
    },
    { color: P.line, width: WEIGHT, alpha: reach }
  );
  link(760, 734, 760, 742, { width: WEIGHT, alpha: member });
  link(1160, 734, 1160, 742, { width: WEIGHT, alpha: bound });
  personMark(760, 772, { alpha: member, size: 1.1 });
  nameText(L("部门成员", "Members"), 760, 826, { alpha: member });
  agentMark(1160, 770, { alpha: bound, size: 1.2 });
  nameText(L("智能体", "Agents"), 1160, 826, { alpha: bound });
}

// picture/film/scenes/f02/loop.js
var ids4 = (s, names) => names.map((v) => at(s, v));
var MOVES = [
  ["frame", L("界定", "Framing")],
  ["analyse", L("分析", "Analysis")],
  ["decide", L("决定", "Decision")],
  ["execute", L("执行", "Execution")],
  ["verify", L("核验", "Verification")],
  ["learn", L("学习", "Learning")]
];
var RING = { x: 960, y: 500, r: 240 };
var angle = (i) => -Math.PI / 2 + i * Math.PI / 3;
function loopStage(s, t, q) {
  if (q <= 0) return;
  const whens = ids4(
    s,
    MOVES.map(([id]) => id)
  ), work = q * arrive(t, at(s, "work"));
  stroke(
    () => {
      for (let i = 0; i < 6; i++) {
        const gap = 0.16;
        ctx.moveTo(
          RING.x + RING.r * Math.cos(angle(i) + gap),
          RING.y + RING.r * Math.sin(angle(i) + gap)
        );
        ctx.ellipse(RING.x, RING.y, RING.r, RING.r, 0, angle(i) + gap, angle(i + 1) - gap);
      }
    },
    { color: P.line, width: WEIGHT, alpha: work }
  );
  backtestCard(RING.x - 100, RING.y - 90, 180, 120, {
    alpha: work,
    name: 0,
    on: 1,
    rise: 50
  });
  illustrative(work);
  nameText(L("一项工作", "One piece of work"), RING.x - 10, RING.y + 58, {
    alpha: work
  });
  const judged = q * arrive(t, at(s, "changes")), reviewed = q * arrive(t, at(s, "review"));
  balanceMark(RING.x + 140, RING.y - 26, {
    alpha: Math.max(0, judged - reviewed)
  });
  balanceMark(RING.x + 140, RING.y - 26, {
    alpha: reviewed,
    color: P.authority
  });
  MOVES.forEach(([, name], i) => {
    const a = q * listArrive(t, whens, i), x = RING.x + RING.r * Math.cos(angle(i)), y = RING.y + RING.r * Math.sin(angle(i));
    dot(x, y, 14, { color: P.ink, alpha: a });
    beats(t, x, y, 24, [at(s, "guide")], { alpha: a });
    const c = Math.cos(angle(i)), side = c > 0.3 ? "right" : c < -0.3 ? "left" : "center";
    nameText(
      name,
      side === "right" ? x - 40 : side === "left" ? x + 40 : x,
      side === "center" ? y - Math.sign(y - RING.y) * 44 : y,
      {
        alpha: a,
        size: NOTE,
        align: side,
        valign: side === "center" ? y < RING.y ? "top" : "bottom" : "middle",
        set: "moves"
      }
    );
  });
  const shown = reviewed, pieces = L(["受影响的判断", "必须重新审视"], ["The affected judgment ", "must be reviewed"]), whole = measure(pieces.join("")), left = RING.x + 12 - whole / 2;
  pieces.reduce((x, piece) => {
    nameText(piece.trim(), x, 852, { align: "left", color: P.authority, alpha: shown });
    return x + measure(piece);
  }, left);
  force("must", left - 24, 852, 36, shown);
}

// picture/film/scenes/f02/map.js
var ids5 = (s, names) => names.map((v) => at(s, v));
var MAP_Y = 542;
var ASK_DY = 12;
function mapStage(s, t, q) {
  if (q <= 0) return;
  const [use, ask, open, entry, own, governs] = ids5(s, [
    "use",
    "question",
    "next-page",
    "entry",
    "own-text",
    "governs"
  ]), pages = q * arrive(t, use), lead = q * arrive(t, ask);
  const question = L("手头的工作问题", "The work question at hand"), width = 50 + measure(question);
  personMark(960 - width / 2 + 14, 294 + ASK_DY, { alpha: lead });
  nameText(question, 960 - width / 2 + 50, 306 + ASK_DY, { align: "left", alpha: lead });
  const spoken2 = s.anchors["own-text"], inked = [...Array(8)].map((_, i) => ramp(t, own + (spoken2.end - own) * i / 8, 0.3));
  pageMap(MAP_Y, {
    alpha: pages,
    lit: 0,
    lift: ramp(t, arriveAt(open), 0.45),
    inked
  });
  const tile2 = tileAt(0, MAP_Y);
  link(960 - width / 2 + 14, 330 + ASK_DY, tile2.x + tile2.w / 2, tile2.y, {
    route: "vhv",
    mid: 376 + ASK_DY,
    color: P.authority,
    width: WEIGHT,
    alpha: q * arrive(t, open),
    draw: { t, at: open }
  });
  const film2 = q * arrive(t, at(s, "film-is")), door = q * arrive(t, entry);
  filmMark(560, MAP_Y + 210, { alpha: film2 });
  nameText(L("本片", "The film"), 604, MAP_Y + 210, {
    align: "left",
    alpha: film2
  });
  link(560, MAP_Y + 186, 560, MAP_Y + 111, {
    width: WEIGHT,
    alpha: door,
    draw: { t, at: entry }
  });
  nameText(L("入口", "An entry point"), 580, MAP_Y + 148, {
    align: "left",
    alpha: door,
    size: NOTE
  });
  const rule = q * arrive(t, governs), text2 = L("以指南原文为准", "The guidelines’ text governs");
  sealMark(1120, MAP_Y + 210, 22, { alpha: rule });
  nameText(text2, 1160, MAP_Y + 210, {
    align: "left",
    color: P.authority,
    alpha: rule
  });
}

// picture/film/scenes/f02/scene.js
var ids6 = (s, names) => names.map((v) => at(s, v));
scenes["02"] = function(s, t) {
  const [contract, nine, work, map] = ids6(s, ["contract", "this-contract", "work", "use"]);
  valueStage(s, t, stageOut(t, contract));
  contractStage(s, t, stageIn(t, contract) * stageOut(t, nine));
  nineStage(s, t, stageIn(t, nine) * stageOut(t, work));
  loopStage(s, t, stageIn(t, work) * stageOut(t, map));
  mapStage(s, t, stageIn(t, map));
};

// picture/film/scenes/f03/scene.js
var ids7 = (s, names) => names.map((v) => at(s, v));
var Q = {
  dy: 36,
  seriesX: L(482, 520),
  seriesW: L(540, 500),
  cardX: L(1156, 1140),
  xs: L([790, 1130], [650, 1270]),
  // The rail and everything under it 20 px lower (was 613, 642, 671 and 706): 「看上去很好的结果」 stood 13 px under its
  // card and 14 px over the rail, between the two and belonging to either (the Chinese reading of the 85ea26e9 preview,
  // finding 7; 04 opens on the same places).
  // The rail and the questions 20 px lower, as the Chinese reading of the 85ea26e9 preview asks (finding 7), changes the
  // stage's box and is not made: all four places 20 px lower (633, 662, 691, 726) read 55.6 px below y 510 for 6.9 s
  // (the engine's off_centre_vertical, ch1-5 122.30-129.17 and 176.63-180.80 s); the case 20 px higher to answer it read
  // -69.4 px on the stage's opening (118.87-121.30 s); with the case left as it stood, the rail crossed the columns'
  // names (graphic_collisions at 125.67, 176.63 and 176.77 s).
  // 035i, Chinese: the name stays under its card, and the rail no longer runs under it: the two columns stand 340 px
  // apart (790 and 1130, were 690 and 1230), so the rail ends 40 px left of the name, and 「行动依据」 and 「事实依据」,
  // which stand on 「两个问题」's row in 04, keep 56 px from it; the card 64 px further right (1156) and the series 70 px
  // further left and 40 px wider (482 to 1022), so the case alone holds the engine's mass at +74 px (was +60), under
  // rule 3's 90. The name stays under the card, not inside or over it: it is the case's lowest mark while the case
  // stands alone, and the case's box and the whole stage's both stand within 50 px of y 510 only with it there (inside
  // the card, the case alone's lit box reads -70 px for 2.6 s). English keeps its places: its column names leave no
  // room to bring the columns in (its 04 row would stand 26 px apart).
  rail: 613,
  two: 642,
  dividerTop: 671,
  cy: 706
};
var CHART_Q = chartOf({
  x0: Q.seriesX,
  x1: Q.seriesX + Q.seriesW,
  axis: 500 + Q.dy,
  cy: 430 + Q.dy,
  sy: 0.4
});
function questionsStage(s, t, q) {
  if (q <= 0) return;
  const [result, who, what, act] = ids7(s, ["result", "who", "what", "act"]), caseIn = q * opens(t, s), named = q * arrive(t, result);
  miniSeries(CHART_Q, caseIn);
  backtestCard(Q.cardX, 350 + Q.dy, 260, 170, {
    alpha: caseIn,
    name: 0,
    on: 1,
    dashed: 1
  });
  extensionTag(Q.cardX + 260, 322 + Q.dy, caseIn);
  link(CHART_Q.x1 + 8, 435 + Q.dy, Q.cardX, 435 + Q.dy, {
    color: P.unknown,
    width: WEIGHT,
    alpha: caseIn
  });
  nameText(L("看上去很好的结果", "The strong result"), Q.cardX + 130, 548 + Q.dy, {
    alpha: named
  });
  illustrative(caseIn);
  const asked = q * arrive(t, at(s, "two"));
  nameText(L("两个问题", "Two questions"), 960, Q.two, { alpha: asked });
  stroke(
    () => {
      ctx.moveTo(960, 530 + Q.dy);
      ctx.lineTo(960, Q.rail);
      ctx.moveTo(Q.xs[0], Q.rail);
      ctx.lineTo(Q.xs[1], Q.rail);
    },
    { color: P.line, width: WEIGHT, alpha: asked }
  );
  const person = authorityColumns(Q.cy, {
    divider: q * arrive(t, what),
    dividerTop: Q.dividerTop,
    xs: Q.xs,
    who: q * arrive(t, who),
    what: q * arrive(t, what),
    act: q * arrive(t, act)
  });
  beats(t, person.x, person.y, 34, [at(s, "answers")], { alpha: q * arrive(t, who) });
}
var RUNG = { w: 640, h: 84, top: 318, pitch: 104 };
var RANK_IDS = ["law", "owner", "contracts", "plans"];
function orderStage(s, t, q) {
  if (q <= 0) return;
  const order = at(s, "order"), lead = q * arrive(t, order);
  nameText(L("行动依据", "Authority to act"), 960, 200, {
    color: P.authority,
    alpha: q
  });
  ruleRow(L("必须遵循的次序", "An order that must be applied"), 960, 262, lead, { size: 26 });
  rails(620, 1300, 300, 740, lead);
  const ranks = ids7(s, RANK_IDS);
  [
    L(
      ["法律、法规、安全要求", "和公司的强制政策"],
      ["Law, regulation, security requirements", "and mandatory company policy"]
    ),
    L(
      ["经授权的负责人对", "当前事项的明确决定"],
      ["The explicit decision of the authorized", "owner for the current matter"]
    ),
    L(
      ["有效的契约、政策、", "规范和决策记录"],
      ["Effective contracts, policies,", "specifications and decision records"]
    ),
    L("工作计划、临时约定和个人偏好", [
      "Work plans, provisional agreements",
      "and personal preferences"
    ])
  ].forEach((name, i) => {
    const a = q * listArrive(t, ranks, i), y = RUNG.top + i * RUNG.pitch;
    box2(960 - RUNG.w / 2, y, RUNG.w, RUNG.h, {
      fill: P.row,
      stroke: P.line,
      width: WEIGHT,
      alpha: a
    });
    const lines = Array.isArray(name) ? name : [name];
    builtLabel(t, lines, spanParts(s, RANK_IDS[i], lines.length), 960, y + RUNG.h / 2, {
      alpha: a / Math.max(arrive(t, ranks[i]), 1e-6),
      set: "ranks"
    });
  });
}
var ROW_Y = [330, 425, 520, 615, 710];
var GUTTER = L([930, 990], [972, 1032]);
var endingAt = (widths, gaps) => GUTTER[0] - widths.reduce((a, b) => a + b, 0) - gaps.reduce((a, b) => a + b, 0);
var textLeft = () => GUTTER[1] + 24;
function mustFrom(v, y, t, rows, i, q, joins = []) {
  const lines = Array.isArray(v) ? v : [v], level = q * listLevel(t, rows, i), joined = joins.reduce((n, when) => n + arrive(t, when), 0), step = labelSize(NOTE) * LEADING;
  force(
    "must",
    GUTTER[1],
    y - step * (lines.length - 1 - joined) / 2,
    rowBar(NOTE, joined),
    level * arrive(t, rows[i])
  );
  builtLabel(t, lines, [rows[i], ...joins], textLeft(), y, {
    alpha: level,
    size: NOTE,
    align: "left"
  });
}
function limitsStage(s, t, q) {
  if (q <= 0) return;
  const [noWaive, establish, first, selfGrant, expertise, grantsNo, word] = ids7(s, [
    "no-waive",
    "establish",
    "decide-first",
    "self-grant",
    "expertise",
    "grants-no",
    "authority-word"
  ]), projects = at(s, "projects"), lead = q * arrive(t, projects), rows = [
    noWaive,
    L(establish, Math.max(at(s, "waive"), establish - 1.3)),
    first,
    selfGrant,
    expertise
  ];
  rails(480, 1440, 280, 760, lead);
  const clarify = L("细化这个次序", "Clarify this order"), clarifyAt = endingAt([40, measure(clarify, NOTE)], [20]), refusedAt = en ? saidAt(s, "no-waive", "authority") : noWaive, alone = 960 - (60 + measure(clarify, NOTE)) / 2 - clarifyAt, clarifyLeft = clarifyAt + alone * (1 - glide(t, arriveAt(refusedAt) - glideTime(alone), alone));
  documentMark(clarifyLeft, ROW_Y[0] - 26, 40, 52, { alpha: lead, rows: 2 });
  nameText(clarify, clarifyLeft + 60, ROW_Y[0], {
    align: "left",
    alpha: lead,
    size: NOTE
  });
  refusedName(
    L("授予豁免义务的权限", ["Authority to waive", "an obligation"]),
    textLeft(),
    ROW_Y[0],
    { align: "left", alpha: q * arrive(t, refusedAt), size: NOTE }
  );
  nameText(L("豁免一项义务", "Waive an obligation"), GUTTER[0], ROW_Y[1], {
    align: "right",
    color: P.unknown,
    alpha: q * arrive(t, at(s, "waive")),
    size: NOTE
  });
  mustFrom(
    L(
      ["在行动之前确立这项权限", "并解决所有冲突"],
      ["Established, and any conflict", "resolved, before acting"]
    ),
    ROW_Y[1],
    t,
    rows,
    1,
    q,
    [saidAt(s, "establish", L("并解决所有冲突", "resolved"))]
  );
  const when = at(s, "conflict-when"), whenEnd = at(s, "conflict-when", { end: true }), rulesAt = L(when, when + 0.35 * (whenEnd - when)), conflictAt = L(whenEnd - 0.5, when);
  const rulesName = L("项目规则", "Project rules"), conflictName = L("冲突", "A conflict"), rw = measure(rulesName, NOTE), cw = measure(conflictName, NOTE), rowGap = L(40, 14), groupLeft = endingAt([36, rw, cw], [16, rowGap]), [docX, rulesX, conflictX] = L(
    [groupLeft, groupLeft + 52, groupLeft + 52 + rw + rowGap],
    [groupLeft + cw + rowGap, groupLeft + cw + rowGap + 52, groupLeft]
  );
  documentMark(docX, ROW_Y[2] - 24, 36, 48, {
    alpha: q * arrive(t, rulesAt),
    rows: 2
  });
  nameText(rulesName, rulesX, ROW_Y[2], {
    align: "left",
    alpha: q * arrive(t, rulesAt),
    size: NOTE
  });
  nameText(conflictName, conflictX, ROW_Y[2], {
    align: "left",
    color: P.unknown,
    alpha: q * arrive(t, conflictAt),
    size: NOTE
  });
  mustFrom(
    L(
      ["讲明冲突和它的影响", "交给有权的人决定"],
      ["Go, with its impact,", "to an authorized decision"]
    ),
    ROW_Y[2],
    t,
    rows,
    2,
    q,
    [saidAt(s, "decide-first", L("交给有权的人决定", "to an authorized decision"))]
  );
  const own = q * listArrive(t, rows, 3), named = q * arrive(t, at(s, "agents-files")), agentName = L("智能体", "Agent"), fileName = L("文件", "File"), aw = measure(agentName, NOTE), agentLeft = endingAt([44, aw, 46, measure(fileName, NOTE)], [14, 24, 14]);
  agentMark(agentLeft + 22, ROW_Y[3], { alpha: named });
  nameText(agentName, agentLeft + 58, ROW_Y[3], {
    align: "left",
    alpha: named,
    size: NOTE
  });
  const filed = q * arrive(t, at(s, "agents-files", { end: true }) - 0.4), docLeft = agentLeft + 82 + aw;
  documentMark(docLeft, ROW_Y[3] - 30, 46, 60, { alpha: filed, rows: 2 });
  nameText(fileName, docLeft + 60, ROW_Y[3], {
    align: "left",
    alpha: filed,
    size: NOTE
  });
  refusedName(
    // Two lines in English, so the refusal stays between the rails.
    L("给自己授予组织权限", ["Grant organizational", "authority to itself"]),
    textLeft(),
    ROW_Y[3],
    { align: "left", alpha: own, size: NOTE }
  );
  const judged = q * arrive(t, expertise), refused = q * arrive(t, L(Math.max(at(s, "competent"), grantsNo - 1.4), grantsNo)), sealed = q * arrive(t, word), y = ROW_Y[4], judgment = L("专业判断", "Professional judgment"), judgeLeft = endingAt([154, measure(judgment)], [0]);
  personMark(judgeLeft + 20, y + 4, {
    alpha: q * arrive(t, at(s, "competent")),
    size: 0.85
  });
  balanceMark(judgeLeft + 90, y + 2, { alpha: judged });
  nameText(judgment, judgeLeft + 154, y, {
    align: "left",
    alpha: judged
  });
  line(textLeft(), y, textLeft() + 120, y, { color: P.line, width: WEIGHT, alpha: refused });
  cross(textLeft() + 60, y, 24, { alpha: refused, width: WEIGHT });
  sealMark(textLeft() + 154, y, 20, { alpha: sealed });
  nameText(L("权限", "Authority"), textLeft() + 190, y, {
    align: "left",
    color: P.authority,
    alpha: sealed
  });
  void ctx;
}
scenes["03"] = function(s, t) {
  const [order, projects] = ids7(s, ["order", "projects"]);
  questionsStage(s, t, stageOut(t, order));
  orderStage(s, t, stageIn(t, order) * stageOut(t, projects));
  limitsStage(s, t, stageIn(t, projects));
};

// picture/film/scenes/f04/scene.js
var ids8 = (s, names) => names.map((v) => at(s, v));
function columnsStage(s, t, q) {
  if (q <= 0) return;
  miniSeries(CHART_Q, q);
  backtestCard(Q.cardX, 350 + Q.dy, 260, 170, { alpha: q, name: 0, on: 1, dashed: 1 });
  extensionTag(Q.cardX + 260, 322 + Q.dy, q);
  link(CHART_Q.x1 + 8, 435 + Q.dy, Q.cardX, 435 + Q.dy, {
    color: P.unknown,
    width: WEIGHT,
    alpha: q
  });
  nameText(L("看上去很好的结果", "The strong result"), Q.cardX + 130, 548 + Q.dy, { alpha: q });
  nameText(L("两个问题", "Two questions"), 960, Q.two, { alpha: q });
  illustrative(q);
  stroke(
    () => {
      ctx.moveTo(960, 530 + Q.dy);
      ctx.lineTo(960, Q.rail);
      ctx.moveTo(Q.xs[0], Q.rail);
      ctx.lineTo(Q.xs[1], Q.rail);
    },
    { color: P.line, width: WEIGHT, alpha: q }
  );
  authorityColumns(Q.cy, {
    dividerTop: Q.dividerTop,
    xs: Q.xs,
    divider: q * arrive(t, at(s, "what-again")),
    who: q,
    act: q,
    // The right column's question is named again as its words are said again.
    what: q * arrive(t, at(s, "what-again")),
    facts: q * arrive(t, at(s, "facts"))
  });
}
var P_DY = 29;
function primaryStage(s, t, q) {
  if (q <= 0) return;
  const [primary, analysis, trace2] = ids8(s, ["primary", "analysis", "trace"]), lead = q * arrive(t, primary);
  recordMark(915, 345 + P_DY, 90, 110, { alpha: lead, rows: 3 });
  ruleRow(
    L("原始记录和可以重复的观察", "Primary records and repeatable observations"),
    960,
    490 + P_DY,
    lead,
    {
      kind: "should",
      size: 26
    }
  );
  const tags = ids8(s, ["source", "time", "subject", "scope"]), bracket2 = lead;
  line(520, 526 + P_DY, 1400, 526 + P_DY, { color: P.line, width: WEIGHT, alpha: bracket2 });
  [L("来源", "Source"), L("时间", "Time"), L("对象", "Subject"), L("范围", "Scope")].forEach(
    (name, i) => {
      const a = q * listArrive(t, tags, i), x = 560 + i * 267;
      link(x, 526 + P_DY, x, 538 + P_DY, { color: P.line, width: WEIGHT, alpha: a });
      nameText(name, x, 566 + P_DY, { alpha: a, size: NOTE, set: "tags" });
    }
  );
  const traced = q * arrive(t, analysis);
  documentMark(730, 590 + P_DY, 60, 76, { alpha: traced, rows: 2 });
  nameText(L("分析和正式记录", "Analysis and formal records"), 760, 694 + P_DY, {
    alpha: traced
  });
  const back = q * arrive(t, trace2);
  link(760, 586 + P_DY, 760, 526 + P_DY, {
    color: P.line,
    width: WEIGHT,
    alpha: back,
    draw: { t, at: trace2 }
  });
  force("must", 822, 628 + P_DY, 32, back);
  nameText(L("追溯到原始依据", "Trace back to their original basis"), 842, 628 + P_DY, {
    align: "left",
    alpha: back,
    size: NOTE
  });
}
var LEAD = { x: 960, w: 360, h: 56, top: 300, pitch: 66, rail: 1162 };
function leadsStage(s, t, q) {
  if (q <= 0) return;
  const items = ids8(s, ["account", "cache", "views", "agent-output", "memory"]), [lead, notVerified] = ids8(s, ["lead", "not-verified"]), rail = q * arrive(t, items[0]), y = (i) => LEAD.top + i * LEAD.pitch;
  line(LEAD.rail, y(0) - LEAD.h / 2, LEAD.rail, 692, { color: P.line, width: WEIGHT, alpha: rail });
  [
    L("转述", "Secondhand accounts"),
    L("缓存", "Caches"),
    L("派生视图", "Generated views"),
    L("智能体的输出", "Agent output"),
    L("记忆", "Memory")
  ].forEach((name, i) => {
    const a = q * listArrive(t, items, i);
    box2(LEAD.x - LEAD.w / 2, y(i) - LEAD.h / 2, LEAD.w, LEAD.h, {
      fill: P.row,
      stroke: P.line,
      width: WEIGHT,
      alpha: a
    });
    line(LEAD.x + LEAD.w / 2, y(i), LEAD.rail, y(i), { color: P.line, width: WEIGHT, alpha: a });
    nameText(name, LEAD.x, y(i), { alpha: a, size: NOTE, set: "leads" });
  });
  nameText(L("线索", "Leads"), 960, 686, { alpha: q * arrive(t, lead) });
  ruleRow(L("核实过的事实", "Verified facts"), 960, 756, q * arrive(t, notVerified), {
    kind: "refused",
    size: 26
  });
}
function neitherStage(s, t, q) {
  if (q <= 0) return;
  const [falseTrue, noPermission] = ids8(s, ["false-true", "no-permission"]);
  authorityColumns(420, { divider: q, who: q, act: q, what: q, facts: q });
  const one = q * arrive(t, falseTrue), two = q * arrive(t, noPermission);
  link(700, 570, 1220, 570, {
    color: P.line,
    width: WEIGHT,
    alpha: one,
    draw: { t, at: falseTrue }
  });
  cross(960, 570, 26, { alpha: one, width: WEIGHT });
  nameText(L("让错误的事实变成真的", "Make a false fact true"), 960, 610, {
    alpha: one,
    size: NOTE
  });
  link(1220, 670, 700, 670, {
    color: P.line,
    width: WEIGHT,
    alpha: two,
    draw: { t, at: noPermission }
  });
  cross(960, 670, 26, { alpha: two, width: WEIGHT });
  nameText(L("授予行动的权限", "Grant permission to act"), 960, 710, {
    alpha: two,
    size: NOTE
  });
}
var conflictWord = (s) => en ? at(s, "conflicts") : saidAt(s, "conflicts", "核实过的事实");
function conflictStage(s, t, q) {
  if (q <= 0) return;
  const [report, noAlter, noSilent] = ids8(s, ["report", "no-alter", "no-silent"]), lead = q * arrive(t, conflictWord(s)), rows = [report, noAlter, noSilent];
  const reportName = L("报告冲突和它的影响", "The conflict and its impact must be reported"), alterName = L("改动记录", "The record must not be altered"), silent = L("默默地当作一方压过了另一方", [
    "No one may silently act as if either",
    "authority had overridden the other"
  ]), guide = en ? 960 - Math.max(...[reportName, alterName, ...silent].map((v) => measure(v, 26))) / 2 : 960, row2 = { size: 26, align: L("center", "left") };
  rails(480, 1440, 330, 690, lead);
  personMark(780, 382, { color: P.authority, alpha: lead, size: 0.9 });
  factMark(1140, 386, { alpha: lead });
  nameText(L("冲突", "Conflicts"), 960, 386, { color: P.unknown, alpha: lead });
  ruleRow(reportName, guide, 470, q * listArrive(t, rows, 0), row2);
  ruleRow(alterName, guide, 550, q * listArrive(t, rows, 1), {
    ...row2,
    kind: L("refused", "must")
  });
  if (en)
    builtRule(t, s, ["no-silent", silent], guide, 636, {
      align: "left",
      valign: "middle",
      // As wide as its wider line, so each authored line stands on its own.
      width: Math.max(...silent.map((v) => measure(v, 26))),
      size: 26,
      bar: "row",
      alpha: q * listLevel(t, rows, 2)
    });
  else ruleRow(silent, 960, 636, q * listArrive(t, rows, 2), { kind: "refused", size: 26 });
}
var NEED_X = [620, 960, 1300];
var KNOW_DY = 12;
var KNOW_CHART = chartOf({ x0: 560, x1: 1060, axis: 500 + KNOW_DY, cy: 430 + KNOW_DY, sy: 0.4 });
function knowableStage(s, t, q) {
  if (q <= 0) return;
  const [however, cannot] = ids8(s, ["however", "cannot-establish"]), lead = q * arrive(t, however);
  miniSeries(KNOW_CHART, lead);
  backtestCard(1100, 350 + KNOW_DY, 260, 170, { alpha: lead, name: 0, on: 1, dashed: 1 });
  extensionTag(1360, 322 + KNOW_DY, lead);
  link(KNOW_CHART.x1 + 8, 435 + KNOW_DY, 1100, 435 + KNOW_DY, {
    color: P.unknown,
    width: WEIGHT,
    alpha: lead
  });
  illustrative(lead);
  nameText(L("结果", "The result"), 1230, 552 + KNOW_DY, { alpha: lead });
  ruleRow(
    // The cross refuses what the result would establish, so the words carry no negation of their own.
    L("确立当时能够知道什么", "Establish what was knowable then"),
    960,
    // 12 px lower with the case (pass r1-11b), so the series stays more than 90 px over it, an illustration no name names
    // (filmkit's seat check would read the series as waiting for this name).
    614 + KNOW_DY,
    q * arrive(t, cannot),
    { kind: "refused", size: 26 }
  );
  const needs = ids8(s, ["snapshot", "avail-time", "history"]), rail = q * arrive(t, at(s, "needs"));
  line(NEED_X[0], 728, NEED_X[2], 728, {
    color: P.line,
    width: WEIGHT,
    alpha: rail
  });
  [
    L("更正之前的快照", "The earlier snapshot"),
    L("它的可得时间", "Its availability time"),
    L("更正记录", "The correction history")
  ].forEach((name, i) => {
    const a = q * listArrive(t, needs, i), x = NEED_X[i];
    neededRing(x, 690, { alpha: a });
    nameText(name, x, 766, {
      color: P.evidence,
      alpha: a,
      size: NOTE,
      set: "needs"
    });
    if (i === 1)
      nameText(
        L("从何时起可以获得", "when it became accessible"),
        x,
        766 + labelSize(NOTE) * LEADING,
        {
          color: P.muted,
          alpha: a,
          size: NOTE
        }
      );
  });
}
scenes["04"] = function(s, t) {
  const [primary, account, toAct, however] = ids8(s, [
    "primary",
    "account",
    "authority-to-act",
    "however"
  ]), conflicts = conflictWord(s);
  columnsStage(s, t, stageOut(t, primary));
  primaryStage(s, t, stageIn(t, primary) * stageOut(t, account));
  leadsStage(s, t, stageIn(t, account) * stageOut(t, toAct));
  neitherStage(s, t, stageIn(t, toAct) * stageOut(t, conflicts));
  conflictStage(s, t, stageIn(t, conflicts) * stageOut(t, however));
  knowableStage(s, t, stageIn(t, however));
};

// picture/film/scenes/f26/marks.js
function scalesMark(xs, top, bottom, levels, { alpha = 1, lit = [], reading = alpha, tick = 14 } = {}) {
  if (alpha <= 0) return;
  stroke(
    () => {
      for (const x of xs) {
        ctx.moveTo(x, top);
        ctx.lineTo(x, bottom);
      }
    },
    { color: P.line, width: WEIGHT, alpha }
  );
  const step = (bottom - top) / (levels - 1);
  stroke(
    () => {
      for (const x of xs)
        for (let k = 0; k < levels; k++) {
          ctx.moveTo(x - tick, top + k * step);
          ctx.lineTo(x + tick, top + k * step);
        }
    },
    { color: P.ink, width: WEIGHT, alpha }
  );
  const read = xs.flatMap((x, i) => (lit[i] ?? -1) >= 0 ? [[x, top + lit[i] * step]] : []);
  if (read.length && reading > 0)
    fill(
      () => read.forEach(([x, y], i) => {
        if (i) ctx.moveTo(x + 10, y);
        ctx.arc(x, y, 10, 0, Math.PI * 2);
      }),
      { color: P.ink, alpha: reading }
    );
}
var scaleMark = (x, top, bottom, levels, { lit = -1, ...o } = {}) => scalesMark([x], top, bottom, levels, { ...o, lit: [lit] });
var TIERS = ["S", "A", "B", "C", "D"];
function tierRails(left, right, top, bottom, rows, { alpha = 1, shown = [1, 1, 1, 1, 1], colors = [] } = {}) {
  if (alpha <= 0) return;
  stroke(
    () => {
      for (const x of [left, right]) {
        ctx.moveTo(x, top);
        ctx.lineTo(x, bottom);
      }
    },
    { color: P.line, width: WEIGHT, alpha }
  );
  TIERS.forEach((v, i) => {
    if ((shown[i] ?? 0) > 0)
      nameText(v, (left + right) / 2, rows[i], {
        alpha: alpha * shown[i],
        color: colors[i] ?? P.ink,
        set: "tiers"
      });
  });
}
function gradeSteps(xs, y0, rise, w, { shown = [], colors = [] } = {}) {
  xs.forEach((x, k) => {
    const a = shown[k] ?? 0;
    if (a > 0)
      line(x - w / 2, y0 - k * rise, x + w / 2, y0 - k * rise, {
        color: colors[k] ?? P.ink,
        width: WEIGHT,
        alpha: a
      });
  });
}
function periodTicks(x0, x1, y, { alpha = 1, h = 18 } = {}) {
  if (alpha <= 0) return;
  stroke(
    () => {
      for (const x of [x0, x1]) {
        ctx.moveTo(x, y - h);
        ctx.lineTo(x, y + h);
      }
    },
    { color: P.ink, width: WEIGHT, alpha }
  );
}
function cycleRing(x, y, r, { alpha = 1 } = {}) {
  if (alpha <= 0) return;
  stroke(() => ctx.arc(x, y, r, -Math.PI * 0.25, Math.PI * 1.6), {
    color: P.ink,
    width: WEIGHT,
    alpha
  });
}
function questionBox(x, y, { alpha = 1, s = 26 } = {}) {
  if (alpha <= 0) return;
  stroke(() => ctx.roundRect(x - s / 2, y - s / 2, s, s, 2), {
    color: P.ink,
    width: WEIGHT,
    alpha
  });
}
var turning = (t, at2, { from = 0, by = Math.PI / 2 } = {}) => from + clamp((voiceTime(t) - voiceTime(arriveAt(at2))) / (6 * by / Math.PI)) * by;
var flowingSince = (t, at2) => Math.max(0, voiceTime(t) - voiceTime(arriveAt(at2)));
var STOPS = /[，。；：！？.;:!?]/u;
var clauseCache2 = /* @__PURE__ */ new Map();
function clauseOpens(s) {
  if (!clauseCache2.has(s.id)) {
    const opens2 = [0];
    let n = 0;
    for (const ch of s.text) {
      if (/[\p{L}\p{N}]/u.test(ch)) n += units(ch).length;
      else if (STOPS.test(ch)) opens2.push(n);
    }
    const starts = [];
    for (const w of s.words) for (let k = 0; k < units(w.text).length; k++) starts.push(w.start);
    clauseCache2.set(s.id, { opens: opens2, starts });
  }
  return clauseCache2.get(s.id);
}
function ahead(s, id, seconds) {
  const from = at(s, id), a = s.anchors[id], { opens: opens2, starts } = clauseOpens(s), unit = Array.isArray(a.units) ? a.units[0] : null;
  if (unit === null) return from - seconds;
  const clause = starts[Math.max(...opens2.filter((n) => n <= unit))] ?? from;
  return Math.max(from - seconds, clause - 0.15);
}
function early(s, id, { start = false } = {}) {
  const from = at(s, id), a = s.anchors[id], { opens: opens2, starts } = clauseOpens(s);
  const unit = Array.isArray(a.units) ? a.units[0] : null;
  if (unit === null) return from;
  const open = Math.max(...opens2.filter((n) => n <= unit)), clause = starts[open] ?? from;
  return Math.min(from, Math.max(clause - 0.15, start ? from - 1.3 : a.end - 1.4));
}

// picture/film/scenes/f05/scene.js
var ids9 = (s, names) => names.map((v) => at(s, v));
var ROWS = [340, 450, 560, 670];
var RELY_Y = 872;
var NAME_X = L(700, 740);
var RULE_X = L(740, 780);
var RAILS = L([360, 1560], [300, 1620]);
function boundariesStage(s, t, q) {
  if (q <= 0) return;
  const named = ids9(s, ["first", "second", "third", "fourth"]), lead = q * opens(t, s);
  nameText(L("四条底线", "Four boundaries"), 960, 222, { alpha: lead });
  nameText(L("不能越过", "Non-negotiable"), 960, 266, {
    color: P.muted,
    alpha: q * arrive(t, saidAt(s, "four", L("不能越过", "non-negotiable"))),
    size: NOTE
  });
  rails(RAILS[0], RAILS[1], 296, 820, lead);
  for (const y of ROWS)
    line(RAILS[0], y, RAILS[0] + 12, y, { color: P.line, width: WEIGHT, alpha: lead });
  const notes = [
    L(
      [
        ["first-q", ["不捏造、", "不隐瞒、", "不选择性地呈现事实，"]],
        ["first-q2", ["也不把不确定说成确定"]]
      ],
      [
        ["first-q", ["no fabricating, ", "hiding or ", "selectively presenting facts, "]],
        ["first-q2", ["and no uncertainty ", "dressed as certainty"]]
      ]
    ),
    L(
      [
        [
          "second-q",
          [
            "不越过对象、",
            "时间、",
            "专业能力、",
            "权限、",
            "数据、",
            "安全、",
            "合规和行动的限度"
          ]
        ]
      ],
      [
        [
          "second-q",
          [
            "no crossing the limits of ",
            "subject, ",
            "time, ",
            "professional competence, ",
            "permission, ",
            "data, ",
            "security, ",
            "compliance or action"
          ]
        ]
      ]
    ),
    L(
      [["third-q", ["判断、", "决定、", "改动和验收，", "都必须有负责的人"]]],
      [
        [
          "third-q",
          [
            "judgments, ",
            "decisions, ",
            "changes and acceptances ",
            "must each have an accountable person"
          ]
        ]
      ]
    ),
    L(
      [
        [
          "fourth-q",
          [
            // 「不能说结果已经完成、」 in two parts, so the note breaks after 「不能说」 (035i): the two lines 394 and 468 px
            // (0.84), and the clause 「结果已经完成、正确、可用」 stays whole on the second; the break after 「不能说结果」
            // (0.95) parted 「结果」 from its predicate, and the whole part could break only after the first clause (0.57).
            "没有与说法相符的当前证据，",
            "不能说",
            "结果已经完成、",
            "正确、",
            "可用，",
            "或者已被采用"
          ]
        ]
      ],
      [
        [
          "fourth-q",
          [
            "no result may be called complete, ",
            "correct, ",
            "usable or adopted ",
            "without current evidence ",
            "matching that claim"
          ]
        ]
      ]
    )
  ];
  [
    L("说真话", "Tell the truth"),
    L("守边界", "Stay in bounds"),
    L("点明负责人", "Name the owner"),
    L("不虚报完成", "Do not claim false completion")
  ].forEach((name, i) => {
    const level = listArrive(t, named, i) / Math.max(arrive(t, named[i]), 1e-6);
    nameText(name, NAME_X, ROWS[i], {
      align: "right",
      alpha: q * arrive(t, named[i]) * level,
      set: "boundaries"
    });
    builtNote(t, s, notes[i], RULE_X, ROWS[i], {
      valign: "middle",
      width: 780,
      color: P.muted,
      alpha: q * level
    });
  });
  const relyOn = at(s, "rely-on"), c = q * arrive(t, relyOn);
  personMark(860, RELY_Y, { alpha: c, size: 0.8 });
  personMark(1060, RELY_Y, { alpha: c, size: 0.8 });
  link(884, RELY_Y, 1036, RELY_Y, {
    width: WEIGHT,
    alpha: c,
    flowing: flowingSince(t, relyOn) + 0.4,
    end: false
  });
  nameText(L("同事", "Colleagues"), 812, RELY_Y, {
    align: "right",
    alpha: c,
    size: NOTE,
    color: P.muted
  });
  nameText(L("同事", "Colleagues"), 1108, RELY_Y, {
    align: "left",
    alpha: c,
    size: NOTE,
    color: P.muted
  });
  builtNote(
    t,
    s,
    [
      "within",
      L(
        ["欢迎自主、", "探索和创造"],
        ["autonomy, ", "exploration ", "and creative work ", "are welcome"]
      )
    ],
    960,
    768,
    { align: "center", valign: "middle", size: 26, alpha: q }
  );
}
function caseRow(t, s, y, { at: when, name, color, past, rule, alpha }) {
  const a = alpha * arrive(t, when), w = measure(name, LABEL), x = 960 - (124 + w) / 2 + 40;
  boundaryFrame(x - 40, y - 30, x + 40, y + 30, { alpha: a });
  dot(past ? x + 58 : x + 40, y, 9, { color, alpha: a });
  nameText(name, x + 84, y, { align: "left", color, alpha: a, set: "cases" });
  builtRule(t, s, rule, 960, y + 72, {
    align: "center",
    centred: true,
    wholeLines: false,
    width: 640,
    alpha
  });
}
function crossingStage(s, t, q) {
  if (q <= 0) return;
  const [crossing, breached] = ids9(s, ["crossing", "breached"]);
  rails(420, 1500, 340, 700, q * arrive(t, crossing));
  caseRow(t, s, 380, {
    at: crossing,
    name: L("将要越过底线", "A boundary would be crossed"),
    color: P.ink,
    past: false,
    rule: [
      "stop-escalate",
      L(["停下、", "讲明并上报"], ["stop, ", "make it visible ", "and escalate"])
    ],
    alpha: q
  });
  caseRow(t, s, 556, {
    at: breached,
    name: L("已经越过", "After a breach"),
    color: P.unknown,
    past: true,
    rule: [
      "breach-duties",
      L(
        ["停止受影响的行动、", "如实披露、", "在权限内纠正，", "并按风险上报"],
        [
          "the affected action must stop, ",
          "and the breach must be disclosed, ",
          "corrected within authority ",
          "and escalated according to risk"
        ]
      )
    ],
    alpha: q
  });
}
scenes["05"] = function(s, t) {
  const crossing = at(s, "crossing");
  boundariesStage(s, t, stageOut(t, crossing));
  crossingStage(s, t, stageIn(t, crossing));
};

// picture/film/scenes/f06/scene.js
var ids10 = (s, names) => names.map((v) => at(s, v));
var BOARD_DY = 60;
var FOUR_AT = [
  [740, 318 + BOARD_DY],
  [1180, 318 + BOARD_DY],
  [740, 432 + BOARD_DY],
  [1180, 432 + BOARD_DY]
];
var LOW = 118;
function ruleStage(s, t, q) {
  if (q <= 0) return;
  const things = ids10(s, ["target", "owner-q", "critical", "consequences"]), [unclear, members, stop, ask, escalate] = ids10(s, [
    "unclear",
    "members",
    "stop",
    "ask",
    "escalate"
  ]), lead = q * Math.max(opens(t, s), arrive(t, things[0])), open = q * arrive(t, unclear);
  rails(520, 1400, 290 + BOARD_DY, 518 + BOARD_DY, lead, [960]);
  stroke(
    () => {
      ctx.moveTo(520, 404 + BOARD_DY);
      ctx.lineTo(1400, 404 + BOARD_DY);
    },
    { color: P.line, width: WEIGHT, alpha: lead }
  );
  [
    L("对象或目标", "The subject or target"),
    // One line in English too: its cell is 440 px wide, so the name no longer breaks.
    L("权限或决策负责人", "The authority or decision owner"),
    L("关键事实", "The critical facts"),
    L("后果", "The consequences")
  ].forEach((name, i) => {
    const a = q * listArrive(t, things, i), [x, y] = FOUR_AT[i];
    nameText(name, x, y, { alpha: a, size: NOTE, set: "four" });
    neededRing(x, y + 50, { alpha: Math.min(a, open) });
  });
  nameText(L("只要有一项不清楚", "Unclear"), 960, 552 + BOARD_DY, {
    color: P.evidence,
    alpha: open,
    size: NOTE
  });
  const who = q * arrive(t, members), halted = q * arrive(t, stop), [px, sx] = L([540, 1115], [440, 1100]);
  personMark(px, 520 + LOW, { alpha: who });
  agentMark(px + 76, 524 + LOW, { alpha: who });
  nameText(L("成员和智能体", "Members and their Agents"), px + 120, 524 + LOW, {
    align: "left",
    alpha: who
  });
  stopMark(sx, 524 + LOW, 26, { alpha: halted });
  nameText(L("停下受影响的行动", "Stop the affected action"), sx + 44, 524 + LOW, {
    align: "left",
    alpha: halted
  });
  const asked = q * arrive(t, ask), up = q * arrive(t, escalate), outY = 620 + LOW;
  link(sx, 556 + LOW, 720, outY - 36, {
    route: "vhv",
    width: WEIGHT,
    alpha: asked,
    draw: { t, at: ask }
  });
  personMark(720, outY, { color: P.authority, alpha: asked });
  nameText(L("请有权的人决定", "Ask an authorized person to decide"), 760, outY, {
    align: "left",
    alpha: asked,
    size: NOTE
  });
  link(sx, 556 + LOW, sx + 220, outY - 30, {
    route: "vhv",
    width: WEIGHT,
    alpha: up,
    draw: { t, at: escalate }
  });
  nameText(L("上报", "Escalate"), sx + 220, outY, { alpha: up, size: NOTE });
}
function caseStage2(s, t, q) {
  if (q <= 0) return;
  const [result, decides, researcher, held, report, head] = ids10(s, [
    "result",
    "cannot-say",
    "researcher",
    "held",
    "report",
    "head"
  ]), lead = q * arrive(t, Math.max(L(result, researcher), result - 1.4)), dx = L(0, -28);
  backtestCard(760 + dx, 444, 440, 136, {
    alpha: lead,
    name: 0,
    on: 1,
    dashed: 1,
    rise: 60
  });
  extensionTag(1200 + dx, 416, lead);
  illustrative(lead);
  nameText(L("这项结果", "The result"), L(740, 1220) + dx, 512, {
    align: L("right", "left"),
    alpha: q * arrive(t, result)
  });
  const who = q * arrive(t, researcher), asked = q * arrive(t, decides), asks = q * arrive(t, head);
  const [left, middle, right] = L([760, 980, 1200], [700, 942, 1222]);
  personMark(left, 282, { alpha: who });
  nameText(L("研究员", "The researcher"), left, 342, { alpha: who });
  link(left + 40, 282, right - 40, 282, {
    width: WEIGHT,
    alpha: asks,
    draw: { t, at: head }
  });
  neededRing(middle, 282, { alpha: asked });
  nameText(L("由谁决定", "Who decides"), middle, 328, {
    color: P.evidence,
    alpha: asked,
    size: NOTE
  });
  personMark(right, 282, { color: P.authority, alpha: asks });
  nameText(L("研究负责人", "The head of research"), right, 342, {
    alpha: asks
  });
  const back = q * arrive(t, held), named = q * arrive(t, report);
  link(980 + dx, 596, 980 + dx, 694, {
    width: WEIGHT,
    alpha: back,
    draw: { t, at: held }
  });
  stopMark(980 + dx, 645, 18, { alpha: back });
  nameText(L("暂不把它写进", "Held back"), 1010 + dx, 645, {
    align: "left",
    color: P.muted,
    alpha: back,
    size: NOTE
  });
  documentMark(930 + dx, 702, 100, 124, { alpha: named, rows: 4 });
  nameText(L("部门内部的研究报告", "Internal research report"), 1050 + dx, 764, {
    align: "left",
    alpha: named
  });
}
var STEP_X = [520, 760, 1e3, 1240, 1480];
function onlyStage(s, t, q) {
  if (q <= 0) return;
  const [affected, others, carry] = ids10(s, ["affected", "others", "continue"]), lead = q * arrive(t, affected), named = q * arrive(t, others), going = q * arrive(t, carry);
  stroke(
    () => {
      ctx.moveTo(400, 520);
      ctx.lineTo(600, 520);
      ctx.moveTo(680, 520);
      ctx.lineTo(1600, 520);
    },
    { color: P.line, width: WEIGHT, alpha: lead }
  );
  gearMark(STEP_X[0], 520, 30, { alpha: lead * 0.62 });
  stopMark(STEP_X[0], 466, 22, { alpha: lead });
  gearMark(0, 520, 30, {
    alpha: lead,
    xs: STEP_X.slice(1),
    turn: clamp((voiceTime(t) - voiceTime(carry)) / 2.5) * (Math.PI / 4)
  });
  nameText(L("受影响的这一步", "The affected step"), STEP_X[0], 594, {
    alpha: lead
  });
  nameText(L("经过授权的其他工作", "Other authorized work"), 1120, 404, {
    alpha: named
  });
  nameText(L("可以继续", "May continue"), 1120, 446, {
    color: P.muted,
    alpha: going,
    size: NOTE
  });
}
scenes["06"] = function(s, t) {
  const [result, affected] = ids10(s, ["result", "affected"]), caseAt = L(result, at(s, "researcher"));
  ruleStage(s, t, stageOut(t, caseAt));
  caseStage2(s, t, stageIn(t, caseAt) * stageOut(t, affected));
  onlyStage(s, t, stageIn(t, affected));
};

// picture/film/scenes/f07/weights.js
var ids11 = (s, names) => names.map((v) => at(s, v));
var WEIGHT_Y = [400, 520, 640];
var WEIGHT_X = L(650, 530);
var NOTE_X = L(960, 885);
function weightsStage(s, t, q) {
  if (q <= 0) return;
  const [words, weights, must, should, may] = ids11(s, [
    "guide-words",
    "weights",
    "must",
    "should",
    "may"
  ]), lead = q * Math.max(opens(t, s), arrive(t, words));
  nameText(L("指南的用语", "The guidelines’ words"), 960, 250, {
    alpha: q * arrive(t, words)
  });
  nameText(L("三种分量", "Three weights"), 960, 296, {
    color: P.muted,
    alpha: q * arrive(t, weights),
    size: NOTE
  });
  rails(440, 1480, 340, 700, lead);
  stroke(
    () => {
      for (const y of [460, 580]) {
        ctx.moveTo(460, y);
        ctx.lineTo(1460, y);
      }
    },
    { color: P.line, width: WEIGHT, alpha: lead }
  );
  const rows = [must, should, may];
  [
    ["must", L("必须和不得", "Must and must not")],
    ["should", L("应当和不应当", "Should and should not")],
    ["may", L("可以", "May")]
  ].forEach(([kind, name], i) => {
    const a = q * listArrive(t, rows, i);
    force(kind, WEIGHT_X - 30, WEIGHT_Y[i], 44, a);
    nameText(name, WEIGHT_X, WEIGHT_Y[i], {
      align: "left",
      alpha: a,
      set: "weights"
    });
  });
  const note = (id, v, y, o = {}) => nameText(v, NOTE_X, y, {
    align: "left",
    color: P.muted,
    size: NOTE,
    alpha: q * arrive(t, at(s, id)),
    ...o
  });
  note("must-q", L("不容偏离", "Allow no departure"), WEIGHT_Y[0]);
  note("default", L("默认做法", "Set the default"), WEIGHT_Y[1] - 18);
  note("should-q", L("讲明理由可以偏离", "A stated reason allows departure"), WEIGHT_Y[1] + 18);
  note(
    "may-q",
    L("把选择留给负责的人", "Leaves the choice to the responsible person"),
    WEIGHT_Y[2]
  );
}
function formStage(s, t, q) {
  if (q <= 0) return;
  const lead = q * arrive(t, at(s, "form"));
  documentMark(610, 440, 64, 80, { alpha: lead, rows: 2 });
  documentMark(900, 412, 84, 108, { alpha: lead, rows: 3 });
  documentMark(1190, 384, 104, 136, { alpha: lead, rows: 4 });
  nameText(L("风险决定的是形式", "Risk determines the form"), 960, 580, {
    alpha: lead
  });
  nameText(L("不决定义务是否存在", "not whether the duty exists"), 960, 632, {
    color: P.muted,
    alpha: q * arrive(t, saidAt(s, "not-duty", L("不决定义务是否存在", "not whether the duty exists")))
  });
}

// picture/film/scenes/f07/levels.js
var ids12 = (s, names) => names.map((v) => at(s, v));
var LEVEL_TOP = [290, 476, 662];
var LEVEL_H = 176;
var LAST_H = 196;
var LEVEL_RAILS = L([300, 1620], [270, 1650]);
var NAME_X2 = LEVEL_RAILS[0] + 40;
var WHAT_X = L(600, 465);
var MUST_X = L(1120, 1120);
var NOTE_W = 440;
var noteW = (i, kind) => en ? { what: MUST_X - 50 - WHAT_X, must: LEVEL_RAILS[1] - 10 - MUST_X }[kind] : NOTE_W;
function levelsStage(s, t, q) {
  if (q <= 0) return;
  const [levels, low, standard, high] = ids12(s, ["levels", "low", "standard", "high"]), lead = q * arrive(t, levels), named = [low, standard, high];
  nameText(L("三档", "Three levels"), 960, 230, { alpha: lead });
  rails(LEVEL_RAILS[0], LEVEL_RAILS[1], 270, 860, lead);
  stroke(
    () => {
      for (const y of [LEVEL_TOP[1] - 10, LEVEL_TOP[2] - 10]) {
        ctx.moveTo(LEVEL_RAILS[0], y);
        ctx.lineTo(LEVEL_RAILS[1], y);
      }
    },
    { color: P.line, width: WEIGHT, alpha: lead }
  );
  const mid = (i) => LEVEL_TOP[i] + (i === 2 ? LAST_H : LEVEL_H) / 2;
  [L("低风险档", "Low risk"), L("标准档", "Standard"), L("高风险档", "High risk")].forEach(
    (name, i) => nameText(name, NAME_X2, mid(i), {
      align: "left",
      alpha: q * arrive(t, named[i]),
      set: "levels"
    })
  );
  const what = [
    [
      "low-what",
      L(
        ["局部、", "可逆、", "没有对外承诺的工作"],
        ["local, ", "reversible work ", "without an ", "external commitment"]
      )
    ],
    [
      "std-what",
      L(
        ["跨角色或持续较久的工作、", "有相互竞争的方案，", "或者有实质的不确定"],
        ["cross-role or ", "extended work, ", "competing options ", "or material uncertainty"]
      )
    ],
    [
      "high-what",
      L(
        [
          "生产、",
          "资金、",
          "敏感数据、",
          "安全或合规、",
          "删除或覆盖、",
          "不可逆的操作，",
          "或者对外承诺"
        ],
        [
          "production, ",
          "funds, ",
          "sensitive data, ",
          "security or compliance, ",
          "deletion or overwrite, ",
          "irreversibility, ",
          "or an external commitment"
        ]
      )
    ]
  ];
  const must = [
    [
      "low-must",
      L(
        ["在一次清楚的交流里", "讲明结论、", "依据和行动"],
        ["its conclusion, ", "basis and action ", "must be stated ", "in one clear exchange"]
      )
    ],
    [
      "std-must",
      L(
        ["在现有的工作记录里", "写下问题、", "方案、", "执行路径和验收"],
        [
          "the problem, ",
          "options, ",
          "execution path ",
          "and acceptance ",
          "must be recorded ",
          "in the existing ",
          "work record"
        ]
      )
    ],
    [
      "high-must",
      L(
        ["书面决定和明确授权、", "回滚或降级的办法、", "独立评审，", "以及人的验收"],
        [
          "a written decision ",
          "and explicit ",
          "authorization, ",
          "a rollback or ",
          "degradation path, ",
          "independent review, ",
          "and human acceptance"
        ]
      )
    ]
  ];
  for (let i = 0; i < 3; i++) {
    builtNote(t, s, what[i], WHAT_X, mid(i), {
      valign: "middle",
      width: noteW(i, "what"),
      color: P.muted,
      alpha: q
    });
    builtRule(t, s, must[i], MUST_X, mid(i), {
      align: "left",
      valign: "middle",
      width: noteW(i, "must"),
      alpha: q
    });
  }
}

// picture/film/scenes/f07/review.js
var lowCallTimes = (s) => en ? [ahead(s, "to-avoid", 0.9), at(s, "no-task")] : [saidAt(s, "to-avoid", "必要的记录"), saidAt(s, "low-call", "就") - 0.15];
var lowCallCut = (s) => Math.min(...lowCallTimes(s));
var ids13 = (s, names) => names.map((v) => at(s, v));
var RULE_Y = [384, 464, 560, 640, 720, 800];
var rowLeft = (widths, gap) => {
  const gaps = Array.isArray(gap) ? gap : widths.slice(1).map(() => gap);
  return 960 - [...widths, ...gaps].reduce((a, b) => a + b, 0) / 2;
};
function reviewStage(s, t, q) {
  if (q <= 0) return;
  const [review, actual, own, policy, separate, authorNot, checks] = ids13(s, [
    "review",
    "actual",
    "own-account",
    "policy",
    "separate",
    "author-not",
    "checks"
  ]), lead = q * arrive(t, review), title = L("独立评审", "Independent review"), titleLeft = rowLeft([106, measure(title)], 0);
  balanceMark(titleLeft + 46, 292, { alpha: lead });
  nameText(title, titleLeft + 106, 296, {
    align: "left",
    alpha: lead
  });
  rails(420, 1500, 340, 836, lead);
  const read = builtNote(
    t,
    s,
    [
      "actual",
      L(
        ["实际的事实、", "推理、", "改动和证据"],
        ["the actual facts, ", "reasoning, ", "changes and evidence"]
      )
    ],
    990,
    RULE_Y[0],
    { align: "center", valign: "middle", alpha: q }
  );
  documentMark(read.left - 60, RULE_Y[0] - 26, 40, 52, {
    alpha: q * arrive(t, actual),
    rows: 2
  });
  refusedName(L("作者或智能体自己的说法", "The author’s or Agent’s own account"), 960, RULE_Y[1], {
    alpha: q * arrive(t, own),
    size: NOTE
  });
  const required = q * arrive(t, policy), policyName = L("政策或经授权的决定", "Policy or an authorized decision"), separateName = L("要求另设评审人", "Requires a separate reviewer"), widths = [40, measure(policyName, NOTE), measure(separateName, NOTE)], left = rowLeft(widths, [28, 40]);
  sealMark(left + 20, RULE_Y[2], 20, { alpha: required });
  nameText(policyName, left + 68, RULE_Y[2], {
    align: "left",
    color: P.authority,
    alpha: required,
    size: NOTE
  });
  nameText(separateName, left + 108 + widths[1], RULE_Y[2], {
    align: "left",
    alpha: q * arrive(t, separate),
    size: NOTE
  });
  const cannot = q * arrive(t, authorNot), cannotName = L("作者不能兼任", "The author cannot fill that role"), cannotLeft = rowLeft([8, measure(cannotName, NOTE)], 20);
  force("must", cannotLeft, RULE_Y[3], 36, cannot);
  nameText(cannotName, cannotLeft + 28, RULE_Y[3], {
    align: "left",
    alpha: cannot,
    size: NOTE
  });
  const checked = q * arrive(t, checks), checksName = L("技术检查支持评审", "Technical checks support review"), checksLeft = rowLeft([30, measure(checksName, NOTE)], 24);
  check(checksLeft + 15, RULE_Y[4], 30, {
    color: P.evidence,
    alpha: checked,
    width: WEIGHT
  });
  nameText(checksName, checksLeft + 54, RULE_Y[4], {
    align: "left",
    alpha: checked,
    size: NOTE
  });
  builtNote(
    t,
    s,
    [
      "replace-not",
      L(
        ["不能取代判断、", "授权和人的验收"],
        ["replace neither judgment, ", "authorization ", "nor human acceptance"]
      )
    ],
    960,
    RULE_Y[5],
    { align: "center", valign: "middle", color: P.muted, alpha: q }
  );
}
function lowCallStage(s, t, q) {
  if (q <= 0) return;
  const [avoid, call] = lowCallTimes(s), lead = q * arrive(t, lowCallCut(s)), skipped = q * arrive(t, avoid), called = q * arrive(t, call);
  rails(440, 1480, 300, 740, lead);
  recordMark(560, 330, 90, 110, { alpha: skipped, rows: 3 });
  nameText(L("必要的记录", "A necessary record"), 605, 480, {
    alpha: skipped,
    size: NOTE
  });
  box2(1140, 352, 320, 64, {
    fill: P.row,
    stroke: P.line,
    width: WEIGHT,
    alpha: called,
    radius: 8
  });
  refusedName(L("把任务说成低风险", "Called low risk"), 1300, 384, {
    alpha: called,
    size: NOTE
  });
  builtRule(
    t,
    s,
    [
      [
        "clear",
        L(
          ["事实、", "范围、", "归属、", "证据和验收，"],
          ["facts, ", "scope, ", "ownership, ", "evidence ", "and acceptance "]
        )
      ],
      ["must-clear", L(["都必须讲清楚"], ["must remain clear"])]
    ],
    972,
    600,
    { align: "center", width: 900, alpha: q }
  );
}

// picture/film/scenes/f07/case-level.js
var ids14 = (s, names) => names.map((v) => at(s, v));
var CASE_X = L(600, 625);
var CASE_W = L(300, 200);
var TIER_X = L(1150, 1140);
var WAY_MID = L(960, 847);
var NOT_HIGH = L({ x: 976, align: "left" }, { x: 877, align: "left" });
var STD = { x: TIER_X, y: 336 };
var HIGH = { x: TIER_X, y: 772 };
function tierTile(name, c, alpha, gold, ink = 0, beat = 0) {
  const x = c.x - TIER.w / 2, y = c.y - TIER.h / 2;
  box2(x, y, TIER.w, TIER.h, { fill: P.row, alpha, radius: 8 });
  box2(x, y, TIER.w, TIER.h, {
    stroke: P.line,
    width: WEIGHT,
    alpha: alpha * (1 - gold) * (1 - ink),
    radius: 8
  });
  if (ink > 0)
    box2(x, y, TIER.w, TIER.h, {
      stroke: P.ink,
      width: WEIGHT,
      alpha: alpha * ink,
      radius: 8
    });
  if (gold > 0)
    box2(x, y, TIER.w, TIER.h, {
      stroke: P.authority,
      width: WEIGHT + 2.5 * beat,
      alpha: alpha * gold,
      radius: 8
    });
  nameText(name, c.x, c.y, { alpha, size: NOTE, set: "tiers" });
}
function caseTierStage(s, t, q) {
  if (q <= 0) return;
  const [task, , uncertainty, standard, only, funds, none] = ids14(s, [
    "this-task",
    "crosses",
    "uncertainty",
    "is-standard",
    "report-only",
    "no-funds",
    "none-other"
  ]), lead = q * arrive(t, task);
  backtestCard(CASE_X, 440, CASE_W, 140, {
    alpha: lead,
    name: 0,
    on: 1,
    dashed: 1,
    rise: 70
  });
  extensionTag(CASE_X + CASE_W, 414, lead);
  illustrative(lead);
  nameText(L("这项任务", "This task"), CASE_X + CASE_W / 2, 614, { alpha: lead });
  const set = q * arrive(t, standard), highAt = saidAt(s, "none-other", L("高风险档", "high risk")), refused = q * arrive(t, highAt);
  const again = (words) => saidAt(s, "l1l2", words), swell = (when) => {
    const p = clamp((t - when - 0.05) / 0.5);
    return p > 0 && p < 1 ? Math.sin(Math.PI * p) : 0;
  };
  tierTile(
    L("标准档", "Standard"),
    STD,
    set,
    ramp(t, arriveAt(standard) + 0.3, 0.4),
    0,
    swell(again(L("标准档", "standard")))
  );
  tierTile(
    L("高风险档", "High risk"),
    HIGH,
    refused,
    0,
    ramp(t, arriveAt(again(L("高风险档", "high risk"))), 0.15)
  );
  const reasons = [task, uncertainty - 0.3];
  [L("跨了角色", "Crosses roles"), L("有实质的不确定", "Carries material uncertainty")].forEach(
    (name, i) => nameText(name, TIER_X, 404 + i * 38, {
      alpha: q * listArrive(t, reasons, i),
      size: NOTE,
      set: "reasons"
    })
  );
  link(CASE_X + CASE_W + 20, 470, STD.x - TIER.w / 2 - 12, STD.y, {
    route: "hvh",
    mid: WAY_MID,
    width: WEIGHT,
    alpha: set,
    draw: { t, at: standard }
  });
  const notHigh = [only, funds, none];
  [
    L("只决定一份内部报告的内容", "Decides only what an internal report contains"),
    L("不动用资金", "Moves no funds"),
    // 「也不触及高风险档列出的其他情形。」 is a whole Chinese caption cue: the label drops its first word.
    L("不触及高风险档列出的其他情形", "Touches none of the other situations listed for high risk")
  ].forEach(
    (name, i) => (
      // In English 12 px higher than before, so the cross on the way to the high level stands over 60 px from "Touches
      // none …", now on the way's side (the crosses rule).
      // The first two 16 and 12 px higher than that, so 27 px and more stand between reasons and 14 px between the lines
      // of one (the English reading of the 0.35.0 preview, finding 5).
      // In Chinese 20 px higher, so the cross on the way down stands more than 60 px under them (below). The three stand at
      // one pitch, 38 px, the pitch of the standard level's reasons above: a third reason 14 px lower read as a group of
      // its own though the voice says three parallel clauses (round-0 review of the December edition, F2, 8 December);
      // at 634 the cross at y 740 stands 106 px under it.
      nameText(name, NOT_HIGH.x, L(558 + i * 38, [550, 600, 666][i]), {
        width: L(Infinity, 520),
        align: NOT_HIGH.align,
        color: P.muted,
        alpha: q * listArrive(t, notHigh, i),
        size: NOTE,
        set: "not-high"
      })
    )
  );
  link(CASE_X + CASE_W + 20, 500, HIGH.x - TIER.w / 2 - 12, HIGH.y, {
    route: "hvh",
    mid: WAY_MID,
    width: WEIGHT,
    alpha: refused,
    draw: { t, at: highAt }
  });
  cross(L(WAY_MID, (WAY_MID + HIGH.x - TIER.w / 2 - 12) / 2), L(HIGH.y - 32, HIGH.y), 24, {
    alpha: refused,
    width: WEIGHT
  });
}

// picture/film/scenes/f07/six.js
var ids15 = (s, names) => names.map((v) => at(s, v));
var SIX_AT = [...Array(6)].map((_, i) => [660 + i % 3 * 300, 410 + Math.floor(i / 3) * 76]);
var SIX_AWAY = L(0, 44);
var SIX_NAMES = [
  L("对象", "Subject"),
  L("范围", "Scope"),
  L("时间", "Time"),
  L("责任", "Responsibility"),
  L("证据", "Evidence"),
  L("行动", "Action")
];
var POINT_X = L([580, 860, 1140, 1420], [408, 838, 1268, 1698]);
var FIRST_NOTE = [["align its subject"], ["and success ", "condition ", "at the start"]];
function linedNote(t, s, id, lines, x, y, o) {
  const whole = wholeOf(lines.flat()), step = blockHeight(2, NOTE) - blockHeight(1, NOTE);
  lines.forEach(
    (parts, r) => builtNote(t, s, [id, parts], x, y + r * step, { ...o, width: Infinity, whole })
  );
}
function sixStage(s, t, q) {
  if (q <= 0) return;
  const six = at(s, "six"), head = q * arrive(t, six), whens = SIX_NAMES.map((_, i) => arriveAt(six) + 0.15 * i), points = ids15(s, ["align", "recheck", "verify-end", "handoff"]), dx = SIX_AWAY * (glide(t, arriveAt(points[0]), SIX_AWAY) - glide(t, arriveAt(points[3]), SIX_AWAY));
  whens[0] = saidAt(s, "align", L("对象", "subject"));
  force("should", L(860, 830) + dx, 330, 40, head);
  nameText(L("六条边界", "Six boundaries"), L(890, 860) + dx, 330, {
    align: "left",
    alpha: head
  });
  SIX_NAMES.forEach((name, i) => {
    const a = q * ramp(t, whens[i] - 0.15, 0.4);
    const x = SIX_AT[i][0] + dx, y = SIX_AT[i][1];
    box2(x - 130, y - 30, 260, 60, {
      fill: P.row,
      stroke: P.line,
      width: WEIGHT,
      alpha: a,
      radius: 8
    });
    nameText(name, x, y, { alpha: a, size: NOTE, set: "six" });
  });
  stroke(
    () => {
      ctx.moveTo(POINT_X[0] - 60, 620);
      ctx.lineTo(POINT_X[3] + 60, 620);
    },
    { color: P.line, width: WEIGHT, alpha: q * arrive(t, points[0]) }
  );
  force("must", POINT_X[0] - 76, 620, 44, q * arrive(t, points[0]));
  const notes = [
    [
      "align",
      // Fourth pass: broken as 「在开始时对齐 / 对象和成功条件」, so the first line is not under half the second. In
      // English set in its own lines (FIRST_NOTE).
      L(["在开始时对齐", "对象和成功条件"], FIRST_NOTE)
    ],
    // The narration's words whole, 「在」 included as in the first checkpoint (the echo-cuts sheet, row 6, D-90): two
    // lines, the first 92 % of the second.
    [
      "recheck",
      L(
        ["在重大决定或风险变化时", "重新核对事实、方案和权限"],
        ["recheck facts, ", "options and authority ", "at material decisions ", "or changed risk"]
      )
    ],
    ["verify-end", L(["结束时核验"], ["verify at the end"])],
    ["handoff", L(["中断时留下交接"], ["leave a handoff ", "when interrupted"])]
  ];
  points.forEach((when, i) => {
    dot(POINT_X[i], 620, 13, { color: P.ink, alpha: q * arrive(t, when) });
    const [id, parts] = notes[i], o = { centred: true, wholeLines: false, width: L(300, [320, 420, 270, 270][i]), alpha: q };
    if (Array.isArray(parts[0])) linedNote(t, s, id, parts, POINT_X[i], 660, o);
    else builtNote(t, s, notes[i], POINT_X[i], 660, o);
  });
}

// picture/film/scenes/f07/scene.js
var ids16 = (s, names) => names.map((v) => at(s, v));
scenes["07"] = function(s, t) {
  const [form, levels, review, task] = ids16(s, ["form", "levels", "review", "this-task"]), six = saidAt(s, "six", L("边界", "boundaries")), lowCall = lowCallCut(s);
  weightsStage(s, t, stageOut(t, form));
  formStage(s, t, stageIn(t, form) * stageOut(t, levels));
  levelsStage(s, t, stageIn(t, levels) * stageOut(t, review));
  reviewStage(s, t, stageIn(t, review) * stageOut(t, lowCall));
  lowCallStage(s, t, stageIn(t, lowCall) * stageOut(t, task));
  caseTierStage(s, t, stageIn(t, task) * stageOut(t, six));
  sixStage(s, t, stageIn(t, six));
};

// picture/film/scenes/f08/scene.js
var ids17 = (s, names) => names.map((v) => at(s, v));
var ROLE = {
  head: 960,
  top: 245,
  // In Chinese 90 px right of first set (pass r1-11b), so the card stands under the head of research's name, which
  // names it from its first frame: the lifted tag no longer joins the card, and the card would wait 1.2 s for 「这项结果」
  // (filmkit's seat check, 0.6 s). English names it 0.4 s after it comes, and its wide report name would hold the box
  // 70 px right with the card moved.
  cx: L(560, 470),
  // 23 px lower than first set (pass r1-11b), so the lifted Extension tag at the card's corner keeps 10 px under the
  // head of research's name in English (they overlapped by 9 px).
  cardY: 538,
  wayY: 580,
  rx: 1330,
  // The row of the researcher and the model review lead. 16 px lower than in 035q (035r, the zh 035q reading's
  // finding 1), so the card's gloss stands 14 px under the card and 30 px over the researcher's head: the card's
  // gloss, not his label. His role then ends 76 px over the caption (the film's least is 74 px, at 02.5).
  low: 771,
  reviewer: 1160
};
function rolesStage(s, t, q) {
  if (q <= 0) return;
  const [head, three, result, goes, own] = ids17(s, ["head", "three", "result", "goes", "own"]), [complete, reviewLead, accept, researcher, taskLead] = ids17(s, [
    "complete",
    "review-lead",
    "accept",
    "researcher",
    "task-lead"
  ]), lead = q * Math.max(opens(t, s), arrive(t, head)), { cx, rx, wayY } = ROLE, mid = cx + 170, headingAt = Math.max(head, three - 1.4), cardAt = L(Math.max(head, result - 1.2), goes - 0.2), reportAt = Math.max(L(result, goes), saidAt(s, "goes", L("内部报告", "internal report")) - 1.4), card = q * arrive(t, cardAt), report = q * arrive(t, reportAt);
  nameText(L("三个角色", "Three roles"), 960, ROLE.top, {
    alpha: q * arrive(t, headingAt)
  });
  personMark(ROLE.head, ROLE.top + 140, { color: P.authority, alpha: lead });
  nameText(L("研究负责人", "The head of research"), ROLE.head, ROLE.top + 202, {
    alpha: lead
  });
  backtestCard(cx, ROLE.cardY, 340, 130, {
    alpha: card,
    name: 0,
    on: 1,
    dashed: 1,
    rise: 60
  });
  extensionTag(cx + 340, ROLE.cardY - 28, card);
  illustrative(card);
  nameText(L("这项结果", "The result"), cx, ROLE.cardY - 30, {
    align: "left",
    alpha: q * arrive(t, result)
  });
  const decided = q * arrive(t, own);
  link(cx + 340, wayY, rx - 8, wayY, {
    width: WEIGHT,
    alpha: report,
    draw: { t, at: reportAt }
  });
  documentMark(rx, wayY - 63, 100, 124, { alpha: report, rows: 4 });
  nameText(L("内部报告", "The internal report"), rx + 50, wayY + 105, {
    alpha: report
  });
  link(ROLE.head, ROLE.top + 232, ROLE.head, wayY - 23, {
    color: P.authority,
    width: WEIGHT,
    alpha: decided,
    draw: { t, at: own }
  });
  line(ROLE.head, wayY - 23, ROLE.head, wayY + 23, {
    color: P.authority,
    width: WEIGHT,
    alpha: decided
  });
  nameText(L("本人决定", "Own decision"), ROLE.head + 20, ROLE.top + 272, {
    align: "left",
    alpha: decided,
    size: NOTE
  });
  nameText(
    L("回测能否算作完成", "Whether the backtest is complete"),
    // Centred under the card (035i; it stood 40 px left of the card's centre, the English line starting 56 px left of
    // the card), 14 px under the card's dashed edge in both editions (it stood 10 px, the Chinese 8 px, under the
    // edge; the 0.35.0 readings: Chinese finding 2, English finding 6), and 30 px over the researcher's head (ROLE.low,
    // 035r): the card's gloss, not the researcher's caption.
    mid,
    ROLE.cardY + L(159, 158),
    { alpha: q * arrive(t, complete), size: NOTE }
  );
  const reviewer = q * arrive(t, reviewLead), accepted = q * arrive(t, accept), px = ROLE.reviewer;
  personMark(px, ROLE.low, { color: P.authority, outline: true, alpha: reviewer });
  nameText(L("模型复核负责人", "Model review lead"), px, ROLE.low + 60, {
    alpha: reviewer
  });
  link(px, ROLE.low - 44, cx + 348, wayY + 40, {
    route: "vh",
    width: WEIGHT,
    alpha: accepted,
    draw: { t, at: accept }
  });
  nameText(L("验收", "Accept"), (px + cx + 348) / 2, wayY + 70, {
    alpha: accepted,
    size: NOTE
  });
  const led = q * arrive(t, researcher);
  personMark(mid, ROLE.low, { alpha: led });
  nameText(L("研究员", "The researcher"), mid, ROLE.low + 60, { alpha: led });
  nameText(L("任务负责人", "Leads the task"), mid, ROLE.low + 100, {
    color: P.muted,
    alpha: q * arrive(t, taskLead),
    size: NOTE
  });
}
function laterStage(s, t, q) {
  if (q <= 0) return;
  const [use, later2, funds, high] = ids17(s, ["use", "later", "funds", "high"]), lead = q * arrive(t, use), dx = L(0, -90);
  box2(760 + dx, 300, 400, 140, {
    stroke: P.line,
    width: WEIGHT,
    alpha: lead,
    radius: 8
  });
  nameText(L("这项任务", "This task"), 960 + dx, 270, {
    alpha: q * arrive(t, saidAt(s, "outside", L("这项任务", "this task")))
  });
  backtestCard(800 + dx, 318, 320, 104, {
    alpha: lead,
    name: 0,
    on: 1,
    dashed: 1,
    rise: 40
  });
  illustrative(lead);
  link(960 + dx, 422, 960 + dx, 592, { width: WEIGHT, alpha: lead, draw: { t, at: use } });
  nameText(
    L("把结果用于投资决策", "Using the result for investment decisions"),
    984 + dx,
    // 14 px higher than first set (pass r1-11b), so the second English line keeps 10 px from the lifted tag below.
    492,
    { align: "left", alpha: lead, size: NOTE }
  );
  const separate = q * arrive(t, later2);
  tile(
    L("以后另一项用途决定", ["A later, separate", "use decision"]),
    960 + dx,
    660,
    400,
    separate,
    { h: 120, size: LABEL, dashed: 1, edge: P.authority }
  );
  extensionTag(1160 + dx, 572, separate);
  nameText(L("涉及资金", "Involves funds"), 736 + dx, 660, {
    align: "right",
    color: P.muted,
    alpha: q * arrive(t, funds),
    size: NOTE
  });
  tile(L("高风险档", "High risk"), 960 + dx, 790, 240, q * arrive(t, high), {
    edge: P.ink
  });
}
var ROLE_X = [560, 960, 1360];
function inferStage(s, t, q) {
  if (q <= 0) return;
  const roles = ids17(s, ["lead", "owner", "acceptor"]), [policy, same] = ids17(s, ["policy", "same"]), lead = q * arrive(t, roles[0]);
  rails(360, 1560, 250, 860, lead);
  [
    [L("任务负责人", "Task lead"), P.ink],
    [L("决策负责人", "Decision owner"), P.authority],
    [L("验收人", "Acceptor"), P.authority]
  ].forEach(([name, edge], i) => {
    const enter = i ? Math.max(roles[0], roles[i] - 1.35) : roles[0], a = q * arrive(t, enter) * mix(SECOND, 1, arrive(t, roles[i])) * listLevel(t, roles, i);
    tile(name, ROLE_X[i], 450, 300, a, { edge, size: LABEL, set: "roles" });
  });
  const one = q * arrive(t, same);
  for (const x of ROLE_X)
    link(x, 482, 960, 604, {
      route: "vhv",
      mid: 540,
      width: WEIGHT,
      alpha: one,
      draw: { t, at: same }
    });
  personMark(960, 650, { alpha: one });
  nameText(L("可以是同一个人", "May be the same person"), 960, 712, {
    alpha: one
  });
  nameText(L("在政策允许时", "Where policy permits"), 960, 754, {
    color: P.muted,
    alpha: q * arrive(t, policy),
    size: NOTE
  });
  const read = saidAt(s, "infer", L("推断出", "must not be inferred")), refused = q * arrive(t, read);
  for (const [a, b] of [
    [ROLE_X[0], ROLE_X[1]],
    [ROLE_X[2], ROLE_X[1]]
  ]) {
    link(a, 316, b, 316, {
      route: "vhv",
      mid: 286,
      width: WEIGHT,
      alpha: refused,
      draw: { t, at: read }
    });
    cross((a + b) / 2, 286, 24, { alpha: refused, width: WEIGHT });
  }
  builtRule(
    t,
    s,
    [
      "infer",
      L(
        ["不能从一个角色", "推断出另一个角色的权限"],
        ["one role’s authority ", "must not be inferred ", "from another"]
      )
    ],
    972,
    802,
    { align: "center", width: 900, alpha: q }
  );
}
function crossStage(s, t, q) {
  if (q <= 0) return;
  const [crossing, accountable, interfaces, ends, dissolve] = ids17(s, [
    "cross",
    "accountable",
    "interfaces",
    "end-to-end",
    "dissolve"
  ]), lead = q * arrive(t, crossing);
  rails(140, 1780, 230, 850, lead);
  stroke(
    () => {
      ctx.moveTo(470, 540);
      ctx.lineTo(900, 540);
      ctx.moveTo(1020, 540);
      ctx.lineTo(1450, 540);
    },
    { color: P.line, width: WEIGHT, alpha: lead }
  );
  gearMark(0, 540, 30, { alpha: lead, xs: [580, 760, 1160, 1340] });
  nameText(L("跨领域的任务", "Cross-domain work"), 470, 474, {
    align: "left",
    alpha: lead
  });
  const owner = q * arrive(t, accountable), joint = q * arrive(t, interfaces), ownerName = L("对整体结果负责的人", "Accountable owner"), jointName = L("各方的专业接口", "The professional interfaces");
  personMark(960, 290, { color: P.authority, alpha: owner });
  nameText(ownerName, 960, 352, { alpha: owner });
  force("must", 960 - widest(ownerName) / 2 - 24, 352, 32, owner);
  stroke(
    () => {
      for (const [x, d] of [
        [930, -14],
        [990, 14]
      ]) {
        ctx.moveTo(x + d, 508);
        ctx.lineTo(x, 508);
        ctx.lineTo(x, 572);
        ctx.lineTo(x + d, 572);
      }
    },
    { color: P.ink, width: WEIGHT, alpha: joint }
  );
  nameText(jointName, 960, 474, { alpha: joint });
  force("must", 960 - widest(jointName) / 2 - 24, 474, 32, joint);
  nameText(L("各方需要什么", "What each side needs"), 960, 606, {
    color: P.muted,
    alpha: joint,
    size: NOTE
  });
  nameText(L("交付附带哪些证据", "What evidence accompanies delivery"), 960, 640, {
    color: P.muted,
    alpha: joint,
    size: NOTE
  });
  const whole = q * arrive(t, ends);
  link(470, 690, 1450, 690, {
    color: P.ink,
    width: WEIGHT,
    alpha: whole,
    draw: { t, at: ends }
  });
  dot(470, 690, 9, { color: P.ink, alpha: whole });
  nameText(L("端到端的责任", "End-to-end responsibility"), 960, 730, {
    alpha: whole
  });
  refusedName(L("消散成人人有份", "Dissolve into everyone"), 960, 800, {
    alpha: q * arrive(t, dissolve),
    size: NOTE
  });
}
var widest = (v) => Math.max(...[v].flat().map((x) => measure(x, LABEL)));
scenes["08"] = function(s, t) {
  const [use, lead, crossing] = ids17(s, ["use", "lead", "cross"]);
  rolesStage(s, t, stageOut(t, use));
  laterStage(s, t, stageIn(t, use) * stageOut(t, lead));
  inferStage(s, t, stageIn(t, lead) * stageOut(t, crossing));
  crossStage(s, t, stageIn(t, crossing));
};

// picture/film/scenes/f09/scene.js
var ids18 = (s, names) => names.map((v) => at(s, v));
var widest2 = (v, size = LABEL) => Math.max(...[v].flat().map((x) => measure(x, size)));
var FIRST = { decisionY: 400, decisionW: 480, pageX: 920, pageY: 650, depthX: 1130 };
function firstStage(s, t, q) {
  if (q <= 0) return;
  const [first, depth] = ids18(s, ["decide-first", "depth"]);
  const decisionName = L("分析要支持的决定", "The decision an analysis supports"), depthName = L("分析的深度", "Its depth"), w1 = Math.max(FIRST.decisionW, widest2(decisionName) + 64), w2 = widest2(depthName) + 64, left = 960 - w1 / 2, a1 = q * arrive(t, Math.min(first, s.words[0].start)), a2 = q * arrive(t, depth);
  force("should", left - 24, FIRST.decisionY, 44, a1);
  tile(decisionName, 960, FIRST.decisionY, w1, a1, {
    edge: P.authority,
    size: LABEL,
    h: 100
  });
  documentMark(FIRST.pageX - 45, FIRST.pageY - 56, 90, 112, { alpha: a1, rows: 3 });
  link(FIRST.pageX, FIRST.pageY - 60, FIRST.pageX, FIRST.decisionY + 58, {
    width: WEIGHT,
    alpha: a1
  });
  link(FIRST.depthX, FIRST.decisionY + 54, FIRST.depthX, FIRST.pageY - 40, {
    width: WEIGHT,
    alpha: a2,
    draw: { t, at: depth }
  });
  tile(depthName, FIRST.depthX, FIRST.pageY, w2, a2, { size: LABEL });
}
var EDGES = [240, 960, 1680];
var PLACES = [
  [630, 0],
  [1300, 0],
  [630, 224],
  [1300, 224]
];
var BOARD_TOP = 340;
var BOARD_BOTTOM = 790;
var ROW_RULE = 574;
var B_DY = -54;
var GROUP_TOP = 366;
var ROLE_GAP = 40;
var framesAt = (s) => {
  const pointer = Math.min(...ids18(s, ["record", "four-groups"]));
  return en ? thoughtStart(pointer) : pointer;
};
function frameStage(s, t, q) {
  if (q <= 0) return;
  const [record, groups] = ids18(s, ["record", "four-groups"]);
  const heading = L("四组问题", "Four groups of questions"), recordName = L("现有的记录", "The existing record"), hw = widest2(heading), rw = widest2(recordName, NOTE), row2 = 24 + hw + 48 + 36 + 14 + rw, x0 = 960 - row2 / 2, head = q * arrive(t, L(groups, framesAt(s))), kept2 = q * arrive(t, L(record, framesAt(s))), keptName = q * arrive(t, L(record, Math.max(framesAt(s), record - 1.4)));
  force("must", x0, 360 + B_DY, 36, head);
  nameText(heading, x0 + 24, 360 + B_DY, { align: "left", alpha: head });
  if (en) tile(PAGES[1][1], 960, 222, 384, head, { edge: P.authority, h: 72, set: "pages" });
  recordMark(x0 + 24 + hw + 48, 336 + B_DY, 36, 48, { alpha: kept2, rows: 2 });
  nameText(recordName, x0 + 24 + hw + 48 + 50, 360 + B_DY, {
    align: "left",
    alpha: keptName,
    size: NOTE
  });
  const said = ids18(s, ["who-decides", "problem", "known", "ownership"]), pointer = Math.min(record, groups);
  const columns = q * arrive(t, L(pointer, Math.max(pointer, said[0] - 1.5)));
  rails(EDGES[0], EDGES[2], BOARD_TOP, BOARD_BOTTOM, columns);
  stroke(
    () => {
      ctx.moveTo(EDGES[1], BOARD_TOP);
      ctx.lineTo(EDGES[1], BOARD_BOTTOM);
      ctx.moveTo(EDGES[0], ROW_RULE);
      ctx.lineTo(EDGES[2], ROW_RULE);
    },
    { color: P.line, width: WEIGHT, alpha: columns }
  );
  const names = [
    L("谁在何时之前决定什么", "Who decides what and by when"),
    L("问题本身", "The problem itself"),
    L("已知和未知", ["What is known", "and unknown"]),
    L("归属", "Ownership")
  ];
  const items = [
    null,
    L(
      ["对象", "受影响的人", "现状", "比较基准", "目标", "成功标准", "不做的事", "约束"],
      [
        "Subject",
        "Who is affected",
        "Present state",
        "Comparison baseline",
        "Target",
        "Success criteria",
        "Non-goals",
        "Constraints"
      ]
    ),
    L(["哪些事实已知", "哪些未知会影响决定"], ["Which facts are known", "Which unknowns matter"]),
    // Who owns the work, who has authority to decide, who accepts it (decide.md:36-37): the film's three role names,
    // said in 08.4, as the film's concepts name them (content/concepts.toml:46).
    L(["任务负责人", "决策负责人", "验收人"], ["Task lead", "Decision owner", "Acceptor"])
  ];
  names.forEach((name, i) => {
    const [x, dy] = PLACES[i];
    const named = nameText(name, x, GROUP_TOP + dy, {
      valign: "top",
      alpha: q * listArrive(t, said, i),
      set: "groups"
    });
    const blocks = items[i] && items[i].length > 4 ? [items[i].slice(0, 4), items[i].slice(4)] : [items[i]];
    const asItems = !en && i === 2, asRow = en && i === 3;
    blocks.forEach((block, k) => {
      if (!block) return;
      const bx = blocks.length > 1 ? x + (k ? 140 : -140) : x, by = named.bottom + 18, o = { valign: "top", color: P.muted, alpha: q * arrive(t, said[i]), size: NOTE };
      if (asItems) block.forEach((v, r) => nameText(v, bx, by + r * labelSize(NOTE) * LEADING, o));
      else if (asRow) {
        const widths = block.map((v) => measure(v, NOTE)), whole = wholeOf(block);
        let left = bx - (widths.reduce((sum, w) => sum + w, 0) + ROLE_GAP * (block.length - 1)) / 2;
        block.forEach((v, r) => {
          text(v, left, by + labelSize(NOTE) / 2, NOTE, {
            align: "left",
            color: P.muted,
            alpha: o.alpha,
            whole
          });
          left += widths[r] + ROLE_GAP;
        });
      } else if (i === 1 && k === 1) {
        const em = labelSize(NOTE), ats2 = block.map(
          (_, r) => r < block.length - 1 ? said[i] : clauseStart(at(s, "constraints"))
        );
        builtLabel(t, block, ats2, bx, by + em / 2 + em * LEADING * (block.length - 1) / 2, {
          alpha: q,
          size: NOTE,
          color: P.muted
        });
      } else nameText(block, bx, by, o);
    });
  });
}
var ROW_DX = L(20, 0);
function constraintsStage(s, t, q) {
  if (q <= 0) return;
  const [constraints, collecting, notGoal, which] = ids18(s, [
    "constraints",
    "collecting",
    "not-goal",
    "which"
  ]);
  const c = q * arrive(t, constraints);
  rails(240, 1720, 270, 820, c);
  const dx = ROW_DX;
  box2(720 + dx, 290, 440, 140, { fill: P.row, alpha: c, radius: 8 });
  box2(720 + dx, 290, 440, 140, {
    stroke: P.line,
    width: WEIGHT,
    alpha: c,
    radius: 8
  });
  nameText(L("约束", "Constraints"), 940 + dx, 326, { alpha: c });
  nameText(
    L("时间、成本、合规、技术和资源", ["Time, cost, compliance,", "technical and resource"]),
    940 + dx,
    L(380, 386),
    { color: P.muted, alpha: q * arrive(t, constraints + 0.35), size: NOTE }
  );
  const g = q * arrive(t, collecting), j = q * arrive(t, which);
  tableMark(630, 600, 120, 84, { alpha: g });
  nameText(L("收集信息", "Collecting information"), 690, 726, { alpha: g });
  nameText(L("本身不是目的", "is not the goal"), 690, 768, {
    color: P.muted,
    alpha: q * arrive(t, notGoal),
    size: NOTE
  });
  link(758, 642, 1290, 642, { width: WEIGHT, alpha: j, draw: { t, at: which } });
  balanceMark(1350, 640, { alpha: j });
  const jw = widest2(L("能改变哪个判断", "Which judgment it could change"));
  force("should", 1350 - jw / 2 - 24, 726, 36, j);
  nameText(L("能改变哪个判断", "Which judgment it could change"), 1350, 726, {
    alpha: j
  });
}
var CARD_X = L(585, 553);
var DECISION = { x: L(1185, 1173), y: 397, w: L(400, 440) };
var TIME_Y = 712;
var TIME_X = [640, 1360];
var WINDOW = [1040, 1200];
function caseStage3(s, t, q) {
  if (q <= 0) return;
  const [backtest, toSupport, goesInto, deadline, window2] = ids18(s, [
    "this-backtest",
    "to-support",
    "goes-into",
    "deadline",
    "window"
  ]), lead = q * arrive(t, backtest);
  backtestCard(CARD_X, 412, 360, 130, {
    alpha: lead,
    name: 0,
    on: 1,
    dashed: 1,
    rise: 60
  });
  extensionTag(CARD_X + 360, 384, lead);
  illustrative(lead);
  nameText(L("这项回测", "This backtest"), CARD_X + 180, 602, { alpha: lead });
  const supports = q * arrive(t, toSupport), decision = q * arrive(t, goesInto), left = DECISION.x - DECISION.w / 2;
  link(CARD_X + 360, 477, left - 8, DECISION.y, {
    route: "hvh",
    mid: (CARD_X + 360 + left) / 2,
    width: WEIGHT,
    alpha: supports,
    draw: { t, at: toSupport }
  });
  nameText(L("要支持的决定", "The decision to support"), DECISION.x, DECISION.y - 76, {
    color: P.muted,
    alpha: supports,
    size: NOTE
  });
  tile("", DECISION.x, DECISION.y, DECISION.w, supports, { h: 96, size: LABEL, edge: P.authority });
  nameText(
    L("结果能否写进内部报告", ["Whether the result goes", "into the internal report"]),
    DECISION.x,
    DECISION.y,
    {
      alpha: decision,
      size: LABEL
    }
  );
  const due = q * arrive(t, deadline), open = q * arrive(t, window2), mid = (WINDOW[0] + WINDOW[1]) / 2;
  line(TIME_X[0], TIME_Y, TIME_X[1], TIME_Y, { color: P.line, width: WEIGHT, alpha: due });
  nameText(L("期限", "Its deadline"), TIME_X[0] - 20, TIME_Y, { align: "right", alpha: due });
  line(WINDOW[0], TIME_Y, WINDOW[1], TIME_Y, {
    color: P.authority,
    width: WEIGHT * 2,
    alpha: open
  });
  for (const x of WINDOW)
    line(x, TIME_Y - 18, x, TIME_Y + 18, { color: P.authority, width: WEIGHT, alpha: open });
  link(mid, DECISION.y + 56, mid, TIME_Y - 28, {
    color: P.authority,
    width: WEIGHT,
    alpha: open,
    draw: { t, at: window2 }
  });
  nameText(L("报告的发布窗口", "The report’s release window"), mid, TIME_Y + 54, {
    alpha: open
  });
}
scenes["09"] = function(s, t) {
  const [constraints, backtest] = ids18(s, ["constraints", "this-backtest"]);
  const pointer = framesAt(s);
  const boxed = en ? saidAt(s, "constraints", "also") : constraints;
  firstStage(s, t, stageOut(t, pointer));
  frameStage(s, t, stageIn(t, pointer) * stageOut(t, boxed));
  constraintsStage(s, t, stageIn(t, boxed) * stageOut(t, backtest));
  caseStage3(s, t, stageIn(t, backtest));
};

// picture/film/scenes/f10/scene.js
var ids19 = (s, names) => names.map((v) => at(s, v));
var widest3 = (v, size = LABEL) => Math.max(...[v].flat().map((x) => measure(x, size)));
var KINDS = [
  L("事实", "Fact"),
  L("假设", "Hypothesis"),
  L("推论", "Inference"),
  L("判断", "Judgment"),
  L("决定", "Decision"),
  L("行动", "Action")
];
var CELL_X = [580, 1340];
var ROW_TOP = [200, 406, 612];
var BOARD = { left: 200, right: 1720, top: 200, bottom: 818 };
var NAME_DY = 30;
var BODY_DY = 58;
var STEP = labelSize(NOTE) * 1.3;
var OTHERS = [
  {
    statement: L(
      ["结果可能依赖模拟决策时还没有的信息"],
      ["The result could depend on information", "unavailable at the simulated decision"]
    ),
    withIt: L(["推理和其他解释"], ["Reasoning and alternative explanations"])
  },
  {
    statement: L(
      ["这项结果当时的有效性仍未证明"],
      ["The result’s point-in-time", "validity remains unproved"]
    ),
    withIt: L(["标准、把握和限度"], ["Criterion, confidence and limits"])
  },
  {
    statement: L(["这次发布不含这项结果"], ["The release goes ahead", "without this result"]),
    withIt: L(
      ["决策负责人、取舍和重新审视的条件"],
      ["Decision owner, trade-off", "and revisit condition"]
    )
  },
  {
    // The case's action as 10.6 states it, with its owner, deadline and completion condition.
    statement: L(
      ["研究员在比对开始之前把假设写进工作记录"],
      ["The researcher writes the hypothesis", "into the work record before any comparison"]
    ),
    withIt: L(["负责人、期限和完成条件"], ["Owner, deadline and completion condition"])
  }
];
function boardStage(s, t, q) {
  if (q <= 0) return;
  const [six, distinct] = ids19(s, ["six", "distinct"]), kinds = ids19(s, ["fact", "hypothesis", "inference", "judgment", "decision", "action"]), again = ids19(s, ["inference-2", "judgment-2", "decision-2", "action-2"]), [isFact, isHypothesis, shows, vendor] = ids19(s, [
    "is-fact",
    "is-hypothesis",
    "shows",
    "vendor-date"
  ]), lead = q * Math.max(opens(t, s), arrive(t, six));
  nameText(L("六种说法", "Six kinds of statement"), 960, BOARD.top - 40, {
    alpha: q * arrive(t, s.words[0].start)
  });
  rails(BOARD.left, BOARD.right, BOARD.top, BOARD.bottom, lead, [960]);
  stroke(
    () => {
      for (const y of ROW_TOP.slice(1)) {
        ctx.moveTo(BOARD.left, y);
        ctx.lineTo(BOARD.right, y);
      }
    },
    { color: P.line, width: WEIGHT, alpha: lead }
  );
  const apart = L("应当把它们分开", "Should keep them distinct"), kept2 = q * arrive(t, distinct);
  force("should", 960 - widest3(apart, NOTE) / 2 - 24, BOARD.bottom + 33, 32, kept2);
  nameText(apart, 960, BOARD.bottom + 33, { color: P.muted, alpha: kept2, size: NOTE });
  const cased = q * arrive(t, kinds[2]);
  extensionTag(BOARD.right, BOARD.top - 36, cased);
  illustrative(cased);
  const lit = [
    [P.evidence, ramp(t, arriveAt(isFact), 0.4)],
    [P.unknown, ramp(t, arriveAt(isHypothesis), 0.4)]
  ];
  const said = [
    [
      [
        "vendor-date",
        L(
          ["供应商在哪一天重新发布了价格"],
          ["The date on which the vendor ", "republished its prices"]
        )
      ],
      ["fact-with", L(["来源、对象、时间和范围"], ["Source, subject, time and scope"])]
    ],
    [
      [
        "hindsight",
        L(
          ["好结果来自事后才知道的数值"],
          ["The strong result comes from values ", "known only in hindsight"]
        )
      ],
      ["refute", L(["什么观察能推翻它"], ["The observation that could refute it"])]
    ]
  ];
  const level = mix(
    mix(1, SECOND, ramp(t, arriveAt(thoughtStart(again[0])), 0.1)),
    1,
    ramp(t, arriveAt(shows), 0.4)
  );
  said.forEach(([statement, withIt], i) => {
    const x = CELL_X[i], top = ROW_TOP[0];
    nameText(KINDS[i], x, top + NAME_DY, {
      color: blend(P.ink, lit[i][0], lit[i][1]),
      alpha: q * listArrive(t, kinds, i),
      set: "kinds"
    });
    const body = builtNote(t, s, statement, x, top + BODY_DY, {
      centred: true,
      wholeLines: false,
      width: 640,
      alpha: q * level
    });
    const rule = body.bottom + STEP * 0.45;
    link(x - 80, rule, x + 80, rule, {
      width: WEIGHT,
      alpha: q * arrive(t, at(s, withIt[0])) * level,
      draw: { t, at: at(s, withIt[0]) },
      end: false
    });
    builtNote(t, s, withIt, x, body.bottom + STEP * 0.9, {
      centred: true,
      width: 640,
      color: P.muted,
      alpha: q * mutedLevel(level)
    });
  });
  const listed = cue(s, "各要带上什么", "what to state");
  OTHERS.forEach(({ statement, withIt }, k) => {
    const i = k + 2, x = CELL_X[i % 2], top = ROW_TOP[Math.floor(i / 2)], shown = q * arrive(t, kinds[i]), whole = [KINDS[i], statement.join(" "), withIt.join(" ")].join(" · "), back = ramp(t, arriveAt(again[k]), 0.1), named = mix(mix(1, SECOND, ramp(t, arriveAt(vendor), 0.4)), 1, back), written = mix(SECOND, 1, back), ruled = arriveAt(shows) + 0.35 * k, em = labelSize(NOTE), draw = (v, y2, o) => text(v, x, y2, o.size, { align: "center", whole, set: "kinds", ...o });
    draw(KINDS[i], top + NAME_DY, { size: LABEL, alpha: q * listArrive(t, kinds, i) * named });
    let y = top + BODY_DY + em / 2 - STEP;
    statement.forEach((v) => draw(v, y += STEP, { size: NOTE, alpha: shown * written }));
    const rule = y + em / 2 + STEP * 0.45;
    link(x - 80, rule, x + 80, rule, {
      width: WEIGHT,
      alpha: shown * ramp(t, ruled, 0.4),
      draw: { t, at: ruled + 0.15 },
      end: false
    });
    y += em + STEP * 0.9 - STEP;
    withIt.forEach(
      (v) => draw(v, y += STEP, {
        size: NOTE,
        color: P.muted,
        alpha: shown * arrive(t, listed + 0.3 * k)
      })
    );
  });
}
var FOUR_X = [480, 800, 1120, 1440];
function changeStage(s, t, q) {
  if (q <= 0) return;
  const four = ids19(s, ["subject", "definition", "criterion", "cutoff"]), [discussion, changes, said] = ids19(s, ["discussion", "changes", "said"]), lead = q * arrive(t, Math.min(discussion, four[0]));
  rails(320, 1600, 410, 700, lead);
  stroke(
    () => {
      for (const x of [640, 960, 1280]) {
        ctx.moveTo(x, 420);
        ctx.lineTo(x, 560);
      }
    },
    { color: P.line, width: WEIGHT, alpha: lead }
  );
  nameText(L("讨论中", "In discussion"), 960, 360, {
    alpha: q * arrive(t, discussion)
  });
  const moved2 = q * arrive(t, changes);
  [
    L("对象", "Subject"),
    L("定义", "Definition"),
    // One line (the films session's decision, 26 November 21:26): with the film's own font on the engine's native canvas
    // it is 273.6 px wide in its 320 px cell, 22.9 and 23.5 px from the dividers; the clearance walk's headless width
    // estimate (−1 px) is wrong for this pair, and its report names the pair with the font's figures.
    L("比较标准", "Comparison criterion"),
    // The narration's own 「截止时点」, as 10.5 and 15.3 say it (round 1 of the December edition's review, F3: the
    // label had given the cutoff a second name). Four characters, as 「比较标准」, in its 320 px cell.
    L("截止时点", "Time cutoff")
  ].forEach((name, i) => {
    nameText(name, FOUR_X[i], 470, {
      alpha: q * listArrive(t, four, i),
      set: "changed"
    });
    link(FOUR_X[i] - 100, 520, FOUR_X[i] + 100, 520, {
      color: P.ink,
      width: WEIGHT,
      alpha: moved2,
      draw: { t, at: changes },
      end: false
    });
  });
  const rule = L("必须明说", "It must be said"), a = q * arrive(t, said);
  force("must", 960 - widest3(rule) / 2 - 24, 636, 36, a);
  nameText(rule, 960, 636, { alpha: a });
}
var LINE_Y = 640;
var WRITER_X = L(520, 480);
var HYP_X = L(660, 620);
var REC_X = L(1180, 1240);
var HYP_Y = [415, 475];
function recordStage(s, t, q) {
  if (q <= 0) return;
  const [before, writer, hypothesis, refuting, record] = ids19(s, [
    "before",
    "writer",
    "this-hypothesis",
    "would-refute",
    "work-record"
  ]), lead = q * arrive(t, before);
  line(380, LINE_Y, 1540, LINE_Y, { color: P.line, width: WEIGHT, alpha: lead });
  line(1460, LINE_Y - 24, 1460, LINE_Y + 24, { color: P.ink, width: WEIGHT, alpha: lead });
  nameText(L("比对开始之前", "Before any comparison"), 1440, LINE_Y + 58, {
    align: "right",
    alpha: lead
  });
  const who = q * arrive(t, writer);
  personMark(WRITER_X, HYP_Y[0] + 34, { alpha: who });
  nameText(L("研究员", "The researcher"), WRITER_X, HYP_Y[0] + 96, { alpha: who });
  const hyp = L("这个假设", "The hypothesis"), obs = L("能推翻它的观察", "The observation that would refute it"), from = HYP_X + Math.max(widest3(hyp), widest3(obs)) + 16;
  nameText(hyp, HYP_X, HYP_Y[0], {
    align: "left",
    alpha: q * arrive(t, hypothesis)
  });
  nameText(obs, HYP_X, HYP_Y[1], { align: "left", alpha: q * arrive(t, refuting) });
  const kept2 = q * arrive(t, record);
  for (const y of HYP_Y)
    link(from, y, REC_X - 8, y, {
      width: WEIGHT,
      alpha: kept2,
      draw: { t, at: record }
    });
  recordMark(REC_X, 330, 160, 190, { alpha: kept2, rows: 3 });
  extensionTag(REC_X + 160, 302, kept2);
  illustrative(who);
  nameText(L("工作记录", "The work record"), REC_X + 80, 560, { alpha: kept2 });
  line(REC_X + 80, 590, REC_X + 80, LINE_Y - 12, { color: P.evidence, width: WEIGHT, alpha: kept2 });
  line(REC_X + 80, LINE_Y - 24, REC_X + 80, LINE_Y + 24, {
    color: P.evidence,
    width: WEIGHT,
    alpha: kept2
  });
}
var PART_Y = [360, 450, 540, 630, 720];
function boundedStage(s, t, q) {
  if (q <= 0) return;
  const parts = ids19(s, ["supports", "confidence", "possible", "next", "would-change"]), lead = q * arrive(t, at(s, "bounded"));
  const rule = L("结论必须有边界", "A conclusion must be bounded");
  force("must", 960 - widest3(rule) / 2 - 24, 250, 36, lead);
  nameText(rule, 960, 250, { alpha: lead });
  rails(520, 1400, 300, 790, lead);
  for (const y of PART_Y) line(520, y, 534, y, { color: P.line, width: WEIGHT, alpha: lead });
  [
    L("证据支持什么", "What the evidence supports"),
    L("把握和限度", "The confidence and limits"),
    L("还有哪些可能", "What remains possible"),
    L("下一步核验什么", "The next verification"),
    L("什么观察会改变判断", "What later observation would change the judgment")
  ].forEach(
    (name, i) => nameText(name, 960, PART_Y[i], {
      alpha: q * listArrive(t, parts, i),
      set: "bounded"
    })
  );
}
var STEP_X2 = [400, 773, 1147, 1520];
var STEPS = [
  [L("理清关系", "Model the relationships"), "must"],
  [L("注明来源", "Bind the observations"), "should"],
  [L("检验假设", "Test the hypotheses"), "should"],
  [L("限定结论", "Bound the conclusion"), "must"]
];
function modelStage(s, t, q) {
  if (q <= 0) return;
  const [model, steps, required, errors] = ids19(s, ["model", "steps", "required", "errors"]), lead = q * arrive(t, model);
  nameText(L("刚好够用的模型", "The smallest sufficient model"), 960, 226, {
    alpha: lead
  });
  nameText(L("分四步", "Has four steps"), 960, 272, {
    color: P.muted,
    alpha: q * arrive(t, steps),
    size: NOTE
  });
  const TW = L(300, 340), clear = L(10, 4), barW = (kind) => kind === "must" ? 8 : 10, barX = (i) => (i ? (STEP_X2[i - 1] + STEP_X2[i]) / 2 : (200 + STEP_X2[0] - TW / 2) / 2) - barW(STEPS[i][1]) / 2;
  rails(200, 1720, 300, 800, lead);
  const forced = q * arrive(t, required);
  stroke(
    () => {
      for (let i = 0; i < 3; i++) {
        ctx.moveTo(STEP_X2[i] + TW / 2, 380);
        ctx.lineTo(STEP_X2[i + 1] - TW / 2, 380);
      }
    },
    { color: P.line, width: WEIGHT, alpha: lead * (1 - forced) }
  );
  stroke(
    () => {
      for (let i = 0; i < 3; i++) {
        const x = barX(i + 1);
        ctx.moveTo(STEP_X2[i] + TW / 2, 380);
        ctx.lineTo(x - clear, 380);
        ctx.moveTo(x + barW(STEPS[i + 1][1]) + clear, 380);
        ctx.lineTo(STEP_X2[i + 1] - TW / 2, 380);
      }
    },
    { color: P.line, width: WEIGHT, alpha: lead * forced }
  );
  STEPS.forEach(([name2, kind], i) => {
    const a = q * ramp(t, arriveAt(model) + 0.15 * (i + 1), 0.4);
    tile(name2, STEP_X2[i], 380, TW, a, { set: "steps" });
    force(kind, barX(i), 380, 44, forced);
  });
  nameText(L("其中有必须遵守的", "Some of them required"), 960, 460, {
    color: P.muted,
    alpha: forced,
    size: NOTE
  });
  const seven = q * arrive(t, errors), name = L("七种应当检查的推理错误", ["Seven reasoning errors", "should be checked"]);
  documentMark(640, 560, 100, 170, { alpha: seven, rows: 7 });
  force("should", 784, 645, 44, seven);
  nameText(name, 806, 645, { align: "left", alpha: seven });
}
var mapCut = (s) => en ? saidAt(s, "errors", "checked") : at(s, "page");
function mapStage2(s, t, q) {
  if (q <= 0) return;
  const page = mapCut(s);
  pageMap(520, {
    alpha: q * arrive(t, page),
    lit: 1,
    lift: clamp(ramp(t, arriveAt(page) + L(0.3, 0), 0.4))
  });
}
scenes["10"] = function(s, t) {
  const [discussion, subject, before, bounded, model] = ids19(s, [
    "discussion",
    "subject",
    "before",
    "bounded",
    "model"
  ]), page = mapCut(s), change = Math.min(discussion, subject);
  boardStage(s, t, stageOut(t, change));
  changeStage(s, t, stageIn(t, change) * stageOut(t, before));
  recordStage(s, t, stageIn(t, before) * stageOut(t, bounded));
  boundedStage(s, t, stageIn(t, bounded) * stageOut(t, model));
  modelStage(s, t, stageIn(t, model) * stageOut(t, page));
  mapStage2(s, t, stageIn(t, page));
};

// picture/film/scenes/f11/stage.js
var ids20 = (s, names) => names.map((v) => at(s, v));
var within = (s, word, lead = 1.3) => s.words.find((w) => w.start >= word - lead - 1e-6)?.start ?? word;
var widest4 = (v, size = LABEL) => Math.max(...[v].flat().map((x) => measure(x, size)));

// picture/film/scenes/f11/projection.js
var GRID_X = [800, 1120];
var GRID_Y = [512, 608];
var GRID_GATHER_Y = 460;
var GRID_TILE = { w: 300, h: 80 };
var GRID_LEFT = 560;
var GRID_RIGHT = 1360;
var GRID_SEAL_Y = 372;
function wordCentre(parts, word, x, width, size = NOTE) {
  for (const line2 of growTexts(parts, width, size)) {
    const pieces = line2.map(([, v]) => v), text2 = pieces.join(""), k = text2.indexOf(word);
    if (k < 0) continue;
    const span = pieces.reduce((w, v) => w + measure(v, size), 0), left = x - span / 2 + hangOf(text2, "center", size);
    return left + measure(text2.slice(0, k), size) + measure(word, size) / 2;
  }
  throw Error(`No ${word} in ${parts.join("")}`);
}
function projectionStage(s, t, q) {
  if (q <= 0) return;
  const kinds = ids20(s, ["reports", "catalogs", "caches", "summaries"]), [projections, designation, truth, history, preserved] = ids20(s, [
    "projections",
    "designation",
    "source-of-truth",
    "history",
    "preserved"
  ]), dx = L(0, -40), mid = (GRID_X[0] + GRID_X[1]) / 2 + dx;
  line(GRID_LEFT + dx, GRID_GATHER_Y, GRID_RIGHT + dx, GRID_GATHER_Y, {
    color: P.line,
    width: WEIGHT,
    alpha: q
  });
  [
    L("报告", "Reports"),
    L("目录", "Catalogs"),
    L("缓存", "Caches"),
    L("智能体的摘要", "Agent summaries")
  ].forEach(
    (name, i) => tile(
      name,
      GRID_X[i % 2] + dx,
      GRID_Y[Math.floor(i / 2)],
      GRID_TILE.w,
      i ? q * listArrive(t, kinds, i) : q,
      {
        set: "projections",
        h: GRID_TILE.h
      }
    )
  );
  const named = q * arrive(t, projections);
  nameText(L("投影", "Projections"), GRID_RIGHT + 24 + dx, GRID_GATHER_Y, {
    align: "left",
    alpha: named
  });
  const sealed = q * arrive(t, designation), sourced = q * arrive(t, truth);
  const sx = mid - 120;
  link(sx, GRID_GATHER_Y, sx, GRID_SEAL_Y + 44, {
    width: WEIGHT,
    alpha: sealed,
    draw: { t, at: designation }
  });
  sealMark(sx, GRID_SEAL_Y, 36, { alpha: sealed });
  nameText(
    L(["经过授权的", "明确指定"], "An explicit, authorized designation"),
    sx - 48,
    GRID_SEAL_Y,
    { align: "right", alpha: sealed, size: NOTE }
  );
  link(sx + 44, GRID_SEAL_Y, sx + 176, GRID_SEAL_Y, {
    width: WEIGHT,
    alpha: sourced,
    draw: { t, at: truth }
  });
  recordMark(sx + 182, GRID_SEAL_Y - 60, 96, 120, { alpha: sourced });
  nameText(L("权威来源", "The source of truth"), sx + 298, GRID_SEAL_Y, {
    align: "left",
    alpha: sourced
  });
  const kept2 = q * arrive(t, history), kindWords = L(["修订", "回填", "派生"], ["revisions", "backfills", "derivations"]), note = L(
    ["修订、", "回填和", "派生的历史"],
    ["The history of revisions,", " backfills and derivations"]
  ), noteWidth = L(620, 720);
  line(GRID_X[0] - 130 + dx, 680, GRID_X[1] + 130 + dx, 680, {
    color: P.line,
    width: WEIGHT,
    alpha: kept2
  });
  kindWords.forEach((word) => {
    const x = wordCentre(note, word, mid, noteWidth);
    line(x, 662, x, 698, {
      color: P.evidence,
      width: WEIGHT,
      alpha: q * arrive(t, saidAt(s, "history", word))
    });
  });
  builtNote(t, s, ["history", note], mid, 724, {
    centred: true,
    wholeLines: false,
    width: noteWidth,
    alpha: q
  });
  const keep = q * arrive(t, preserved), keepName = L("应当保留", "Should be preserved");
  force("should", mid - widest4(keepName, NOTE) / 2 - 24, 786, 32, keep);
  nameText(keepName, mid, 786, { alpha: keep, size: NOTE, color: P.muted });
}

// picture/film/scenes/f11/scene.js
var SHOW_Y = [600, 684, 768];
var NEED_Y = [596, 652, 708, 764];
var CLAIM_Y = 450;
var DATA_X = 560;
var USE_X = 1300;
var SHOW_X = 780;
var GATHER = 890;
var NEED_X2 = L(1170, 1140);
function fitStage(s, t, q) {
  if (q <= 0) return;
  const [data, use, fit, trusted, establish] = ids20(s, [
    "data",
    "use",
    "fit",
    "trusted",
    "establish"
  ]), lead = q * Math.max(opens(t, s), arrive(t, data));
  tableMark(DATA_X, CLAIM_Y - 62, 116, 124, { alpha: lead });
  nameText(L("数据", "Data"), DATA_X + 58, CLAIM_Y + 94, { alpha: lead });
  const fitIn = q * arrive(t, fit), fitName = L("证明适合", "Shown fit"), fitX = (DATA_X + 128 + USE_X - 150) / 2, used = lead;
  line(DATA_X + 128, CLAIM_Y, USE_X - 152, CLAIM_Y, { color: P.line, width: WEIGHT, alpha: used });
  force("must", fitX - widest4(fitName, NOTE) / 2 - 24, CLAIM_Y - 40, 32, fitIn);
  nameText(fitName, fitX, CLAIM_Y - 40, { alpha: fitIn, size: NOTE });
  tile(L("具体用途", "A specific use"), USE_X, CLAIM_Y, 300, used, { edge: P.ink, h: 96 });
  beats(t, USE_X, CLAIM_Y, 172, [use], { alpha: used });
  const trust = q * arrive(t, trusted);
  link(USE_X, CLAIM_Y - 52, USE_X, CLAIM_Y - 84, {
    width: WEIGHT,
    alpha: trust,
    draw: { t, at: trusted }
  });
  tile(L("可信的", "Trusted"), USE_X, CLAIM_Y - 120, 180, trust, { edge: P.ink });
  const shows = ids20(s, ["file", "chart", "signal"]), a = shows.map((v) => q * arrive(t, v)), x0 = SHOW_X;
  documentMark(x0 + 6, SHOW_Y[0] - 32, 52, 64, { alpha: a[0] });
  const cy = SHOW_Y[1];
  stroke(
    () => {
      ctx.moveTo(x0, cy - 32);
      ctx.lineTo(x0, cy + 32);
      ctx.lineTo(x0 + 66, cy + 32);
      ctx.moveTo(x0 + 10, cy + 20);
      ctx.lineTo(x0 + 28, cy);
      ctx.lineTo(x0 + 42, cy + 8);
      ctx.lineTo(x0 + 62, cy - 24);
    },
    { color: P.ink, width: WEIGHT, alpha: a[1] }
  );
  const wave = [];
  for (let i = 0; i <= 30; i++)
    wave.push([x0 + i * 2.2, SHOW_Y[2] + 6 - 18 * Math.sin(i * 0.55) * (i / 30)]);
  stroke(() => wave.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)), {
    color: P.evidence,
    width: WEIGHT,
    alpha: a[2]
  });
  [
    L("文件能读", "A readable file"),
    L("图表好看", "An attractive chart"),
    L("模型信号有希望", "A promising model signal")
  ].forEach(
    (name, i) => nameText(name, x0 - 24, SHOW_Y[i], {
      align: "right",
      alpha: q * listArrive(t, shows, i),
      size: NOTE,
      set: "shows"
    })
  );
  const est = q * arrive(t, establish);
  line(GATHER, SHOW_Y[0] - 34, GATHER, SHOW_Y[2] + 24, {
    color: P.line,
    width: WEIGHT,
    alpha: est
  });
  link(GATHER, SHOW_Y[1], NEED_X2 - 12, SHOW_Y[1], {
    width: WEIGHT,
    alpha: est,
    draw: { t, at: establish }
  });
  cross((GATHER + NEED_X2 - 12) / 2, SHOW_Y[1], 26, {
    alpha: q * later(t, establish, 0.5),
    width: WEIGHT
  });
  const needs = ids20(s, ["meaning", "quality", "permission", "reproducibility"]);
  line(NEED_X2, NEED_Y[0] - 20, NEED_X2, NEED_Y[3] + 20, {
    color: P.line,
    width: WEIGHT,
    alpha: q * arrive(t, needs[0])
  });
  [
    L("含义", "Meaning"),
    L("质量", "Quality"),
    L("权限", "Permission"),
    L("可复现性", "Reproducibility")
  ].forEach((name, i) => {
    const n = q * listArrive(t, needs, i);
    neededRing(NEED_X2 + 64, NEED_Y[i], { alpha: q * arrive(t, needs[i]) });
    nameText(name, NEED_X2 + 106, NEED_Y[i], { align: "left", alpha: n, set: "needs" });
  });
}
var RECHECK_Y = [330, 374, 418];
var RESULT = L({ x: 720, y: 384, w: 260 }, { x: 670, y: 392, w: 240 });
var RECHECK_X = L(1020, 970);
var EVIDENCE = L({ x: 910, y: 380 }, { x: 834, y: 380 });
var STOP_Y = 712;
var SCOPE_BOX = L({ left: 660, top: 550, w: 600, h: 98 }, { left: 700, top: 550, w: 600, h: 98 });
var exploreOpen = (s) => L(
  () => at(s, "evidence"),
  () => saidAt(s, "evidence", "supports")
)();
function exploreStage(s, t, q) {
  if (q <= 0) return;
  const [thisUse, scope, explore] = ids20(s, ["this-use", "scope", "explore"]), opened = exploreOpen(s), lead = q * arrive(t, opened), my = SCOPE_BOX.top + SCOPE_BOX.h / 2, mx = SCOPE_BOX.left + SCOPE_BOX.w / 2, fence = q * arrive(t, Math.max(thisUse, within(s, scope))), used = q * arrive(t, L(explore, Math.max(thisUse, explore - 1.4)));
  neededRing(EVIDENCE.x, EVIDENCE.y, { alpha: lead, r: 26 });
  nameText(L("证据", "The evidence"), EVIDENCE.x, EVIDENCE.y - 54, { alpha: lead });
  link(EVIDENCE.x, EVIDENCE.y + 36, EVIDENCE.x, SCOPE_BOX.top - 4, {
    width: WEIGHT,
    end: false,
    color: P.evidence,
    alpha: lead,
    draw: { t, at: opened },
    dash: [8, 7]
  });
  box2(SCOPE_BOX.left, SCOPE_BOX.top, SCOPE_BOX.w, SCOPE_BOX.h, {
    stroke: P.line,
    width: WEIGHT,
    alpha: fence,
    radius: 10
  });
  nameText(
    L("授权范围", "Authorized scope"),
    SCOPE_BOX.left + SCOPE_BOX.w - 24,
    SCOPE_BOX.top - 28,
    { align: "right", alpha: q * arrive(t, scope) }
  );
  tile(L("探索", "Exploratory"), mx, my, 240, used, { edge: P.ink });
  const [result, recheck, unverified, insufficient, stop, controlled, escalate] = ids20(s, [
    "result",
    "recheck",
    "unverified",
    "insufficient",
    "stop",
    "controlled",
    "escalate"
  ]), items = ids20(s, ["findings", "reproducible", "use-permission"]);
  tile(L("一项结果", "A result"), RESULT.x, RESULT.y, RESULT.w, q * arrive(t, result), {
    edge: P.ink
  });
  const re = q * arrive(t, recheck), reName = L("重新核对", "Rechecked");
  force("must", RECHECK_X - 30, RECHECK_Y[0] - 40, 28, re);
  nameText(reName, RECHECK_X - 6, RECHECK_Y[0] - 40, {
    align: "left",
    alpha: re,
    size: NOTE,
    color: P.muted
  });
  [
    L("关键发现", "Key findings"),
    L("可复现性", "Reproducibility"),
    L("这项用途的权限", "Permission for the intended use")
  ].forEach((name, i) => {
    const y = RECHECK_Y[i], tick = Math.max(items[i], recheck + 0.12 * i);
    check(RECHECK_X, y, 26, { alpha: q * arrive(t, tick), draw: { t, at: tick }, width: WEIGHT });
    nameText(name, RECHECK_X + 38, y, {
      align: "left",
      alpha: q * listArrive(t, items, i),
      set: "rechecked"
    });
  });
  [
    [unverified, L("含义或质量未经核实", "Meaning or quality is unverified")],
    [insufficient, L("权限不够", "Permission is insufficient")]
  ].forEach(
    ([when, name], i) => nameText(name, L(560, 500), STOP_Y - 21 + i * 42, {
      align: "left",
      alpha: q * arrive(t, when),
      color: P.unknown,
      size: NOTE
    })
  );
  const halted = q * arrive(t, stop), named = q * arrive(t, controlled), up = q * arrive(t, escalate);
  stopMark(980, STOP_Y, 24, { alpha: halted });
  nameText(L("受控使用", "Controlled use"), 1020, STOP_Y, { align: "left", alpha: named });
  link(L(1160, 1262), STOP_Y, 1350, STOP_Y, {
    color: P.authority,
    width: WEIGHT,
    alpha: up,
    draw: { t, at: escalate }
  });
  personMark(1390, STOP_Y + 4, { color: P.authority, alpha: up });
  nameText(L("上报", "Escalated"), 1390, STOP_Y + 54, { alpha: up });
}
var DX = L(24, 0);
var TABLE = { left: 666 + DX, top: 365, w: 96, h: 210 };
var ROW_Y2 = 365 + 210 / 6;
var UNKNOWN_X = L([930, 1120, 1310], [900, 1080, 1260]);
var ROW_END = L(1390, 1360);
var FENCE = { left: 574 + DX, right: 979 + DX, top: 590, bottom: 666 };
var GEAR_X = TABLE.left + TABLE.w / 2;
var SEAL = { x: 806 + DX, r: 30 };
var ASSET_W = L(240, 352);
var unknownOpen = (s) => L(
  () => Math.min(at(s, "unknown-data"), at(s, "meaning-2")),
  () => saidAt(s, "unknown-data", "unknown")
)();
function unknownStage(s, t, q) {
  if (q <= 0) return;
  const [unknownData, scope, explore, needs, asset] = ids20(s, [
    "unknown-data",
    "scope-2",
    "explore-2",
    "needs",
    "asset"
  ]), unknowns = ids20(s, ["meaning-2", "quality-2", "availability"]), lead = q * arrive(t, Math.max(unknownOpen(s), within(s, unknownData)));
  tableMark(TABLE.left, TABLE.top, TABLE.w, TABLE.h, { alpha: lead });
  nameText(L("数据", "Data"), TABLE.left - 20, ROW_Y2, { align: "right", alpha: lead });
  line(TABLE.left + TABLE.w + 8, ROW_Y2, ROW_END, ROW_Y2, {
    color: P.line,
    width: WEIGHT,
    alpha: q * arrive(t, unknownOpen(s))
  });
  [
    L("含义", "Meaning"),
    L("质量", "Quality"),
    L("历史可得性", ["Historical", "availability"])
  ].forEach((name, i) => {
    neededRing(UNKNOWN_X[i], ROW_Y2, { alpha: q * arrive(t, unknowns[i]), r: 30 });
    nameText(name, UNKNOWN_X[i], ROW_Y2 + 46, {
      alpha: q * listArrive(t, unknowns, i),
      valign: "top",
      set: "unknown"
    });
  });
  const fence = q * arrive(t, scope), inside = q * arrive(t, explore), mid = (FENCE.top + FENCE.bottom) / 2;
  link(GEAR_X, TABLE.top + TABLE.h + 4, GEAR_X, FENCE.top + 6, {
    width: WEIGHT,
    alpha: inside,
    draw: { t, at: explore }
  });
  box2(FENCE.left, FENCE.top, FENCE.right - FENCE.left, FENCE.bottom - FENCE.top, {
    stroke: P.line,
    width: WEIGHT,
    alpha: fence,
    radius: 10
  });
  nameText(L("授权范围", "An authorized scope"), TABLE.left + TABLE.w + 30, FENCE.top - 28, {
    align: "left",
    alpha: fence
  });
  gearMark(GEAR_X, mid + 4, 22, {
    alpha: inside,
    turn: clamp((voiceTime(t) - voiceTime(arriveAt(explore))) / 3) * (Math.PI / 4)
  });
  nameText(L("探索", "May be explored"), GEAR_X + 46, mid + 4, {
    align: "left",
    alpha: inside,
    size: NOTE
  });
  const agentIn = q * later(t, needs, 0.7);
  box2(FENCE.left + 10, FENCE.top + 8, 84, FENCE.bottom - FENCE.top - 16, {
    stroke: P.line,
    width: WEIGHT,
    alpha: agentIn,
    radius: 8
  });
  agentMark(FENCE.left + 52, mid, { alpha: agentIn });
  nameText(L("委托范围", "Delegated scope"), FENCE.left + 52, FENCE.bottom + 30, {
    alpha: agentIn,
    size: NOTE
  });
  const sealAt = saidAt(s, "needs", L("权限", "Permission")), sealed = q * arrive(t, sealAt), sealY = FENCE.bottom + 22 + SEAL.r + 6;
  link(SEAL.x, FENCE.bottom, SEAL.x, sealY - SEAL.r - 4, {
    color: P.authority,
    width: WEIGHT,
    alpha: sealed,
    draw: { t, at: sealAt },
    end: false
  });
  sealMark(SEAL.x, sealY, SEAL.r, { alpha: sealed });
  nameText(L("权限", "Permission"), SEAL.x + 46, sealY - 16, { align: "left", alpha: sealed });
  nameText(
    L("采集、处理和这项用途", "Acquisition, processing and the intended use"),
    SEAL.x + 46,
    sealY + 20,
    {
      align: "left",
      alpha: q * later(t, needs, 0.35),
      size: NOTE
    }
  );
  const refuseAt = cue(s, "但不能", "but it must"), refused = q * arrive(t, asset), barred = q * arrive(t, refuseAt);
  link(FENCE.right + 4, mid, FENCE.right + 64, mid, {
    width: WEIGHT,
    alpha: barred,
    draw: { t, at: refuseAt }
  });
  cross(FENCE.right + 34, mid, 26, { alpha: q * later(t, refuseAt, 0.4), width: WEIGHT });
  tile(
    L("长期可信的资产", "A durable trusted asset"),
    FENCE.right + 72 + ASSET_W / 2,
    mid,
    ASSET_W,
    refused,
    { edge: P.line }
  );
}
var INPUT_Y = 410;
var INPUT_GAP = 94;
var GATHER_Y = 496;
var GEAR_Y = 552;
var GEAR_R = 26;
var GATE_Y = 626;
var PATH_X = [620, 960, 1300];
var PATH_Y = 730;
function pathStage(s, t, q) {
  if (q <= 0) return;
  const [code, temporary, quickly, fit] = ids20(s, ["code", "temporary", "quickly", "fit-2"]), paths = ids20(s, ["shared", "production", "decision-path"]), codeName = L("探索性的代码", "Exploratory code"), tempName = L("临时数据", "Temporary data"), codeW = 116 + measure(codeName, LABEL), pairW = codeW + INPUT_GAP + 100 + measure(tempName, LABEL), codeX = 960 - pairW / 2, tempX = codeX + codeW + INPUT_GAP, reach = GEAR_R * 1.32 + 4, lead = q * arrive(t, code);
  line(codeX, GATHER_Y, codeX + pairW, GATHER_Y, { color: P.line, width: WEIGHT, alpha: lead });
  documentMark(codeX, INPUT_Y - 76, 96, 152, { alpha: lead });
  nameText(codeName, codeX + 116, INPUT_Y, { align: "left", alpha: lead });
  const temp = q * arrive(t, temporary);
  tableMark(tempX, INPUT_Y - 40, 80, 80, { alpha: temp });
  nameText(tempName, tempX + 100, INPUT_Y, { align: "left", alpha: temp });
  const fast = q * arrive(t, quickly);
  link(960, GATHER_Y, 960, GEAR_Y - reach, {
    width: WEIGHT,
    alpha: lead,
    draw: { t, at: code },
    end: false
  });
  gearMark(960, GEAR_Y, GEAR_R, {
    alpha: fast,
    turn: clamp((voiceTime(t) - voiceTime(arriveAt(quickly))) / 2) * Math.PI
  });
  nameText(L("快速推进", "Move quickly"), 960 - GEAR_R * 1.32 - 16, GEAR_Y, {
    align: "right",
    alpha: fast
  });
  const gateIn = q * arrive(t, fit), gateName = L("证明适合", ["Shown fit", "for that use"]);
  link(960, GEAR_Y + reach, 960, GATE_Y - 10, {
    width: WEIGHT,
    alpha: lead,
    draw: { t, at: code },
    end: false
  });
  box2(886, GATE_Y - 6, 148, 12, { fill: P.ink, alpha: gateIn, radius: 3 });
  force("must", 1066, GATE_Y, L(32, 60), gateIn);
  nameText(gateName, 1090, GATE_Y, { align: "left", alpha: gateIn, size: NOTE });
  [L("共享", "Shared"), L("生产", "Production"), L("决策的链路", "Decision path")].forEach(
    (name, i) => {
      const a = q * arrive(t, paths[i]);
      link(960, GATE_Y + 10, PATH_X[i], PATH_Y - 36, {
        route: "vhv",
        mid: GATE_Y + 48,
        width: WEIGHT,
        alpha: a,
        draw: { t, at: paths[i] },
        end: false
      });
      tile(name, PATH_X[i], PATH_Y, 260, a, { set: "paths" });
    }
  );
}
scenes["11"] = function(s, t) {
  const [code, reports] = ids20(s, ["code", "reports"]), evidence = exploreOpen(s), unknown = unknownOpen(s);
  fitStage(s, t, stageOut(t, evidence));
  exploreStage(s, t, stageIn(t, evidence) * stageOut(t, unknown));
  unknownStage(s, t, stageIn(t, unknown) * stageOut(t, code));
  pathStage(s, t, stageIn(t, code) * stageOut(t, reports));
  projectionStage(s, t, stageIn(t, reports));
};

// picture/film/scenes/f12/scene.js
var ids21 = (s, names) => names.map((v) => at(s, v));
var widest5 = (v, size = LABEL) => Math.max(...[v].flat().map((x) => measure(x, size)));
var within2 = (s, word, lead = 1.3) => s.words.find((w) => w.start >= word - lead - 1e-6)?.start ?? word;
var WORK_X = L([785, 1135], [775, 1145]);
var WORK_Y = [460, 538];
var WORK = { w: L(330, 350), h: 52 };
var THEN = chartOf({ x0: 320, x1: 1640, axis: 400, cy: 338, sy: 0.42 });
var LATER = chartOf({ x0: 320, x1: 1640, axis: 784, cy: 700, sy: 0.42 });
function thenStage2(s, t, q) {
  if (q <= 0) return;
  const work = ids21(s, ["research", "events", "validation", "cross-source"]), [distinguish, then, hindsight] = ids21(s, ["distinguish", "then", "hindsight"]), lead = q * arrive(t, work[0]);
  [
    L("历史研究", "Historical research"),
    L("事件分析", "Event analysis"),
    L("模型验证", "Model validation"),
    L("跨来源比较", "Cross-source comparison")
  ].forEach(
    (name, i) => tile(name, WORK_X[i % 2], WORK_Y[Math.floor(i / 2)], WORK.w, q * listArrive(t, work, i), {
      set: "work",
      size: NOTE,
      h: WORK.h
    })
  );
  illustrative(lead);
  const x = THEN.decisions[1];
  line(THEN.x0, THEN.axis, THEN.x1, THEN.axis, { color: P.line, width: WEIGHT, alpha: lead });
  line(THEN.x0, THEN.axis, THEN.x0, THEN.axis - 120, { color: P.line, width: WEIGHT, alpha: lead });
  trace(THEN.published(THEN.x0, x), { alpha: lead });
  nameText(L("当时能够知道的", "What could have been known then"), (THEN.x0 + x) / 2, 252, {
    alpha: q * arrive(t, then)
  });
  const c = LATER, seen = q * arrive(t, hindsight), [a, b] = c.window;
  line(c.x0, c.axis, c.x1, c.axis, { color: P.line, width: WEIGHT, alpha: lead });
  line(c.x0, c.axis, c.x0, c.axis - 224, { color: P.line, width: WEIGHT, alpha: lead });
  trace(c.published(c.x0, a), { alpha: lead });
  trace(c.published(a, b), { alpha: lead * mix(1, 0.62, seen) });
  trace(c.published(b, c.x1), { alpha: lead });
  trace(c.revised(a, b), { color: P.unknown, alpha: seen, draw: { t, at: hindsight } });
  const revised = c.revised(a, b), [peakX, peakY] = revised.reduce((m, p) => p[1] < m[1] ? p : m), nameY = peakY - 36;
  nameText(L("事后才看得到的", "What is seen in hindsight"), peakX, nameY, {
    alpha: seen,
    color: P.unknown
  });
  const split = q * arrive(t, distinguish);
  link(x, c.axis + 8, x, nameY + 52, {
    color: P.authority,
    width: WEIGHT,
    alpha: seen,
    draw: { t, at: hindsight },
    end: false
  });
  link(x, THEN.axis + 8, x, THEN.axis - 120, {
    color: P.authority,
    width: WEIGHT,
    alpha: split,
    draw: { t, at: distinguish },
    end: false
  });
}
var AXIS_Y = 620;
function availabilityStage(s, t, q) {
  if (q <= 0) return;
  const [time, value, relevant, queried] = ids21(s, [
    "availability-time",
    "value",
    "relevant",
    "queried"
  ]), lead = q * arrive(t, time);
  line(300, AXIS_Y, 1620, AXIS_Y, { color: P.line, width: WEIGHT, alpha: lead });
  line(1e3, AXIS_Y - 18, 1e3, AXIS_Y + 18, { color: P.evidence, width: WEIGHT, alpha: lead });
  nameText(L("可得时间", "Availability time"), 1e3, AXIS_Y + 50, {
    alpha: lead,
    color: P.evidence
  });
  const v = q * arrive(t, value), who = q * arrive(t, relevant);
  factMark(560, 420, { alpha: v });
  nameText(L("一个数值", "A value"), 560, 350, { alpha: v });
  link(596, 420, 924, 420, {
    color: P.evidence,
    width: WEIGHT,
    alpha: who,
    draw: { t, at: relevant }
  });
  personMark(974, 430, { alpha: who });
  tableMark(1020, 398, 52, 40, { alpha: who, rows: 2, cols: 2 });
  nameText(L("相关的人或系统", "The relevant user or system"), 1004, 350, { alpha: who });
  link(1e3, 470, 1e3, AXIS_Y - 22, {
    color: P.evidence,
    width: WEIGHT,
    alpha: who,
    draw: { t, at: relevant + 0.4 },
    end: false
  });
  const asked = q * arrive(t, queried);
  line(1440, AXIS_Y - 18, 1440, AXIS_Y + 18, { color: P.muted, width: WEIGHT, alpha: asked });
  cross(1440, AXIS_Y - 52, 26, { alpha: q * later(t, queried, 0.4), width: WEIGHT });
  nameText(L("后来有人查询它的时间", "When someone later queried it"), 1440, AXIS_Y + 50, {
    alpha: asked
  });
}
var CHECK_CHART = chartOf({ x0: 660, x1: 1300, axis: 524, cy: 428, sy: 0.52 });
var BIAS = L(
  ["样本选择", "主体变更", "交易日历", "存续状态"],
  ["Sample selection", "Entity changes", "Trading calendars", "Survival status"]
);
var BIAS_X = [555, 825, 1095, 1365];
var BIAS_Y = 272;
function checkStage(s, t, q) {
  if (q <= 0) return;
  const [check2, revisions, four, explain] = ids21(s, [
    "check",
    "revisions",
    "four-biases",
    "explain",
    "effects"
  ]), lead = q * arrive(t, revisions), c = CHECK_CHART;
  line(c.x0, c.axis, c.x1, c.axis, { color: P.line, width: WEIGHT, alpha: lead });
  line(c.x0, c.axis, c.x0, c.axis - 180, { color: P.line, width: WEIGHT, alpha: lead });
  correction(c, lead, { published: 0.62 });
  const block = builtNote(
    t,
    s,
    ["revisions", L(["修订、回填", "和重述"], ["Revisions, backfills,", " restatements"])],
    960,
    562,
    {
      alpha: q,
      width: L(400, 460),
      size: LABEL,
      centred: true,
      wholeLines: false
    }
  );
  force(
    "must",
    block.left - 24,
    (block.top + block.bottom) / 2,
    block.bottom - block.top,
    q * arrive(t, check2)
  );
  const heading = q * arrive(t, four);
  nameText(L("四种偏差", "Four sources of bias"), 960, BIAS_Y - 60, { alpha: heading });
  if (en) {
    const px = 960 + measure("Four sources of bias") / 2 + 40;
    documentMark(px, BIAS_Y - 76, 24, 32, { alpha: heading, rows: 2 });
    nameText(PAGES[2][1], px + 40, BIAS_Y - 60, { align: "left", alpha: heading, size: NOTE });
  }
  BIAS.forEach(
    (name, i) => tile(name, BIAS_X[i], BIAS_Y, 260, q * later(t, four, 0.35 * (i + 1)), {
      set: "bias",
      size: NOTE
    })
  );
  const below = builtNote(
    t,
    s,
    [
      "effects",
      L(
        ["缺失、延迟、冲突", "和异常的影响"],
        ["The effect of missingness,", " delay, conflict and anomalies"]
      )
    ],
    960,
    690,
    {
      alpha: q,
      width: 400,
      size: LABEL,
      centred: true,
      wholeLines: false
    }
  );
  force(
    "must",
    below.left - 24,
    (below.top + below.bottom) / 2,
    below.bottom - below.top,
    q * arrive(t, explain)
  );
}
var TRAY = { top: 400, bottom: 564 };
var EVIDENCE_Y = 590;
var COMMIT = L(
  { x: 700, w: 370, from: 500, name: 510, bar: 1126, told: 1156 },
  { x: 630, w: 540, from: 430, name: 440, bar: 1196, told: 1226 }
);
var TOLD_Y = L([616, 658, 700], [600, 642, 698]);
var apartOpen = (s) => L(
  () => at(s, "missing"),
  () => saidAt(s, "missing", "fact")
)();
function apartStage(s, t, q) {
  if (q <= 0) return;
  const [defect, apart] = ids21(s, ["defect", "apart"]), lead = q * arrive(t, apartOpen(s)), rule = q * arrive(t, Math.max(apartOpen(s), within2(s, apart))), h = TRAY.bottom - TRAY.top;
  box2(560, TRAY.top, 360, h, { stroke: P.line, width: WEIGHT, alpha: lead, radius: 10 });
  neededRing(740, TRAY.top + 56, { alpha: lead, r: 26 });
  nameText(L("事实缺失", "A missing fact"), 740, TRAY.bottom - 36, { alpha: lead });
  line(960, TRAY.top - 12, 960, TRAY.bottom + 12, { color: P.line, width: WEIGHT, alpha: rule });
  const late = q * arrive(t, defect);
  box2(1e3, TRAY.top, 360, h, { stroke: P.line, width: WEIGHT, alpha: late, radius: 10 });
  line(1080, TRAY.top + 50, 1280, TRAY.top + 50, { color: P.line, width: WEIGHT, alpha: late });
  line(1130, TRAY.top + 34, 1130, TRAY.top + 66, {
    color: P.authority,
    width: WEIGHT,
    alpha: late
  });
  line(1230, TRAY.top + 34, 1230, TRAY.top + 66, { color: P.unknown, width: WEIGHT, alpha: late });
  nameText(
    L("已经确立的时间缺陷", ["An established", "timing defect"]),
    1180,
    TRAY.bottom - L(36, 48),
    { alpha: late }
  );
  force("must", 946, TRAY.top - 32, 28, q * arrive(t, apart));
  const [commitments, evidence, state] = ids21(s, ["commitments", "evidence", "state"]), told = ids21(s, ["confidence", "alternatives", "unsupported"]), c = q * arrive(t, commitments), e = q * arrive(t, evidence);
  box2(COMMIT.x, 608, COMMIT.w, 96, {
    fill: P.row,
    stroke: P.ink,
    width: WEIGHT,
    alpha: c,
    radius: 8
  });
  nameText(
    L("研究和业务上的承诺", "Research and business commitments"),
    COMMIT.x + COMMIT.w / 2,
    656,
    { alpha: c }
  );
  link(COMMIT.from, EVIDENCE_Y, COMMIT.x + COMMIT.w, EVIDENCE_Y, {
    color: P.evidence,
    width: WEIGHT,
    alpha: e,
    draw: { t, at: evidence },
    end: false
  });
  nameText(L("证据", "The evidence"), COMMIT.name, EVIDENCE_Y + 36, {
    align: "left",
    alpha: e,
    color: P.evidence
  });
  force(
    "must",
    COMMIT.bar,
    (TOLD_Y[0] + TOLD_Y[2]) / 2 + L(0, 6),
    L(110, 140),
    q * arrive(t, state)
  );
  [
    L("把握", "Confidence"),
    L("其他解释", "Alternative explanations"),
    L("数据支持不了的结论", ["The conclusions the data", "cannot support"])
  ].forEach(
    (name, i) => nameText(name, COMMIT.told, TOLD_Y[i], {
      align: "left",
      alpha: q * listArrive(t, told, i),
      size: NOTE,
      set: "stated"
    })
  );
}
var TEST_Y = 290;
var CARD = { top: 330, h: 180, w: L(620, 480) };
var CARD_GAP = 24;
var SNAP_TOP = 540;
var SNAP = [
  chartOf({ x0: 600, x1: 860, axis: 642, cy: 596, sy: 0.24 }),
  chartOf({ x0: 1060, x1: 1320, axis: 642, cy: 596, sy: 0.24 })
];
var TIME = { left: 520, right: 960, y: 760 };
var RECORD_X = 1010;
function testStage(s, t, q) {
  if (q <= 0) return;
  const [smallest, strong, hindsight, compare, earlier, revised, each, history] = ids21(s, [
    "smallest",
    "strong",
    "hindsight-values",
    "compare",
    "earlier",
    "revised",
    "each-time",
    "history"
  ]), lead = q * arrive(t, Math.min(smallest, strong));
  illustrative(lead);
  const test = q * arrive(t, smallest), testName = L("最小检验", "The smallest test"), tagW = measure(L("延伸", "Extension"), NOTE) + 32, block = widest5(testName) + 16 + tagW, testLeft = 960 - block / 2;
  nameText(testName, testLeft, TEST_Y, { align: "left", alpha: test });
  extensionTag(testLeft + block - tagW, TEST_Y, test, "left");
  const r = q * arrive(t, strong), resultName = L("好结果", "The strong result"), row2 = widest5(resultName) + CARD_GAP + CARD.w, nameRight = 960 - row2 / 2 + widest5(resultName), cardLeft = nameRight + CARD_GAP, cy = CARD.top + CARD.h / 2;
  backtestCard(cardLeft, CARD.top, CARD.w, CARD.h, { alpha: r, name: 0, on: 1, rise: CARD.h - 70 });
  nameText(resultName, nameRight, cy, { align: "right", alpha: r });
  beats(t, cardLeft + CARD.w / 2, cy, CARD.h / 2 + 14, [hindsight], { alpha: r });
  [earlier, revised].forEach((when, i) => {
    const c = SNAP[i], a = q * arrive(t, when);
    box2(c.x0 - 30, SNAP_TOP, 320, 120, {
      fill: P.row,
      stroke: P.line,
      width: WEIGHT,
      alpha: a,
      radius: 8
    });
    line(c.x0, c.axis, c.x1, c.axis, { color: P.line, width: WEIGHT, alpha: a });
    if (i === 0) trace(c.published(c.x0, c.x1), { alpha: a });
    else correction(c, a, { published: 0.62 });
    nameText([L("更正前", "Earlier"), L("更正后", "Revised")][i], c.x0 + 130, SNAP_TOP + 148, {
      alpha: a
    });
  });
  const cmp = q * arrive(t, compare);
  link(SNAP[0].x1 + 36, SNAP_TOP + 70, SNAP[1].x0 - 36, SNAP_TOP + 70, {
    width: WEIGHT,
    alpha: cmp,
    draw: { t, at: compare },
    end: false
  });
  nameText(L("比对", "Compare"), 960, SNAP_TOP + 40, { alpha: cmp, size: NOTE });
  const times = q * arrive(t, each);
  line(TIME.left, TIME.y, TIME.right, TIME.y, { color: P.line, width: WEIGHT, alpha: times });
  for (let i = 0; i < 7; i++) {
    const x = TIME.left + 40 + i * 60;
    line(x, TIME.y - 16, x, TIME.y + 16, {
      color: P.evidence,
      width: WEIGHT,
      alpha: q * later(t, each, 0.1 * i)
    });
  }
  nameText(
    L("每个数值的可得时间", "Each value's availability time"),
    (TIME.left + TIME.right) / 2,
    TIME.y + 44,
    { alpha: times }
  );
  const kept2 = q * arrive(t, history);
  recordMark(RECORD_X, TIME.y - 60, 96, 120, { alpha: kept2 });
  nameText(L("更正记录", "The correction history"), RECORD_X + 120, TIME.y, {
    align: "left",
    alpha: kept2
  });
}
scenes["12"] = function(s, t) {
  const [time, revisions, smallest, strong] = ids21(s, [
    "availability-time",
    "revisions",
    "smallest",
    "strong"
  ]), missing = apartOpen(s), checked = revisions, tested = Math.min(smallest, strong);
  thenStage2(s, t, stageOut(t, time));
  availabilityStage(s, t, stageIn(t, time) * stageOut(t, checked));
  checkStage(s, t, stageIn(t, checked) * stageOut(t, missing));
  apartStage(s, t, stageIn(t, missing) * stageOut(t, tested));
  testStage(s, t, stageIn(t, tested));
};

// picture/film/scenes/f13/stage.js
var ids22 = (s, names) => names.map((v) => at(s, v));
var widest6 = (v, size = LABEL) => Math.max(...[v].flat().map((x) => measure(x, size)));

// picture/film/scenes/f13/conditions.js
var CONDITIONS = L(
  [
    "含义可解释",
    "来源可追溯",
    "时间可识别",
    "过程可复现",
    "质量可核验",
    "运行可观测",
    "负责人明确",
    "用途有边界"
  ],
  [
    "Meaning explainable",
    "Source traceable",
    "Time identifiable",
    "Process reproducible",
    "Quality verifiable",
    "Operation observable",
    "Owner identifiable",
    "Use bounded"
  ]
);
var COND_X = [435, 785, 1135, 1485];
var COND_HEAD_Y = 252;
var COND_Y = [308, 386];
var COND_H = 52;
var RAILS2 = { top: 278, bottom: 416 };
var DATA = { left: L(520, 580), top: 428, w: 116, h: 218 };
var WAY_Y = 537;
var SYSTEM_X = 1260;
var LABELS = L(
  ["探索性的", "临时的", "限定用途的", "有待核验"],
  ["Exploratory", "Temporary", "Limited-use", "Awaiting verification"]
);
function conditionsStage(s, t, q) {
  if (q <= 0) return;
  const [data, system, eight, hold, any] = ids22(s, ["data", "system", "eight", "hold", "any"]), lead = q * arrive(t, data);
  const heading = L("八项条件", "All eight conditions"), head = q * arrive(t, eight);
  const yieldHead = 1 - ramp(t, arriveAt(any), 0.4);
  rails(240, 1680, RAILS2.top, RAILS2.bottom, head);
  force("must", 960 - widest6(heading) / 2 - 24, COND_HEAD_Y, 32, q * arrive(t, hold) * yieldHead);
  nameText(heading, 960, COND_HEAD_Y, { alpha: head * yieldHead });
  if (en) {
    const px = 960 + widest6(heading) / 2 + 40, page = head * (1 - ramp(t, arriveAt(any), 0.4));
    documentMark(px, COND_HEAD_Y - 16, 24, 32, { alpha: page, rows: 2 });
    nameText(PAGES[2][1], px + 40, COND_HEAD_Y, { align: "left", alpha: page, size: NOTE });
  }
  const step = Math.min(0.35, (thoughtEnd(eight) - 0.8 - arriveAt(eight)) / CONDITIONS.length);
  CONDITIONS.forEach(
    (name, i) => tile(
      name,
      COND_X[i % 4],
      COND_Y[Math.floor(i / 4)],
      330,
      q * later(t, eight, step * (i + 1), 0.4, { whole: true }),
      {
        set: "conditions",
        size: NOTE,
        h: COND_H
      }
    )
  );
  const held = mix(1, SECOND, ramp(t, arriveAt(any), 0.4)), dx = DATA.left + DATA.w / 2;
  tableMark(DATA.left, DATA.top, DATA.w, DATA.h, { alpha: lead });
  nameText(L("数据", "Data"), dx, DATA.top + DATA.h + 28, { alpha: lead });
  link(DATA.left + DATA.w + 8, WAY_Y, SYSTEM_X - 198, WAY_Y, {
    width: WEIGHT,
    alpha: q * arrive(t, system) * held,
    draw: { t, at: system }
  });
  link(960, RAILS2.bottom, 960, WAY_Y - 10, {
    width: WEIGHT,
    alpha: head,
    draw: { t, at: eight },
    end: false
  });
  tile(
    L("长期使用的工作体系", "A lasting work system"),
    SYSTEM_X,
    WAY_Y,
    380,
    q * arrive(t, system) * held,
    { edge: P.ink, size: LABEL }
  );
  const [labelled, ...words] = ids22(s, [
    "labelled",
    "exploratory",
    "temporary",
    "limited",
    "awaiting"
  ]), tag = q * arrive(t, labelled), gap = 30, whole = wholeOf(LABELS), width = LABELS.reduce((w, v) => w + measure(v, NOTE), 0) + gap * (LABELS.length - 1), left = DATA.left, tagTop = DATA.top + DATA.h + 68;
  link(dx, DATA.top + DATA.h + 56, dx, tagTop - 4, {
    width: WEIGHT,
    alpha: tag,
    draw: { t, at: labelled },
    end: false
  });
  box2(left - 20, tagTop, width + 40, 52, {
    fill: P.row,
    stroke: P.line,
    width: WEIGHT,
    alpha: tag,
    radius: 6
  });
  let x = left;
  LABELS.forEach((v, i) => {
    text(v, x, tagTop + 26, NOTE, {
      align: "left",
      alpha: q * arrive(t, words[i]),
      whole,
      set: "labels"
    });
    x += measure(v, NOTE) + gap;
  });
  nameText(L("自己的证据和权限", "Its own evidence and permission"), DATA.left + 24, tagTop + 92, {
    align: "left",
    alpha: q * arrive(t, cue(s, "自己的证据", "its own evidence")),
    size: NOTE,
    color: P.muted
  });
}

// picture/film/scenes/f13/conflict.js
function conflictStage2(s, t, q) {
  if (q <= 0) return;
  const [conflict, owner, technical, grant] = ids22(s, [
    "conflict",
    "domain-owner",
    "technical",
    "grant"
  ]), lead = q * arrive(t, conflict);
  documentMark(CX - 115, DOC_Y, 70, 90, { alpha: lead });
  documentMark(CX + 45, DOC_Y - 6, 80, 102, { alpha: lead });
  stroke(
    () => {
      ctx.moveTo(CX - 12, DOC_Y + 10);
      ctx.lineTo(CX + 10, DOC_Y + 32);
      ctx.lineTo(CX - 10, DOC_Y + 50);
      ctx.lineTo(CX + 12, DOC_Y + 72);
    },
    { color: P.unknown, width: WEIGHT, alpha: lead }
  );
  nameText(L("含义冲突", "Conflicting meanings"), CX, DOC_Y + 130, { alpha: lead });
  const o = q * arrive(t, owner), ownerName = L("经授权的领域负责人", "Authorized domain owners");
  link(CX + 133, DOC_Y + 45, OWNER_AT.x, OWNER_AT.y - 40, {
    route: "hv",
    color: P.authority,
    width: WEIGHT,
    alpha: q
  });
  personMark(OWNER_AT.x, OWNER_AT.y, { color: P.authority, alpha: o });
  force("must", OWNER_AT.x - widest6(ownerName) / 2 - 24, OWNER_AT.y + 58, 32, o);
  nameText(ownerName, OWNER_AT.x, OWNER_AT.y + 58, { alpha: o });
  const sch = q * later(t, owner, 0.7);
  tableMark(SCHEMA_X - 55, 522, 110, 76, { alpha: sch });
  nameText(L("图省事的表结构", "A convenient schema"), SCHEMA_X, 634, { alpha: sch });
  link(SCHEMA_X, 516, CX - 123, DOC_Y + 45, {
    route: "vh",
    width: WEIGHT,
    alpha: sch,
    upto: later(t, owner, 0.85),
    land: 0.35
  });
  cross(SCHEMA_X, 430, 26, { alpha: q * later(t, owner, 1.2), width: WEIGHT });
  const tech = q * arrive(t, technical), g = q * arrive(t, grant), tw = L(260, 320), tx = L(820, 760);
  tile(L("技术决定", "Technical decision"), tx, TECH_Y, tw, tech, { edge: P.line, size: LABEL });
  link(tx + tw / 2 + 2, TECH_Y, tx + tw / 2 + 150, TECH_Y, {
    width: WEIGHT,
    alpha: g,
    draw: { t, at: grant }
  });
  cross(tx + tw / 2 + 76, TECH_Y, 26, { alpha: q * later(t, grant, 0.4), width: WEIGHT });
  nameText(
    L("授予业务或使用的权限", ["Grant business", "or use permission"]),
    tx + tw / 2 + 172,
    TECH_Y,
    { align: "left", alpha: g }
  );
}
var CX = 960;
var DOC_Y = 290;
var OWNER_AT = { x: 1250, y: 560 };
var SCHEMA_X = 640;
var TECH_Y = 750;

// picture/film/scenes/f13/scene.js
var USE_LINE = { left: 360, right: 1480, y: 620 };
var BEGINS_X = 1e3;
function permissionStage(s, t, q) {
  if (q <= 0) return;
  const [begins, evidence, ready, obtain, deployment, other] = ids22(s, [
    "begins",
    "production-evidence",
    "ready",
    "obtain",
    "deployment",
    "other-use"
  ]), lead = q * arrive(t, Math.min(begins, obtain)), y = USE_LINE.y;
  line(USE_LINE.left, y, USE_LINE.right, y, { color: P.line, width: WEIGHT, alpha: lead });
  const start = q * arrive(t, begins);
  line(BEGINS_X, y - 20, BEGINS_X, y + 20, { color: P.ink, width: WEIGHT, alpha: start });
  nameText(L("用途开始", "The use begins"), BEGINS_X, y + 52, { alpha: start });
  const e = q * arrive(t, evidence);
  recordMark(832, 270, 96, 120, { alpha: e });
  nameText(L("生产证据", "Production evidence"), 880, 430, { alpha: e });
  check(968, 316, 30, { alpha: q * arrive(t, ready), draw: { t, at: ready }, width: WEIGHT });
  const sealed = q * arrive(t, obtain), permit = L("这项用途的权限", "Permission for the intended use");
  sealMark(680, 500, 32, { alpha: sealed });
  link(680, 534, 680, y - 8, {
    color: P.authority,
    width: WEIGHT,
    alpha: sealed,
    draw: { t, at: obtain }
  });
  force("must", 730, 500, 36, sealed);
  nameText(permit, 754, 500, { align: "left", alpha: sealed });
  const d = q * arrive(t, deployment), o = q * arrive(t, other), gx = 1240, gy = 360;
  gearMark(gx, gy, 26, { alpha: d });
  nameText(L("部署和反馈", "Deployment and feedback"), gx, 430, { alpha: d });
  link(gx + 40, gy, gx + 146, gy, { width: WEIGHT, alpha: o, draw: { t, at: other } });
  cross(gx + 93, gy, 26, { alpha: q * later(t, other, 0.4), width: WEIGHT });
  tile(L("别的用途", "Other use"), gx + 230, gy, 160, o, { edge: P.line });
}
var ADOPT = { x: L(940, 952), y: 400, w: 280 };
var LOWER = 640;
var OBSERVED_X = L(1140, 1152);
var DEPLOY_X = L(740, 752);
function adoptionStage(s, t, q) {
  if (q <= 0) return;
  const [adoption, observed, inferred] = ids22(s, ["adoption", "observed", "inferred"]);
  const a = q * arrive(t, adoption), o = q * arrive(t, observed);
  tile(L("采用", "Adoption"), ADOPT.x, ADOPT.y, ADOPT.w, a, { edge: P.ink });
  link(ADOPT.x + ADOPT.w / 2 + 6, ADOPT.y, OBSERVED_X, LOWER - 34, {
    route: "hv",
    width: WEIGHT,
    alpha: o,
    draw: { t, at: observed }
  });
  factMark(OBSERVED_X, LOWER, { alpha: o });
  nameText(L("观察到的使用", "Observed use"), OBSERVED_X, LOWER + 64, { alpha: o });
  const n = q * arrive(t, inferred);
  gearMark(DEPLOY_X, LOWER, 22, { alpha: n });
  link(DEPLOY_X, LOWER - 32, ADOPT.x - ADOPT.w / 2 - 8, ADOPT.y, {
    route: "vh",
    width: WEIGHT,
    alpha: n,
    draw: { t, at: inferred }
  });
  cross(DEPLOY_X, (LOWER - 32 + ADOPT.y) / 2 + 10, 26, {
    alpha: q * completes(t, inferred, 0.4),
    width: WEIGHT
  });
  nameText(L("从部署推断", "Inferred from deployment"), DEPLOY_X, LOWER + 64, { alpha: n });
}
var CARD2 = { left: L(610, 580), right: 880, top: 450, bottom: 570 };
var FEED_CHART = chartOf({
  x0: CARD2.left + 25,
  x1: CARD2.right - 25,
  axis: 535,
  cy: 490,
  sy: 0.3
});
var FEED_X = L(1140, 1150);
var FEED_Y = 530;
var DECIDE_Y = 670;
var PERSON3 = { x: L(1340, 1320), y: 344 };
var CHECK_LEFT = 516;
function proposalStage(s, t, q) {
  if (q <= 0) return;
  const [someone, series, feed, separate, checks, apply, high] = ids22(s, [
    "someone",
    "corrected-series",
    "feed",
    "separate",
    "checks",
    "apply",
    "high"
  ]), lead = q * arrive(t, someone);
  illustrative(lead);
  personMark(PERSON3.x, PERSON3.y, { alpha: lead });
  nameText(L("有人提议", "Someone proposes"), PERSON3.x, PERSON3.y + 58, {
    alpha: lead,
    size: L(LABEL, NOTE)
  });
  const c = FEED_CHART, sv = q * arrive(t, series);
  box2(CARD2.left, CARD2.top, CARD2.right - CARD2.left, CARD2.bottom - CARD2.top, {
    fill: P.row,
    stroke: P.line,
    width: WEIGHT,
    alpha: sv,
    radius: 8
  });
  line(c.x0, c.axis, c.x1, c.axis, { color: P.line, width: WEIGHT, alpha: sv });
  correction(c, sv, { published: 0.62 });
  nameText(
    L("更正后的序列", "The corrected series"),
    (CARD2.left + CARD2.right) / 2,
    CARD2.bottom + 32,
    { alpha: sv }
  );
  const f = q * arrive(t, feed);
  link(CARD2.right + 6, FEED_Y, FEED_X - 144, FEED_Y, {
    width: WEIGHT,
    alpha: f,
    draw: { t, at: feed }
  });
  tile(L("运行中的数据源", "An operational feed"), FEED_X, FEED_Y, 280, f, {
    edge: P.ink,
    dashed: 1,
    size: NOTE
  });
  extensionTag(FEED_X + 140, FEED_Y - 66, f);
  const d = q * arrive(t, separate), k = q * arrive(t, checks), ap = q * arrive(t, apply), h = q * arrive(t, high);
  link(FEED_X, FEED_Y + 34, FEED_X, DECIDE_Y - 36, {
    color: P.authority,
    width: WEIGHT,
    alpha: d,
    draw: { t, at: separate }
  });
  tile(L("另一项决定", "A separate decision"), FEED_X, DECIDE_Y, 280, d, {
    edge: P.authority,
    size: NOTE
  });
  [CHECK_LEFT, CHECK_LEFT + 40, CHECK_LEFT + 80].forEach(
    (x, i) => check(x, DECIDE_Y, 26, { alpha: k, draw: { t, at: checks + 0.12 * i }, width: WEIGHT })
  );
  nameText(L("生产的检查", "The production checks"), CHECK_LEFT + 118, DECIDE_Y, {
    align: "left",
    alpha: k,
    size: NOTE
  });
  link(L(CHECK_LEFT + 270, CHECK_LEFT + 414), DECIDE_Y, FEED_X - 144, DECIDE_Y, {
    width: WEIGHT,
    alpha: ap,
    draw: { t, at: apply }
  });
  link(FEED_X + 144, DECIDE_Y, FEED_X + 170, DECIDE_Y, {
    width: WEIGHT,
    alpha: h,
    draw: { t, at: high }
  });
  tile(L("高风险档", "High risk"), FEED_X + 250, DECIDE_Y, 160, h, { edge: P.ink });
  const fe = q * later(t, separate, 0.35), va = q * later(t, separate, 0.7), feasibility = L("技术可行性", "Technical feasibility");
  force("should", FEED_X - 20 - widest6(feasibility, NOTE) - 24, 750, 32, fe);
  nameText(feasibility, FEED_X - 20, 750, { align: "right", alpha: fe, size: NOTE });
  line(FEED_X, 726, FEED_X, 774, { color: P.line, width: WEIGHT, alpha: va });
  nameText(L("业务价值", "Business value"), FEED_X + 20, 750, {
    align: "left",
    alpha: va,
    size: NOTE
  });
}
var ACTS = L(
  ["用途准入", "权限变更", "生产发布", "删除或覆盖", "不可逆的操作"],
  [
    "Use admission",
    "Permission changes",
    "Production releases",
    "Deletion or overwrite",
    "Irreversible actions"
  ]
);
var LINE_Y2 = 558;
var HEAD_Y = LINE_Y2 - 167;
var ACT_SIZE = NOTE;
var ACT_ROWS = [
  [0, 1],
  [2, 3, 4]
];
var ACT_Y = [LINE_Y2 - 101, LINE_Y2 - 26];
var ACT_GAP = L(60, 40);
var APPROVE_Y = LINE_Y2 + 90;
var OWNER_X = 650;
var AGENT_X = L(1240, 1190);
var ACT_DX = L(16, 0);
function approvalStage(s, t, q) {
  if (q <= 0) return;
  const [highRisk, approve, owner, agent, implement, notApprove] = ids22(s, [
    "high-risk",
    "approve",
    "owner",
    "agent",
    "implement",
    "not-approve"
  ]), acts = ids22(s, ["admission", "permission-changes", "releases", "delete", "irreversible"]), lead = q * arrive(t, highRisk), widths = ACTS.map((v) => measure(v, ACT_SIZE)), rowWidth = (row2) => row2.reduce((w, i) => w + widths[i], 0) + ACT_GAP * (row2.length - 1), total = Math.max(...ACT_ROWS.map(rowWidth));
  nameText(L("高风险", "High risk"), 960, HEAD_Y, { alpha: lead });
  const entered = [highRisk, ...acts.slice(1)];
  ACT_ROWS.forEach((row2, r) => {
    let x = 960 + ACT_DX - rowWidth(row2) / 2;
    for (const i of row2) {
      nameText(ACTS[i], x, ACT_Y[r], {
        align: "left",
        alpha: q * listArrive(t, entered, i),
        set: "acts",
        size: ACT_SIZE
      });
      x += widths[i] + ACT_GAP;
    }
  });
  const span = Math.max(total, 900);
  line(960 - span / 2, LINE_Y2, 960 + span / 2, LINE_Y2, {
    color: P.line,
    width: WEIGHT,
    alpha: lead
  });
  const ap = q * arrive(t, approve), approval = L("批准", "Approve");
  link(960, LINE_Y2, 960, APPROVE_Y - 44, { width: WEIGHT, alpha: ap, draw: { t, at: approve } });
  sealMark(960, APPROVE_Y, 36, { alpha: ap });
  force("must", 960 - widest6(approval) / 2 - 24, APPROVE_Y + 68, 32, ap);
  nameText(approval, 960, APPROVE_Y + 68, { alpha: ap });
  const o = q * arrive(t, owner);
  personMark(OWNER_X, APPROVE_Y + 4, { color: P.authority, alpha: o });
  nameText(L("经授权的决策负责人", "Authorized decision owner"), OWNER_X, APPROVE_Y + 68, {
    alpha: o
  });
  link(OWNER_X + 40, APPROVE_Y, 918, APPROVE_Y, {
    color: P.authority,
    width: WEIGHT,
    alpha: o,
    draw: { t, at: owner }
  });
  const a = q * arrive(t, agent), help = q * arrive(t, implement), no = q * arrive(t, notApprove);
  agentMark(AGENT_X, APPROVE_Y, { alpha: a });
  nameText(L("智能体", "Agent"), AGENT_X, APPROVE_Y + 68, { alpha: a });
  nameText(L("执行或协助核验", "Implement or help verify"), AGENT_X + 50, APPROVE_Y, {
    align: "left",
    alpha: help,
    size: NOTE,
    color: P.muted
  });
  link(AGENT_X - 26, APPROVE_Y, 1002, APPROVE_Y, {
    width: WEIGHT,
    alpha: no,
    draw: { t, at: notApprove }
  });
  cross((AGENT_X - 26 + 1002) / 2, APPROVE_Y, 26, {
    alpha: q * completes(t, notApprove, 0.45),
    width: WEIGHT
  });
}
var LIST_X = L([636, 816, 996, 1176, 1356], null);
var LIST_PITCH = 355;
var ROWS2 = [6, 6, 5, 5, 7];
var LIST_Y = 480;
var DROP = 100;
var MIDDLE = 0.35;
var LISTS = L(
  [
    ["先要回答的", "六个问题"],
    ["从信号到", "受控使用的", "六个问题"],
    ["五种责任"],
    ["五项建模和", "生命周期决定"],
    ["生产变更的", "七项要求"]
  ],
  [
    ["Six questions", "to answer first"],
    "Six questions from a signal to controlled use",
    ["Five kinds", "of responsibility"],
    ["Five decisions", "on modeling", "and lifecycle"],
    ["Seven requirements", "of a production change"]
  ]
);
function listsStage(s, t, q) {
  if (q <= 0) return;
  const [page, five, sixFirst, seven, each] = ids22(s, [
    "page",
    "five",
    "six-first",
    "seven",
    "each"
  ]), lead = q * arrive(t, page), rise = en ? arriveAt(five) + MIDDLE : arriveAt(sixFirst) - glideTime(DROP), y0 = LIST_Y + DROP * (1 - glide(t, rise, DROP));
  tile(L("数据质量与采用", "Data Quality and Adoption"), 960, y0 - 160, 384, lead, {
    edge: P.authority,
    h: 96,
    set: "pages"
  });
  const head = q * arrive(t, en ? five : Math.max(page, five - 1.4)), heading = L("五张带有必须条目的清单", "Five more lists with required items");
  link(960, y0 - 112, 960, y0 - 80, { width: WEIGHT, alpha: head, end: false });
  force("must", 960 - widest6(heading) / 2 - 24, y0 - 48, 36, head);
  nameText(heading, 960, y0 - 48, { alpha: head });
  const six = en ? 0 : partTimes(s, "six-first", ["六个问题"])[0], placed = en ? 0 : q * PLACE * arrive(t, partTimes(s, "five", ["张"])[0]);
  const shown = en ? [partTimes(s, "six-first", ["first"])[0], MIDDLE, MIDDLE, MIDDLE, seven] : [sixFirst, 0, 0.35, 0.7, seven], after = en ? [five, five, five, five, five] : [five, six, six, six, five];
  const named = LISTS.map((name) => wrapName(name, L(Infinity, 300), NOTE)), xs = LIST_X ?? LISTS.map((_, i) => 960 + (i - 2) * LIST_PITCH);
  const last = Math.min(thoughtEnd(each), s.words.at(-1).end), rowStep = Math.max(0, Math.min(0.3, (last - 0.4 - arriveAt(each)) / (LISTS.length - 1)));
  LISTS.forEach((name, i) => {
    const a = q * (i === 0 || i === 4 ? arrive(t, shown[i]) : later(t, after[i], shown[i])), x = xs[i] - 45, y = y0;
    const ink = Math.max(a, placed);
    documentMark(x, y, 90, 124, { alpha: ink, rows: 0 });
    for (let k = 0; k < ROWS2[i]; k++) {
      const ry = y + 34 + k * 80 / ROWS2[i];
      line(x + 16, ry, x + (k % 2 ? 54 : 72), ry, {
        color: P.ink,
        width: WEIGHT,
        alpha: ink * mix(SECOND, 1, completes(t, each, rowStep * i))
      });
    }
    const lines = named[i], whole = lines.join(L("", " ")), step = labelSize(NOTE) * 1.3;
    lines.forEach(
      (v, k) => text(v, xs[i], y0 + 180 + k * step, NOTE, { align: "center", alpha: a, whole, set: "lists" })
    );
  });
}
scenes["13"] = function(s, t) {
  const [begins, obtain, adoption, someone, highRisk, conflict, page] = ids22(s, [
    "begins",
    "obtain",
    "adoption",
    "someone",
    "high-risk",
    "conflict",
    "page"
  ]), permitted = Math.min(begins, obtain);
  conditionsStage(s, t, stageOut(t, permitted));
  permissionStage(s, t, stageIn(t, permitted) * stageOut(t, adoption));
  adoptionStage(s, t, stageIn(t, adoption) * stageOut(t, someone));
  proposalStage(s, t, stageIn(t, someone) * stageOut(t, highRisk));
  approvalStage(s, t, stageIn(t, highRisk) * stageOut(t, conflict));
  conflictStage2(s, t, stageIn(t, conflict) * stageOut(t, page));
  listsStage(s, t, stageIn(t, page));
};

// picture/film/scenes/f14/scene.js
var ids23 = (s, names) => names.map((v) => at(s, v));
var widest7 = (v, size = LABEL) => Math.max(...[v].flat().map((x) => measure(x, size)));
var ITEM_X = L([610, 850, 1090], [640, 880, 1120]);
var TIME_Y2 = 572;
var START_X = L(1270, 1300);
var TIME_LEFT = L(400, 420);
var TIME_RIGHT = 1500;
var FIRST_LEFT = L(590, 620);
var CHAIN_X = L([1030, 1134, 1238, 1342, 1446, 1550], [1050, 1154, 1258, 1362, 1466, 1570]);
var ITEM_Y = TIME_Y2 - L(78, 62);
var TILE_H = L(64, 84);
var STEM_TOP = ITEM_Y + TILE_H / 2;
var MUST_Y = TIME_Y2 - L(142, 136);
var FORM_FOOT = TIME_Y2 - L(170, 165);
var CHAIN_Y = TIME_Y2 - L(174, 170);
function beforeStage(s, t, q) {
  if (q <= 0) return;
  const [comparison, first, visible, , form, shrink, chain, skip] = ids23(s, [
    "comparison",
    "first",
    "visible",
    "commitment",
    "form",
    "shrink",
    "chain",
    "skip"
  ]), items = ids23(s, ["commitment", "owner", "completion"]), lead = q * Math.max(opens(t, s), arrive(t, comparison));
  illustrative(lead);
  line(TIME_LEFT, TIME_Y2, TIME_RIGHT, TIME_Y2, { color: P.line, width: WEIGHT, alpha: lead });
  gearMark(START_X, TIME_Y2 - 70, 24, { alpha: lead });
  line(START_X, TIME_Y2 - 16, START_X, TIME_Y2 + 16, { color: P.ink, width: WEIGHT, alpha: lead });
  nameText(L("比对开始", "The comparison starts"), START_X, TIME_Y2 + 46, {
    alpha: q * arrive(t, comparison)
  });
  const before = q * arrive(t, first), stretch = q * arrive(
    t,
    L(
      () => comparison,
      () => first
    )()
  );
  line(TIME_LEFT, TIME_Y2, START_X - 40, TIME_Y2, { color: P.ink, width: WEIGHT, alpha: stretch });
  nameText(
    L("几件事要先做到", "A few things come first"),
    (TIME_LEFT + START_X - 40) / 2,
    TIME_Y2 + 46,
    { alpha: before }
  );
  [
    L("承诺", "The commitment"),
    L("负责人", "Owner"),
    L("完成条件", ["Completion", "condition"])
  ].forEach((name, i) => {
    const a = q * arrive(t, items[i]);
    line(ITEM_X[i], STEM_TOP, ITEM_X[i], TIME_Y2 - 4, { color: P.line, width: WEIGHT, alpha: a });
    tile(name, ITEM_X[i], ITEM_Y, 220, a, {
      edge: P.ink,
      h: TILE_H,
      size: L(LABEL, NOTE),
      set: "visible"
    });
  });
  const vis = q * arrive(t, visible);
  force("must", FIRST_LEFT + 26, MUST_Y, 32, vis);
  nameText(L("必须先讲明", "Must be made visible"), FIRST_LEFT + 50, MUST_Y, {
    align: "left",
    alpha: vis
  });
  const f = q * arrive(t, form), k = mix(1, 0.6, later(t, shrink, 0.15, 0.8)), w = 80 * k, h = 96 * k, foot = FORM_FOOT;
  documentMark(FIRST_LEFT + 60 - w / 2, foot - h, w, h, { alpha: f, rows: 3 });
  nameText(L("形式", "The form"), FIRST_LEFT + 124, foot - 56, { align: "left", alpha: f });
  nameText(L("可以随风险缩小", "May shrink with risk"), FIRST_LEFT + 124, foot - 18, {
    align: "left",
    alpha: q * arrive(t, shrink),
    size: NOTE,
    color: P.muted
  });
  const c = q * arrive(t, chain), xs = CHAIN_X, cy = CHAIN_Y;
  chainMark(xs, cy, 20, { alpha: c });
  nameText(L("信任链", "The chain of trust"), xs[5] + 20, cy + 44, { align: "right", alpha: c });
  const sk = q * arrive(t, skip);
  link(xs[0], cy - 22, xs[2], cy - 22, {
    route: "vhv",
    mid: cy - 48,
    width: WEIGHT,
    alpha: sk,
    draw: { t, at: skip },
    end: false
  });
  cross(xs[1], cy - 48, 26, { alpha: q * later(t, skip, 0.4), width: WEIGHT });
  nameText(L("跳过任何一环", "Skip a link"), xs[2] + 20, cy - 48, {
    align: "left",
    alpha: sk,
    size: NOTE
  });
}
var CHECK_ROWS = [[0], [1, 2, 3], [4, 5]];
var CHECK_Y = [380, 436, 492];
var CHECK_GAP = 56;
var HEAD_Y2 = 306;
var PATH = { left: 700, right: 1220, y: 616 };
var BLOCK_X = 1020;
function checksStage(s, t, q) {
  if (q <= 0) return;
  const [change, checked, blocker, exposed] = ids23(s, ["change", "checked", "blocker", "exposed"]), items = ids23(s, ["location", "version", "environment", "state", "concurrent", "recovery"]), lead = q * arrive(t, change), head = L("改动之前", "Before a change"), mustName = L("必须核对", "Must be checked"), headLeft = 960 - (widest7(head) + 64 + widest7(mustName)) / 2;
  nameText(head, headLeft, HEAD_Y2, { align: "left", alpha: lead });
  const must = q * arrive(t, checked);
  force("must", headLeft + widest7(head) + 40, HEAD_Y2, 36, must);
  nameText(mustName, headLeft + widest7(head) + 64, HEAD_Y2, { align: "left", alpha: must });
  const names = [
    L("实际的目标位置", "The actual target location"),
    L("版本", "Version"),
    L("环境", "Environment"),
    L("当前状态", "Current state"),
    L("并行的工作", "Concurrent work"),
    L("恢复路径", "Recovery path")
  ], itemW = names.map((v) => 40 + measure(v, NOTE)), rowW = (row2) => row2.reduce((w, i) => w + itemW[i], 0) + CHECK_GAP * (row2.length - 1);
  CHECK_ROWS.forEach((row2, r) => {
    let x = 960 - rowW(row2) / 2;
    for (const i of row2) {
      check(x + 13, CHECK_Y[r], 26, {
        alpha: q * arrive(t, items[i]),
        draw: { t, at: items[i] },
        width: WEIGHT
      });
      nameText(names[i], x + 40, CHECK_Y[r], {
        align: "left",
        alpha: q * arrive(t, items[i]) * listLevel(t, items, i),
        size: NOTE,
        set: "checks"
      });
      x += itemW[i] + CHECK_GAP;
    }
  });
  const b = q * arrive(t, blocker);
  line(PATH.left, PATH.y, PATH.right, PATH.y, { color: P.line, width: WEIGHT, alpha: lead });
  stroke(
    () => {
      for (const x of [PATH.left + 40, PATH.left + 150, PATH.right - 130, PATH.right - 20]) {
        ctx.moveTo(x, PATH.y - 14);
        ctx.lineTo(x, PATH.y + 14);
      }
    },
    { color: P.line, width: WEIGHT, alpha: lead }
  );
  box2(BLOCK_X - 6, PATH.y - 36, 12, 72, { fill: P.unknown, alpha: b, radius: 3 });
  nameText(L(["关键路径上的阻碍"], ["A critical-path blocker"]), BLOCK_X, PATH.y + 86, {
    alpha: b
  });
  const e = q * arrive(t, exposed), said = L("必须讲出来", "Must be exposed");
  beats(t, BLOCK_X, PATH.y, 52, [exposed], { alpha: b, color: P.unknown });
  force("must", BLOCK_X - widest7(said) / 2 - 24, PATH.y + 136, 36, e);
  nameText(said, BLOCK_X, PATH.y + 136, { alpha: e });
}
var DX2 = L(0, 12);
var SCOPE = { x: 960 + DX2, y: 590 };
var OWNER = { x: L(1180, 1250), y: 344 };
var RECORD = { left: L(700, 660), top: 290, w: 96, h: 120 };
var scopeOpen = (s) => at(s, "changes");
function scopeStage(s, t, q) {
  if (q <= 0) return;
  const [scope, changes, back, owner, theChange, resolves, record] = ids23(s, [
    "scope-risk",
    "changes",
    "return",
    "decision-owner",
    "the-change",
    "resolves",
    "record"
  ]), lead = q * arrive(t, changes);
  const grow = later(t, changes, 0.15, 0.9), hw = mix(120, 160, grow), hh = mix(70, 92, grow);
  boundaryFrame(SCOPE.x - hw, SCOPE.y - hh, SCOPE.x + hw, SCOPE.y + hh, { alpha: lead });
  gearMark(SCOPE.x, SCOPE.y, 24, { alpha: lead });
  nameText(L("范围或风险", "Scope or risk"), SCOPE.x, SCOPE.y - 122, {
    alpha: q * arrive(t, scope)
  });
  nameText(L("实质改变", "Materially changes"), SCOPE.x, SCOPE.y + 126, {
    alpha: lead,
    color: P.muted
  });
  const o = q * arrive(t, owner), w = q * arrive(t, Math.min(back, owner)), ownerName = L("经授权的决策负责人", "The authorized decision owner"), nameRight = OWNER.x - 40, size = NOTE;
  link(SCOPE.x + 164, SCOPE.y - 30, OWNER.x, OWNER.y + 34, {
    route: "hv",
    color: P.authority,
    width: WEIGHT,
    alpha: w,
    draw: { t, at: Math.min(back, owner) }
  });
  personMark(OWNER.x, OWNER.y, { color: P.authority, alpha: o });
  force("must", nameRight - widest7(ownerName, size) - 24, OWNER.y, 32, o);
  nameText(ownerName, nameRight, OWNER.y, { align: "right", alpha: o, size });
  const c = q * arrive(t, theChange), dec = q * arrive(t, resolves), rec = q * arrive(t, record), decision = L("解决它的决定", "The decision that resolves it"), rx = RECORD.left + RECORD.w / 2;
  nameText(decision, nameRight, OWNER.y + 60, { align: "right", alpha: dec, size });
  nameText(L("改变", "The change"), rx - 14, SCOPE.y - 60, {
    align: "right",
    alpha: c,
    size: NOTE
  });
  link(SCOPE.x - 164, SCOPE.y, rx, RECORD.top + RECORD.h + 8, {
    route: "hv",
    width: WEIGHT,
    alpha: rec,
    draw: { t, at: record }
  });
  link(
    nameRight - widest7(decision, size) - 12,
    OWNER.y + 60,
    RECORD.left + RECORD.w + 8,
    OWNER.y + 60,
    {
      width: WEIGHT,
      alpha: rec,
      draw: { t, at: record },
      color: P.authority
    }
  );
  recordMark(RECORD.left, RECORD.top, RECORD.w, RECORD.h, { alpha: rec });
  nameText(L("现有的工作记录", ["The existing", "work record"]), rx, RECORD.top - L(28, 48), {
    alpha: rec
  });
}
var questionsOpen = (s) => saidAt(s, "five", L("问题", "acting"));
function questionsStage2(s, t, q) {
  if (q <= 0) return;
  const page = en ? at(s, "five") : at(s, "page"), open = questionsOpen(s), lead = q * arrive(t, open);
  documentMark(870, 392, 180, 236, { alpha: lead, rows: 0 });
  for (let k = 0; k < 5; k++) {
    const ry = 392 + 66 + k * 34;
    line(898, ry, 898 + (k % 2 ? 80 : 112), ry, {
      color: P.ink,
      width: WEIGHT,
      alpha: q * later(t, open, 0.1 + 0.15 * k)
    });
  }
  nameText(L("动手前要回答的五个问题", "Five questions before acting"), 960, 664, { alpha: lead });
  const p = q * arrive(t, page);
  tile(L("执行与交付", "Execution and Delivery"), 960, 300, 384, p, {
    edge: P.authority,
    h: 96,
    set: "pages"
  });
  link(960, 348, 960, 394, { width: WEIGHT, alpha: p, draw: { t, at: page }, end: false });
}
scenes["14"] = function(s, t) {
  const change = at(s, "change"), scope = scopeOpen(s), questions = questionsOpen(s);
  beforeStage(s, t, stageOut(t, change));
  checksStage(s, t, stageIn(t, change) * stageOut(t, scope));
  scopeStage(s, t, stageIn(t, scope) * stageOut(t, questions));
  questionsStage2(s, t, stageIn(t, questions));
};

// picture/film/scenes/f15/scene.js
var ids24 = (s, names) => names.map((v) => at(s, v));
var widest8 = (v, size = LABEL) => Math.max(...[v].flat().map((x) => measure(x, size)));
var within3 = (s, word, lead = 1.3) => s.words.find((w) => w.start >= word - lead - 1e-6)?.start ?? word;
var BOUND = { left: 810, right: 1110, top: 330, bottom: 520 };
var RAIL = { left: 640, right: 1280, y: 586 };
var PERSON_Y = 664;
var KEEP_Y = 772;
var KEEP_GAP = L(47, 44);
function extendStage(s, t, q) {
  if (q <= 0) return;
  const [agent, boundary, extend, people, retain] = ids24(s, [
    "agent",
    "boundary",
    "extends",
    "people",
    "retain"
  ]), capacities = ids24(s, ["investigate", "reason", "act"]), kept2 = ids24(s, ["direction", "authorization", "decisions", "consequences"]), lead = q * arrive(t, agent);
  const framed = q * arrive(t, Math.max(agent, within3(s, boundary)));
  boundaryFrame(BOUND.left, BOUND.top, BOUND.right, BOUND.bottom, { alpha: framed });
  agentMark(960, 410, { alpha: lead, size: 1.2 });
  nameText(L("智能体", "Agents"), 960, 486, { alpha: lead });
  nameText(L("委托的边界", "A delegated boundary"), 960, BOUND.top - 38, {
    alpha: q * arrive(t, boundary)
  });
  line(RAIL.left, RAIL.y, RAIL.right, RAIL.y, {
    color: P.line,
    width: WEIGHT,
    alpha: q * arrive(t, Math.max(agent, within3(s, people)))
  });
  const ways = [
    [RAIL.left, BOUND.left - 6, 425, "vh"],
    [960, 960, BOUND.bottom + 6, null],
    [RAIL.right, BOUND.right + 6, 425, "vh"]
  ];
  [L("调查", "Investigate"), L("推理", "Reason"), L("行动能力", "Act")].forEach((name, i) => {
    const a = q * arrive(t, capacities[i]), [x0, x1, y1, route] = ways[i], level = a * listLevel(t, capacities, i);
    link(x0, RAIL.y, x1, y1, { route, width: WEIGHT, alpha: a, draw: { t, at: capacities[i] } });
    if (i === 1)
      nameText(name, 974, (RAIL.y + BOUND.bottom) / 2, {
        align: "left",
        alpha: level,
        size: NOTE,
        set: "capacity"
      });
    else
      nameText(name, i ? RAIL.right + 14 : RAIL.left - 14, 505, {
        align: i ? "left" : "right",
        alpha: level,
        size: NOTE,
        set: "capacity"
      });
  });
  const p = q * arrive(t, Math.min(extend, people));
  personMark(960, PERSON_Y, { alpha: p });
  nameText(L("人", "People"), 924, PERSON_Y, { align: "right", alpha: p });
  link(960, PERSON_Y - 36, 960, RAIL.y + 4, { width: WEIGHT, alpha: p, end: false });
  const names = [
    L("方向", "Direction"),
    L("授权", "Authorization"),
    L("决定", "Decisions"),
    L("对后果的责任", "Responsibility for consequences")
  ], size = L(LABEL, NOTE), widths = names.map((v) => measure(v, size)), total = widths.reduce((a, b) => a + b, 0) + KEEP_GAP * (names.length - 1);
  let x = 960 - total / 2;
  names.forEach((name, i) => {
    nameText(name, x, KEEP_Y, {
      align: "left",
      size,
      alpha: q * arrive(t, kept2[i]) * listLevel(t, kept2, i),
      set: "retained"
    });
    x += widths[i] + KEEP_GAP;
  });
  const r = q * arrive(t, retain);
  line(960 - total / 2, KEEP_Y - 32, 960 + total / 2, KEEP_Y - 32, {
    color: P.authority,
    width: WEIGHT,
    alpha: q * arrive(t, Math.min(retain, kept2[0]))
  });
  link(960, KEEP_Y - 32, 960, PERSON_Y + 28, {
    color: P.authority,
    width: WEIGHT,
    alpha: r,
    draw: { t, at: retain },
    end: false
  });
}
var SNAPSHOT = chartOf({ x0: 810, x1: 1110, axis: 380, cy: 320, sy: 0.32 });
function archiveStage(s, t, q) {
  if (q <= 0) return;
  const [earlier, archive, deliveries] = ids24(s, ["earlier", "archive", "deliveries"]), lead = q * arrive(t, Math.min(earlier, deliveries));
  illustrative(lead);
  const snap = q * arrive(t, earlier), c = SNAPSHOT;
  box2(c.x0 - 30, 254, 360, 150, {
    fill: P.row,
    stroke: P.line,
    width: WEIGHT,
    alpha: snap,
    radius: 8
  });
  line(c.x0, c.axis, c.x1, c.axis, { color: P.line, width: WEIGHT, alpha: snap });
  trace(c.published(c.x0, c.x1), { alpha: snap });
  nameText(L("更正之前的快照", "The earlier snapshots"), c.x0 - 30 + 180, L(436, 452), {
    alpha: snap
  });
  const kept2 = q * arrive(t, archive);
  archiveMark(1080, 550, 160, 130, { alpha: kept2 });
  nameText(L("研究部存档", ["The research team", "archived them"]), 1160, L(740, 760), {
    alpha: kept2
  });
  extensionTag(L(1270, 1285), 516, kept2);
  const d = q * arrive(t, deliveries);
  pileMark(744, 586, 96, 120, 4, { alpha: d });
  nameText(L("供应商历次交付", ["The vendor’s", "past deliveries"]), 810, L(740, 760), {
    alpha: d
  });
  link(880, 620, 1066, 620, {
    width: WEIGHT,
    alpha: q * arrive(t, Math.max(deliveries, archive)),
    draw: { t, at: Math.max(deliveries, archive) }
  });
  const up = L(1100, 1124);
  link(up, 544, up, 410, {
    width: WEIGHT,
    alpha: q * arrive(t, Math.max(earlier, archive)),
    draw: { t, at: Math.max(earlier, archive) }
  });
}
var CARD3 = { left: L(660, 690), right: L(1300, 1330), top: 262, bottom: 790 };
var TEXT_X = CARD3.left + 40;
var RESEARCHER_X = CARD3.left - L(90, 130);
var AGENT_X2 = CARD3.right + 90;
function delegateStage(s, t, q) {
  if (q <= 0) return;
  const [researcher, delegates, cutoff, compare, readOnly, sourceTime, differences, unverifiable] = ids24(s, [
    "researcher",
    "delegates",
    "cutoff",
    "compare",
    "read-only",
    "source-time",
    "differences",
    "unverifiable"
  ]), [missing, write, stop, approve] = ids24(s, ["missing", "production-write", "stop", "approve"]), lead = q * arrive(t, researcher), card = q * arrive(t, Math.min(delegates, cutoff, compare));
  illustrative(lead);
  personMark(RESEARCHER_X, 500, { alpha: lead });
  nameText(L("研究员", "The researcher"), RESEARCHER_X, 566, { alpha: lead });
  const parts = delegationCard(CARD3.left, CARD3.right, CARD3.top, CARD3.bottom, card, {
    strip: q * arrive(t, Math.min(missing, stop))
  });
  link(RESEARCHER_X + 40, 500, CARD3.left - 8, 500, {
    width: WEIGHT,
    alpha: card,
    draw: { t, at: Math.min(delegates, cutoff, compare) }
  });
  link(CARD3.right + 8, 500, AGENT_X2 - 34, 500, {
    width: WEIGHT,
    alpha: card,
    draw: { t, at: Math.min(delegates, cutoff, compare) }
  });
  agentMark(AGENT_X2, 500, { alpha: card });
  nameText(L("智能体", ""), AGENT_X2, 566, { alpha: card });
  const mid = (k) => (parts[k][0] + parts[k][1]) / 2;
  nameText(L("按研究截止时点", "For the research cutoff"), TEXT_X, mid(0) - L(28, 40), {
    align: "left",
    alpha: q * arrive(t, cutoff),
    size: NOTE
  });
  builtLabel(
    t,
    L(["比对供应商更正前后的价格快照"], ["Earlier and revised", "price snapshots"]),
    [compare, ...en ? [saidAt(s, "compare", "price snapshots")] : []],
    TEXT_X,
    mid(0) + L(14, 16),
    { align: "left", alpha: q, size: LABEL }
  );
  nameText(
    L("每个数值的来源和观察时间", "Each value’s source and observation time"),
    TEXT_X,
    mid(1) - 40,
    {
      align: "left",
      alpha: q * arrive(t, sourceTime),
      size: NOTE
    }
  );
  nameText(L("差异", "The differences"), TEXT_X, mid(1), {
    align: "left",
    alpha: q * arrive(t, differences),
    size: NOTE
  });
  nameText(L("无法核实的部分", "What cannot be verified"), TEXT_X, mid(1) + 40, {
    align: "left",
    alpha: q * arrive(t, unverifiable),
    size: NOTE
  });
  nameText(L("只读", "Read-only"), TEXT_X, mid(2) - 26, {
    align: "left",
    alpha: q * arrive(t, readOnly)
  });
  nameText(L("更正前的快照缺失", "The earlier snapshot is missing"), TEXT_X, mid(3) - 22, {
    align: "left",
    alpha: q * arrive(t, missing),
    size: NOTE
  });
  nameText(L("需要写入生产", "A production write would be needed"), TEXT_X, mid(3) + 22, {
    align: "left",
    alpha: q * arrive(t, write),
    size: NOTE
  });
  const halted = q * arrive(t, stop), sx = TEXT_X + L(240, 490);
  stopMark(sx, mid(3), 18, { alpha: halted });
  refusedName(L("批准这份数据的使用", "Approve the data for use"), TEXT_X, mid(2) + 22, {
    align: "left",
    alpha: q * arrive(t, approve),
    size: NOTE
  });
}
function partsStage(s, t, q) {
  if (q <= 0) return;
  const [standard, four] = ids24(s, ["standard-high", "four"]), names = ids24(s, ["purpose", "deliverable", "constraints", "verification"]), lead = q * arrive(t, standard);
  nameText(L("标准档和高风险档的委托", "A delegation of standard or high-risk work"), 960, 200, {
    alpha: lead
  });
  const parts = delegationCard(CARD3.left, CARD3.right, CARD3.top, CARD3.bottom, lead);
  nameText(L("写明四个方面", "States four things"), 960, 238, {
    alpha: q * arrive(t, four),
    color: P.muted,
    size: NOTE
  });
  [
    L("目的和范围", "Purpose and scope"),
    L("交付物", "The deliverable"),
    L(["约束和权限"], "Constraints and permissions"),
    L(["核验和交接"], ["Verification", "and handoff"])
  ].forEach((name, k) => {
    const [y0, y1] = parts[k], a = q * arrive(t, names[k]);
    nameText(name, TEXT_X, (y0 + y1) / 2, {
      align: "left",
      alpha: a * listLevel(t, names, k),
      set: "parts"
    });
    const n = k === 1 ? 3 : 2;
    for (let r = 0; r < n; r++) {
      const ry = (y0 + y1) / 2 + (n === 3 ? (r - 1) * 30 : r ? 18 : -18);
      line(TEXT_X + L(270, 395), ry, TEXT_X + (r ? L(470, 500) : 580), ry, {
        color: P.ink,
        width: WEIGHT,
        alpha: lead * 0.3
      });
    }
  });
  {
    const handoff = en ? ["The owner", "The recovery path", "Who approves irreversible actions"] : ["负责人", "恢复路径", "不可逆操作的批准人"], wide = handoff.map((v) => measure(v, NOTE)), gap3 = 1.6 * 24.64, left3 = 960 - (wide.reduce((a, b) => a + b, 0) + gap3 * 2) / 2;
    let x3 = left3;
    handoff.forEach((v, r) => {
      nameText(v, x3, CARD3.bottom + 36, {
        align: "left",
        alpha: q * arrive(
          t,
          en ? [
            cue(s, "负责人", "the owner"),
            cue(s, "恢复路径", "the recovery path"),
            cue(s, "不可逆", "irreversible actions")
          ][r] : [
            cue(s, "负责人", "the owner"),
            cue(s, "恢复路径", "the recovery path"),
            cue(s, "不可逆", "irreversible actions")
          ][r]
        ),
        size: NOTE,
        color: P.muted
      });
      x3 += wide[r] + gap3;
    });
  }
}
var OPEN_X = L([560, 710, 860, 1010, 1160], [508, 674, 840, 1006, 1172]);
var WAY_ON = { left: 450, right: 1400 };
var GO_Y = L(480, 470);
var STOP_Y2 = 610;
var ASK_AGENT_X = L(380, 328);
function assumeStage(s, t, q) {
  if (q <= 0) return;
  const [missing, notAffect, agent, should, go, undetermined, stopAsk] = ids24(s, [
    "missing-context",
    "not-affect",
    "agent-2",
    "should",
    "continue",
    "undetermined",
    "stop-ask"
  ]), five = ids24(s, ["target", "fact-source", "person", "authority", "consequence"]), lead = q * arrive(t, missing);
  neededRing(960, GO_Y, { alpha: lead });
  line(WAY_ON.left, GO_Y, 936, GO_Y, { color: P.line, width: WEIGHT, alpha: lead });
  line(984, GO_Y, WAY_ON.right, GO_Y, { color: P.line, width: WEIGHT, alpha: lead });
  nameText(L("缺少的背景", "Missing context"), 960, GO_Y - L(80, 70), { alpha: lead });
  nameText(
    L(
      ["不实质影响方向、安全或权限"],
      ["Does not materially affect", "direction, safety or authority"]
    ),
    960,
    GO_Y + L(64, 70),
    {
      alpha: q * arrive(t, notAffect),
      size: NOTE,
      color: P.muted
    }
  );
  const a = q * arrive(t, agent);
  agentMark(ASK_AGENT_X, 590, { alpha: a });
  nameText(L("智能体", "The Agent"), ASK_AGENT_X, 650, { alpha: a });
  link(ASK_AGENT_X, 564, WAY_ON.left, GO_Y, {
    route: "vh",
    width: WEIGHT,
    alpha: a,
    draw: { t, at: agent },
    end: false
  });
  const g = q * arrive(t, Math.min(should, go));
  gearMark(1430, GO_Y, 26, {
    alpha: g,
    turn: clamp((voiceTime(t) - voiceTime(arriveAt(Math.min(should, go)))) / 3) * (Math.PI / 2)
  });
  const goName = L("带着讲明的合理假设继续", ["Continue on reasonable", "stated assumptions"]);
  force(
    "should",
    1430 - widest8(goName, NOTE) / 2 - 24,
    GO_Y + 70,
    rowBar(NOTE, L(0, 1)),
    q * arrive(t, should)
  );
  nameText(goName, 1430, GO_Y + 70, { alpha: q * arrive(t, go), size: NOTE });
  [
    L("对象", "The target"),
    L("事实依据", "Fact source"),
    L("负责人", "Owner"),
    L("权限", "Authority"),
    L("后果", "Consequence")
  ].forEach((name, i) => {
    neededRing(OPEN_X[i], STOP_Y2, { alpha: q * arrive(t, five[i]) });
    nameText(name, OPEN_X[i], STOP_Y2 + 44, {
      alpha: q * arrive(t, five[i]) * listLevel(t, five, i),
      size: NOTE,
      set: "unknowns",
      valign: "top"
    });
  });
  const u = q * arrive(t, undetermined);
  link(ASK_AGENT_X + 26, 590, OPEN_X[0] - 24, STOP_Y2, {
    route: "hvh",
    mid: L(470, 438),
    width: WEIGHT,
    alpha: q * arrive(t, five[0]),
    draw: { t, at: five[0] },
    end: false
  });
  nameText(L("无法确定", "Cannot be established"), OPEN_X[4] + 50, STOP_Y2, {
    align: "left",
    alpha: u
  });
  const halt = q * arrive(t, stopAsk), ask = L("必须停下来问", "Must stop and ask");
  stopMark(OPEN_X[4] + 130, STOP_Y2 + 70, 24, { alpha: halt });
  force("must", OPEN_X[4] + 170, STOP_Y2 + 70, 32, halt);
  nameText(ask, OPEN_X[4] + 194, STOP_Y2 + 70, { align: "left", alpha: halt });
}
scenes["15"] = function(s, t) {
  const [earlier, deliveries, researcher, standard, missing] = ids24(s, [
    "earlier",
    "deliveries",
    "researcher",
    "standard-high",
    "missing-context"
  ]), snapshots = Math.min(earlier, deliveries);
  extendStage(s, t, stageOut(t, snapshots));
  archiveStage(s, t, stageIn(t, snapshots) * stageOut(t, researcher));
  delegateStage(s, t, stageIn(t, researcher) * stageOut(t, standard));
  partsStage(s, t, stageIn(t, standard) * stageOut(t, missing));
  assumeStage(s, t, stageIn(t, missing));
};

// picture/film/scenes/f16/scene.js
var ids25 = (s, names) => names.map((v) => at(s, v));
var widest9 = (v, size = LABEL) => Math.max(...[v].flat().map((x) => measure(x, size)));
var within4 = (s, word, lead = 1.3) => s.words.find((w) => w.start >= word - lead - 1e-6)?.start ?? word;
var ACT_X = L([720, 960, 1200], [710, 1e3, 1290]);
var ACT_Y2 = L(666, 650);
var FRAME = { left: 840, right: 1080, top: 340, bottom: 520 };
var WAY_X = L(1300, 1360);
function mayStage(s, t, q) {
  if (q <= 0) return;
  const [agent, scope, admission] = ids25(s, ["agent", "scope", "admission"]), acts = ids25(s, ["locate", "compare", "replay"]), lead = q * arrive(t, agent);
  illustrative(lead);
  const cx = (FRAME.left + FRAME.right) / 2;
  boundaryFrame(FRAME.left, FRAME.top, FRAME.right, FRAME.bottom, {
    alpha: q * arrive(t, Math.max(agent, within4(s, scope)))
  });
  agentMark(cx, 416, { alpha: lead, size: 1.2 });
  nameText(L("智能体", "An Agent"), cx, 482, { alpha: lead });
  nameText(L("委托范围", "Within its delegation"), cx, FRAME.bottom + 32, {
    alpha: q * arrive(t, scope)
  });
  const ins = acts.map((v) => arrive(t, v)), hang = ACT_Y2 - 30;
  link(cx, FRAME.bottom + 62, cx, hang, { width: WEIGHT, alpha: lead, end: false });
  line(ACT_X[0] - 40, hang, ACT_X[2] + 40, hang, { color: P.line, width: WEIGHT, alpha: lead });
  [
    L("查找快照", "Locate snapshots"),
    L("比对修订", "Compare revisions"),
    L("做重放检查", "Run replay checks")
  ].forEach((name, i) => {
    const a = q * ins[i];
    gearMark(ACT_X[i], ACT_Y2, 20, {
      alpha: a,
      turn: clamp((voiceTime(t) - voiceTime(arriveAt(acts[i]))) / 3) * (Math.PI / 4)
    });
    nameText(name, ACT_X[i], ACT_Y2 + 56, { alpha: a * listLevel(t, acts, i), set: "acts" });
  });
  const d = q * arrive(t, admission), tw = L(340, 460);
  link(FRAME.right + 4, FRAME.top + 40, cx + tw / 2 + 4, 266, {
    route: "hvh",
    mid: WAY_X,
    width: WEIGHT,
    alpha: d,
    draw: { t, at: admission }
  });
  cross(WAY_X, (FRAME.top + 40 + 266) / 2, 26, {
    alpha: q * later(t, admission, 0.45),
    width: WEIGHT
  });
  tile(L("作出用途准入的决定", "Make the use-admission decision"), cx, 266, tw, d, {
    edge: P.authority
  });
}
var CALLER_X = L(700, 810);
var CALLED_X = L(1350, 1450);
var CALL_Y = 420;
var OWN_X = L([630, 870, 1110, 1350], [690, 930, 1170, 1410]);
var OWN_Y = 600;
function callerStage(s, t, q) {
  if (q <= 0) return;
  const [caller, owns] = ids25(s, ["caller", "owns"]), four = ids25(s, ["context", "permissions", "verification", "result"]), lead = q * arrive(t, caller);
  personMark(CALLER_X, CALL_Y, { alpha: lead });
  nameText(L("调用智能体的人", "The person who calls an Agent"), CALLER_X, CALL_Y + 66, {
    alpha: lead
  });
  link(CALLER_X + 40, CALL_Y, CALLED_X - 40, CALL_Y, {
    width: WEIGHT,
    alpha: lead,
    draw: { t, at: caller }
  });
  agentMark(CALLED_X, CALL_Y, { alpha: lead });
  nameText(L("智能体", "Agent"), CALLED_X, CALL_Y + 66, { alpha: lead });
  const gathered = q * arrive(t, four[0]);
  line(OWN_X[0] - 100, OWN_Y + 64, OWN_X[3] + 40, OWN_Y + 64, {
    color: P.line,
    width: WEIGHT,
    alpha: gathered
  });
  [
    L("背景", "Context"),
    L("权限", "Permissions"),
    L("核验", "Verification"),
    L("结果", "Result")
  ].forEach((name, i) => {
    const a = q * arrive(t, four[i]);
    link(OWN_X[i], OWN_Y + 32, OWN_X[i], OWN_Y + 64, { width: WEIGHT, alpha: a, end: false });
    tile(name, OWN_X[i], OWN_Y, 200, a * listLevel(t, four, i), { edge: P.ink, set: "owned" });
  });
  const o = q * arrive(t, owns);
  link(OWN_X[0] - 100, OWN_Y + 64, CALLER_X - 40, CALL_Y, {
    route: "hvh",
    mid: CALLER_X - 250,
    color: P.authority,
    width: WEIGHT,
    alpha: o,
    draw: { t, at: owns }
  });
  nameText(L("负责", "Owns"), CALLER_X - 266, CALL_Y + 66, {
    align: "right",
    color: P.authority,
    alpha: o
  });
}
var MEMBER_X = L(770, 630);
var WORK_X2 = L(950, 810);
var WAY_Y2 = 497;
function dutyStage(s, t, q) {
  if (q <= 0) return;
  const [submit, member, checked, consequences] = ids25(s, [
    "submit",
    "member",
    "checked",
    "consequences"
  ]), lead = q * arrive(t, submit);
  documentMark(WORK_X2, 416, 100, 200, { alpha: lead, rows: 3 });
  agentMark(WORK_X2 - 18, 416, { alpha: lead, size: 0.55 });
  const helper = q * arrive(t, saidAt(s, "submit", L("智能体", "Agent-assisted"))), foot = 416 + 200 + 70;
  agentMark(WORK_X2 + 50, foot, { alpha: helper, size: 1.2 });
  nameText(L("智能体", "Agent"), WORK_X2 + 92, foot, { align: "left", alpha: helper });
  nameText(
    L("提交借助智能体完成的工作", "Submitting Agent-assisted work"),
    WORK_X2 + L(70, 20),
    376,
    { align: L("right", "left"), alpha: lead }
  );
  const opens2 = en ? null : early(s, "member", { start: true });
  const ok = q * arrive(t, en ? checked : opens2);
  check(WORK_X2 + 130, 545, 30, { alpha: ok, draw: { t, at: checked }, width: WEIGHT });
  nameText(L("理解并检查过结果", "Has understood and checked the result"), WORK_X2 + 166, 553, {
    align: "left",
    alpha: ok,
    size: NOTE
  });
  const m = q * arrive(t, en ? member : opens2);
  personMark(MEMBER_X, 505, { alpha: m });
  nameText(L("成员", "The member"), MEMBER_X, 571, { alpha: m });
  link(MEMBER_X + 40, WAY_Y2, WORK_X2 - 8, WAY_Y2, {
    width: WEIGHT,
    alpha: m,
    draw: { t, at: member },
    end: false
  });
  const dt = q * arrive(t, consequences);
  const memberLeft = MEMBER_X - widest9(L("成员", "The member")) / 2;
  if (en) {
    const parts = ["Accepts responsibility ", "for its consequences"];
    builtNote(t, s, [["consequences", parts]], memberLeft, 628, {
      valign: "middle",
      width: Math.max(...parts.map((v) => measure(v.trim(), NOTE))) + 2,
      alpha: q,
      color: P.authority
    });
  } else
    nameText("为后果负责", memberLeft, 628, {
      align: "left",
      alpha: dt,
      color: P.authority,
      size: NOTE
    });
}
var SPINE_X = L(960, 970);
var PAGE_W = 90;
var PAGE_H = 124;
var PAGE_GAP = 24;
var ROW_TOP2 = [400, 560];
var SPINE = { top: 400, bottom: 684 };
var PLACE_W = L([Infinity, Infinity, Infinity, Infinity], [470, 470, 410, 410]);
var PAGE_NAMES = L(
  [
    ["五种角色各自", "能做和保留的事"],
    ["智能体动手前", "必须确认的事项"],
    ["什么条件下才可以", "并行使用多个智能体"],
    ["五类情况"]
  ],
  [
    "What each of five roles may do and retain",
    "What an Agent must confirm before it acts",
    "Conditions without which several Agents must not work in parallel",
    ["Five kinds", "of situation"]
  ]
);
var pagesOpen = (s) => en ? at(s, "page") : saidAt(s, "roles", "保留");
function pageStage(s, t, q) {
  if (q <= 0) return;
  const [page, stopEscalate] = ids25(s, ["page", "stop-escalate"]), [roles, parallel, fiveKinds] = ids25(s, ["roles", "parallel", "five-kinds"]), open = pagesOpen(s), first = L(open, roles), lists = [first, first, parallel, fiveKinds], named = [first, L(open, ahead(s, "confirm", 1.2)), parallel, fiveKinds];
  const spine = q * arrive(t, open);
  line(SPINE_X, SPINE.top, SPINE_X, SPINE.bottom, { color: P.line, width: WEIGHT, alpha: spine });
  const p = q * arrive(t, page);
  tile(L("人与人工智能的协作", "Human–AI Collaboration"), SPINE_X, 328, 384, p, {
    edge: P.authority,
    h: 96,
    set: "pages"
  });
  link(SPINE_X, 376, SPINE_X, SPINE.top, {
    width: WEIGHT,
    alpha: p,
    draw: { t, at: page },
    end: false
  });
  PAGE_NAMES.forEach((name, i) => {
    const a = q * arrive(t, lists[i]), right = i % 2 === 1, x = right ? SPINE_X + PAGE_GAP : SPINE_X - PAGE_GAP - PAGE_W, y = ROW_TOP2[Math.floor(i / 2)], cy = y + PAGE_H / 2, rows = [5, 5, 0, 5][i];
    line(right ? SPINE_X : SPINE_X - PAGE_GAP, cy, right ? SPINE_X + PAGE_GAP : SPINE_X, cy, {
      color: P.line,
      width: WEIGHT,
      alpha: a
    });
    documentMark(x, y, PAGE_W, PAGE_H, { alpha: a, rows: 0 });
    for (let k = 0; k < rows; k++) {
      const ry = y + 34 + k * 80 / rows;
      line(x + 16, ry, x + (k % 2 ? 54 : 72), ry, { color: P.ink, width: WEIGHT, alpha: a });
    }
    const lines = wrapName(name, PLACE_W[i], NOTE), own = [null, "confirm", L(null, "parallel"), null][i];
    builtLabel(
      t,
      lines,
      lines.map((v, k) => own && k ? saidAt(s, own, v) : named[i]),
      right ? x + PAGE_W + 20 : x - 20,
      cy,
      { align: right ? "left" : "right", alpha: q, size: NOTE, set: "lists" }
    );
  });
  const halt = q * arrive(t, stopEscalate), rule = L("必须停下受影响的行动并上报", "Must stop the affected action and escalate"), w = widest9(rule), left = 960 - (w + 100) / 2;
  stopMark(left + 24, 742, 24, { alpha: halt });
  force("must", left + 72, 742, 32, halt);
  nameText(rule, left + 96, 742, { align: "left", alpha: halt });
}
scenes["16"] = function(s, t) {
  const [caller, submit] = ids25(s, ["caller", "submit"]), pages = pagesOpen(s);
  mayStage(s, t, stageOut(t, caller));
  callerStage(s, t, stageIn(t, caller) * stageOut(t, submit));
  dutyStage(s, t, stageIn(t, submit) * stageOut(t, pages));
  pageStage(s, t, stageIn(t, pages));
};

// picture/film/scenes/f17/case.js
var LINE_Y3 = 600;
var PAGE_X = 1120;
var CARD4 = { x: 540, y: 380, w: 180, h: 100 };
var releaseLine = (alpha) => line(280, LINE_Y3, 1640, LINE_Y3, { color: P.line, width: WEIGHT, alpha });
var resultCard = (alpha) => backtestCard(CARD4.x, CARD4.y, CARD4.w, CARD4.h, { alpha, name: 0, on: 1, rise: 44 });
function releaseMark(alpha, color = P.ink) {
  documentMark(PAGE_X - 36, 470, 72, 90, { alpha, color, rows: 3 });
  line(PAGE_X, 560, PAGE_X, LINE_Y3 - 4, { color: P.line, width: WEIGHT, alpha });
}
function windowMark([a, b], alpha, { ends = true } = {}) {
  line(a, LINE_Y3, b, LINE_Y3, { color: P.authority, width: WEIGHT * 2, alpha });
  if (!ends) return;
  line(a, LINE_Y3 - 18, a, LINE_Y3 + 18, { color: P.authority, width: WEIGHT, alpha });
  line(b, LINE_Y3 - 18, b, LINE_Y3 + 18, { color: P.authority, width: WEIGHT, alpha });
}

// picture/film/scenes/f17/scene.js
var ids26 = (s, names) => names.map((v) => at(s, v));
var widest10 = (v, size = LABEL) => Math.max(...[v].flat().map((x) => measure(x, size)));
var running = (t, from) => (voiceTime(t) - voiceTime(arriveAt(from))) * 0.8;
var NOW_X = 795;
var AGENT_X3 = NOW_X - 90;
var WINDOW2 = [1140, 1360];
function nearStage(s, t, q) {
  if (q <= 0) return;
  const [comparison, window2, near] = ids26(s, ["comparison", "window", "near"]), lead = q * Math.max(opens(t, s), arrive(t, comparison));
  illustrative(lead);
  releaseLine(lead);
  agentMark(AGENT_X3, 480, { alpha: lead });
  gearMark(NOW_X, 480, 24, { alpha: lead, turn: running(t, comparison) });
  link(NOW_X, 506, NOW_X, LINE_Y3 - 18, { width: WEIGHT, alpha: lead, end: false });
  line(NOW_X, LINE_Y3 - 16, NOW_X, LINE_Y3 + 16, { color: P.ink, width: WEIGHT, alpha: lead });
  extensionTag(NOW_X + 90, 420, lead);
  nameText(L("比对还在进行", "Comparison is still running"), NOW_X, 652, {
    alpha: q * arrive(t, comparison)
  });
  const w = q * arrive(t, window2);
  windowMark(WINDOW2, w);
  nameText(L("报告的发布窗口", "The report’s release window"), (WINDOW2[0] + WINDOW2[1]) / 2, 652, {
    alpha: w
  });
  const n = q * arrive(t, near);
  link(NOW_X + 8, LINE_Y3, WINDOW2[0] - 8, LINE_Y3, {
    color: P.ink,
    width: WEIGHT,
    alpha: n,
    draw: { t, at: near },
    end: false
  });
  nameText(L("已经临近", "Near"), (NOW_X + WINDOW2[0]) / 2, 562, {
    alpha: n,
    size: NOTE,
    color: P.muted
  });
}
var BOARD2 = { left: 360, right: 1560, top: 256, bottom: 800, cuts: [448, 548, 630] };
var MARK_X = 520;
var TEXT_X2 = 606;
var SERIES = chartOf({ x0: 1250, x1: 1530, axis: 432, cy: 374, sy: 0.36 });
function writeStage(s, t, q) {
  if (q <= 0) return;
  const [
    writes,
    ,
    vendor,
    knowable,
    unverified,
    todayFile,
    depend,
    exploratory,
    recommend,
    obtain,
    recheck
  ] = ids26(s, [
    "writes",
    "not-yet",
    "vendor",
    "knowable",
    "unverified",
    "today-file",
    "depend",
    "exploratory",
    "recommend",
    "obtain",
    "recheck"
  ]), lead = q * arrive(t, writes);
  illustrative(lead);
  const who = L("研究员写道", "The researcher writes"), left = 960 - (52 + widest10(who)) / 2;
  personMark(left + 16, 220, { alpha: lead, size: 0.75 });
  nameText(who, left + 52, 212, { align: "left", alpha: lead });
  const parts = openBoard(BOARD2.left, BOARD2.right, BOARD2.top, BOARD2.bottom, lead, BOARD2.cuts);
  const request = L(
    ["这次历史模拟，", "暂不要准入", "修订后的价格历史"],
    ["Do not admit ", "the revised price history ", "for this historical simulation yet"]
  ), halt = partTimes(s, "not-yet", request)[L(1, 0)];
  stopMark(MARK_X, 290, 16, { alpha: q * arrive(t, halt) });
  builtNote(t, s, ["not-yet", request], TEXT_X2, 276, { size: LABEL, width: 620, alpha: q });
  const v = q * arrive(t, vendor), [a, b] = SERIES.window;
  line(SERIES.x0, SERIES.axis, SERIES.x1, SERIES.axis, { color: P.line, width: WEIGHT, alpha: v });
  trace(SERIES.published(SERIES.x0, a), { alpha: v });
  trace(SERIES.published(a, b), { alpha: v * mix(1, 0.62, later(t, vendor, 0.3)) });
  trace(SERIES.published(b, SERIES.x1), { alpha: v });
  trace(SERIES.revised(a, b), { color: P.unknown, alpha: v, draw: { t, at: vendor + 0.3 } });
  nameText(
    L(["供应商改动了", "以前的数值"], ["The vendor changed", "earlier values"]),
    (SERIES.x0 + SERIES.x1) / 2,
    278,
    {
      alpha: v,
      size: NOTE
    }
  );
  const k = q * arrive(t, knowable), knowName = L("从何时起能够知道", "When they became knowable");
  neededRing(MARK_X, 396, { alpha: k, r: 16 });
  nameText(knowName, TEXT_X2, 396, { align: "left", alpha: k, size: NOTE });
  nameText(L("还没有核实", "Has not been verified"), TEXT_X2 + widest10(knowName, NOTE) + 40, 396, {
    align: "left",
    alpha: q * arrive(t, unverified),
    size: NOTE,
    color: P.unknown
  });
  const mid = (i) => (parts[i][0] + parts[i][1]) / 2, r = q * arrive(t, todayFile), dependEnd = at(s, "depend", { end: true });
  backtestCard(MARK_X - 56, mid(1) - 36, 112, 72, {
    alpha: r,
    name: 0,
    on: ramp(t, depend, Math.max(0.4, dependEnd - depend)),
    rise: 28
  });
  const unavailable = saidAt(
    s,
    "depend",
    L("还没有的信息", "unavailable at the simulated decision")
  );
  beats(t, MARK_X, mid(1), 70, [unavailable], { alpha: r });
  builtLabel(
    t,
    L(
      ["结果可能依赖模拟决策时还没有的信息"],
      ["Could make the result depend on information", "unavailable at the simulated decision"]
    ),
    [depend, unavailable],
    TEXT_X2,
    mid(1),
    { align: "left", alpha: q, size: LABEL }
  );
  const e = q * arrive(t, exploratory);
  documentMark(MARK_X - 24, mid(2) - 31, 48, 62, { alpha: e, rows: 2 });
  nameText(L("仍标为探索性的", "Kept exploratory"), TEXT_X2, mid(2), { align: "left", alpha: e });
  const advise = q * arrive(t, L(clauseStart(recommend), recommend));
  let adviseX = TEXT_X2;
  for (const piece of L(
    ["建议这次发布", "不含这项历史结果"],
    ["Leave this historical result out of the planned release"]
  )) {
    nameText(piece, adviseX, 668, { align: "left", alpha: advise });
    adviseX += measure(piece, LABEL);
  }
  const o = q * arrive(t, obtain);
  gearMark(MARK_X, 744, 18, {
    alpha: o,
    turn: clamp((voiceTime(t) - voiceTime(arriveAt(obtain))) / 3) * (Math.PI / 2)
  });
  nameText(
    L("取得更正前的快照和更正记录", "The earlier snapshot and correction history"),
    TEXT_X2,
    724,
    { align: "left", alpha: o, size: NOTE }
  );
  nameText(L("重新核对可得时间", "Availability rechecked"), TEXT_X2, 764, {
    align: "left",
    alpha: q * arrive(t, recheck),
    size: NOTE
  });
}
var LATER_X = 1420;
function optionsStage(s, t, q) {
  if (q <= 0) return;
  const [proceeds, hindsight, reschedule, delays, deadline] = ids26(s, [
    "proceeds",
    "hindsight",
    "reschedule",
    "delays",
    "deadline"
  ]), lead = q * arrive(t, proceeds);
  illustrative(lead);
  releaseLine(lead);
  releaseMark(lead);
  nameText(L("发布照常进行", "The release proceeds"), PAGE_X, 438, { alpha: lead });
  const h = q * arrive(t, hindsight), asEvidence = saidAt(s, "hindsight", L("当成当时的证据", "as point-in-time evidence"));
  resultCard(h);
  nameText(L("事后的信息", "Hindsight"), CARD4.x + CARD4.w / 2, CARD4.y - 30, {
    alpha: h,
    color: P.unknown
  });
  const refused = q * arrive(t, asEvidence), crossX = (CARD4.x + 140 + PAGE_X - 44) / 2;
  link(CARD4.x + 140, CARD4.y + CARD4.h + 4, PAGE_X - 44, 515, {
    route: "vh",
    width: WEIGHT,
    alpha: refused,
    draw: { t, at: asEvidence }
  });
  cross(crossX, 515, 26, { alpha: q * later(t, asEvidence, 0.4), width: WEIGHT });
  nameText(L("当成当时的证据", "As point-in-time evidence"), crossX, 558, {
    alpha: refused,
    size: NOTE
  });
  const r = q * arrive(t, reschedule);
  link(CARD4.x + CARD4.w, CARD4.y + 20, LATER_X, LINE_Y3 - 12, {
    route: "hv",
    width: WEIGHT,
    alpha: r,
    draw: { t, at: reschedule }
  });
  nameText(
    L("这项结果改期发布", "Reschedule this result"),
    (CARD4.x + CARD4.w + LATER_X) / 2,
    CARD4.y - 14,
    { alpha: r }
  );
  const d = q * arrive(t, delays);
  link(PAGE_X + 8, LINE_Y3, LATER_X - 8, LINE_Y3, {
    color: P.ink,
    width: WEIGHT,
    alpha: d,
    draw: { t, at: delays },
    end: false
  });
  line(LATER_X, LINE_Y3 - 18, LATER_X, LINE_Y3 + 18, {
    color: P.ink,
    width: WEIGHT,
    alpha: q * arrive(t, deadline)
  });
  builtNote(
    t,
    s,
    [
      ["delays", [L("代价是推迟，", "Delays it ")]],
      ["deadline", [L("并要重新定期限", "and requires a new deadline")]]
    ],
    (PAGE_X + LATER_X) / 2,
    632,
    { size: LABEL, align: "center", alpha: q }
  );
}
var OWNER_X2 = 960;
var WINDOW_2 = [1020, 1240];
var GEAR_X2 = L(690, 660);
function chooseStage(s, t, q) {
  if (q <= 0) return;
  const [owner, choose, continues2, pending] = ids26(s, ["owner", "choose", "continues", "pending"]), lead = q * arrive(t, owner);
  illustrative(lead);
  releaseLine(lead);
  personMark(OWNER_X2, 330, { alpha: lead, color: P.authority });
  nameText(L("这项用途的决策负责人", "The decision owner for this use"), OWNER_X2, 394, {
    alpha: lead
  });
  const c = q * arrive(t, choose);
  link(OWNER_X2, 432, OWNER_X2, LINE_Y3 - 20, {
    color: P.authority,
    width: WEIGHT,
    alpha: c,
    draw: { t, at: choose },
    end: false
  });
  line(OWNER_X2, LINE_Y3 - 16, OWNER_X2, LINE_Y3 + 16, { color: P.authority, width: WEIGHT, alpha: c });
  windowMark(WINDOW_2, c, { ends: false });
  nameText(
    L("要在发布窗口之前选择", "Must choose before the release window"),
    L(OWNER_X2 - 4, OWNER_X2 + 16),
    648,
    { align: "left", alpha: c }
  );
  const g = q * arrive(t, continues2);
  agentMark(GEAR_X2 - 80, 520, { alpha: g });
  gearMark(GEAR_X2, 520, 22, { alpha: g, turn: running(t, continues2) });
  link(GEAR_X2, 544, GEAR_X2, LINE_Y3 - 4, { width: WEIGHT, alpha: g, end: false });
  nameText(
    L("证据收集在现有委托内继续", [
      "Evidence gathering continues",
      "within the existing delegation"
    ]),
    GEAR_X2,
    648 - labelSize(LABEL) / 2,
    {
      alpha: g,
      valign: "top"
    }
  );
  const p = q * arrive(t, pending);
  backtestCard(1360, 420, 160, 90, { alpha: p, name: 0, on: 1, rise: 36 });
  nameText(L("保持待定", "The use stays pending"), 1440, 546, { alpha: p });
}
var ROWS3 = [2, 1, 1, 3];
function partsStage2(s, t, q) {
  if (q <= 0) return;
  const [fourParts, risk, impact, containment, options, should, decides] = ids26(s, [
    "four-parts",
    "risk",
    "impact",
    "containment",
    "options",
    "should",
    "decides"
  ]), lead = q * arrive(t, fourParts);
  nameText(
    L("指南给上报定的四个部分", "The four parts the guidelines set for an escalation"),
    960,
    212,
    { alpha: lead }
  );
  const [first, , last] = BOARD2.cuts, cuts = [first, (first + last) / 2, last];
  const parts = openBoard(BOARD2.left, BOARD2.right, BOARD2.top, BOARD2.bottom, lead, cuts);
  parts.forEach(([y0, y1], k) => {
    const n = ROWS3[k];
    for (let r = 0; r < n; r++) {
      const ry = (y0 + y1) / 2 + (r - (n - 1) / 2) * 40;
      line(1040, ry, r % 2 ? 1320 : 1460, ry, { color: P.ink, width: WEIGHT, alpha: lead * 0.3 });
    }
  });
  const mid = (i) => (parts[i][0] + parts[i][1]) / 2, shouldBar = q * arrive(t, should), rows = [
    [L("风险", "The risk"), mid(0), risk, "must"],
    [L("影响", "The impact"), mid(1), impact, "should"],
    [L("已做的控制", "The containment attempted"), mid(2), containment, "should"],
    [L("方案和建议", "The options and the recommendation"), mid(3) - 26, options, "should"],
    [L("由谁在何时之前决定", "Who must decide, by when"), mid(3) + 26, decides, "must"]
  ];
  for (const [name, y, word, kind] of rows) {
    const a = q * arrive(t, word);
    force(kind, BOARD2.left + 96, y, 30, kind === "must" ? a : Math.min(a, shouldBar));
    nameText(name, BOARD2.left + 120, y, { align: "left", alpha: a, set: "parts" });
  }
}
scenes["17"] = function(s, t) {
  const [writes, proceeds, owner, fourParts] = ids26(s, [
    "writes",
    "proceeds",
    "owner",
    "four-parts"
  ]);
  nearStage(s, t, stageOut(t, writes));
  writeStage(s, t, stageIn(t, writes) * stageOut(t, proceeds));
  optionsStage(s, t, stageIn(t, proceeds) * stageOut(t, owner));
  chooseStage(s, t, stageIn(t, owner) * stageOut(t, fourParts));
  partsStage2(s, t, stageIn(t, fourParts));
};

// picture/film/scenes/f18/scene.js
var ids27 = (s, names) => names.map((v) => at(s, v));
var widest11 = (v, size = LABEL) => Math.max(...[v].flat().map((x) => measure(x, size)));
var dotStation = (x, y, alpha) => dot(x, y, 11, { color: P.ink, alpha });
function forcedName(name, x, y, alpha, kind, bar = alpha) {
  force(kind, x - widest11(name) / 2 - 24, y, rowBar(LABEL, [name].flat().length - 1), bar);
  nameText(name, x, y, { alpha });
}
var ROW_W = L(Infinity, 600);
function leftForced(t, name, left, y, q, joins, kind, bar = q * arrive(t, joins[0])) {
  const lines = wrapName(name, ROW_W);
  force(kind, left, y, rowBar(LABEL, lines.length - 1), bar);
  builtLabel(t, lines, joins, left + 24, y, { align: "left", alpha: q, size: LABEL });
}
var ORDER_Y = 620;
var ORDER_LEFT = L(360, 340);
var ORDER_RIGHT = L(1600, 1680);
var HEAD_Y3 = 450;
var STATIONS = L([520, 1e3, 1480], [560, 1040, 1520]);
function answerStage(s, t, q) {
  if (q <= 0) return;
  const [communication, answer, process, purpose] = ids27(s, [
    "communication",
    "answer",
    "process",
    "purpose"
  ]), lead = q * arrive(t, communication);
  nameText(L("沟通", "Communication"), ORDER_LEFT, HEAD_Y3, { alpha: lead });
  line(ORDER_LEFT, HEAD_Y3 + 26, ORDER_LEFT, ORDER_Y + WEIGHT / 2, {
    color: P.line,
    width: WEIGHT,
    alpha: lead
  });
  line(ORDER_LEFT, ORDER_Y, ORDER_RIGHT, ORDER_Y, { color: P.line, width: WEIGHT, alpha: lead });
  const rows = [
    [
      L("这次交流的目的", "The exchange’s purpose"),
      L(cue(s, "这次交流的目的", "purpose"), purpose),
      "must"
    ],
    [L("回答对方的实际需要", "Answer the reader’s actual need"), communication, "should", answer],
    [L("再讲过程", "Recounting the process"), process, null]
  ];
  rows.forEach(([name, word, kind, bar = word], i) => {
    const a = q * arrive(t, word), x = STATIONS[i];
    dotStation(x, ORDER_Y, a);
    if (kind) forcedName(name, x, ORDER_Y - 56, a, kind, q * arrive(t, bar));
    else nameText(name, x, ORDER_Y - 56, { alpha: a });
  });
}
var GAP_X = 960;
var GAP_Y = [356, 456, 556, 706];
var BESIDE = 44;
function gapStage(s, t, q) {
  if (q <= 0) return;
  const [missing, gap, clarify, ask, beyond] = ids27(s, [
    "missing",
    "gap",
    "clarify",
    "ask",
    "beyond"
  ]), lead = q * arrive(t, missing);
  line(GAP_X, GAP_Y[0] + 30, GAP_X, GAP_Y[3] - 38, { color: P.line, width: WEIGHT, alpha: lead });
  neededRing(GAP_X, GAP_Y[0], { alpha: lead, r: 24 });
  nameText(L("决定性的事实或权限", "Decisive facts or authority"), GAP_X, GAP_Y[0] - 56, {
    alpha: lead
  });
  const g = q * arrive(t, gap);
  dotStation(GAP_X, GAP_Y[1], g);
  force("must", GAP_X + BESIDE, GAP_Y[1], labelSize(LABEL) + 8, g);
  nameText(L("必须先讲明缺口", "The gap must be stated"), GAP_X + BESIDE + 24, GAP_Y[1], {
    align: "left",
    alpha: g
  });
  const c = q * arrive(t, clarify);
  dotStation(GAP_X, GAP_Y[2], c);
  nameText(L("澄清或上报", "Clarified or escalated"), GAP_X - BESIDE, GAP_Y[2], {
    align: "right",
    alpha: c
  });
  const a = q * arrive(t, ask);
  personMark(GAP_X, GAP_Y[3], { alpha: a });
  nameText(L("请别人行动", "Anyone is asked to act"), GAP_X + BESIDE + 24, GAP_Y[3] - 6, {
    align: "left",
    alpha: a
  });
  refusedName(
    L("要求别人做超出自己权限的事", "Request action beyond their own authority"),
    960,
    790,
    {
      alpha: q * arrive(t, beyond)
    }
  );
}
var UPDATE = { left: 480, right: 1440, top: 300, bottom: 780 };
var BASIS = L("依据、影响和当前的风险或阻碍", ["Its basis, impact and current risks or blockers"]);
function updateStage(s, t, q) {
  if (q <= 0) return;
  const [update, lead_, basis, needed, next, given] = ids27(s, [
    "update",
    "lead",
    "basis",
    "decision-needed",
    "next",
    "given"
  ]), lead = q * arrive(t, update);
  const name = L("重要的更新", "An important update"), left = 960 - (widest11(name) + 56) / 2;
  documentMark(left, 230, 36, 46, { alpha: lead, rows: 2 });
  nameText(name, left + 56, 254, { align: "left", alpha: lead });
  const h = (UPDATE.bottom - UPDATE.top) / 4, parts = openBoard(
    UPDATE.left,
    UPDATE.right,
    UPDATE.top,
    UPDATE.bottom,
    lead,
    [1, 2, 3].map((k) => UPDATE.top + k * h)
  );
  const mustBars = q * arrive(t, given), rowsLeft = 960 - (24 + Math.max(
    ...[
      L("结论或现状", "The conclusion or present state"),
      BASIS,
      L("需要由谁在何时之前作出的决定", "Any decision needed from whom and by when"),
      L(
        "下一步的负责人、期限和完成条件",
        "The next action’s owner, due time and completion condition"
      )
    ].map((v) => widest11(wrapName(v, ROW_W)))
  )) / 2, rows = [
    [L("结论或现状", "The conclusion or present state"), lead_, "should"],
    [BASIS, basis, "must"],
    [
      L("需要由谁在何时之前作出的决定", "Any decision needed from whom and by when"),
      needed,
      "must"
    ],
    [
      L(
        "下一步的负责人、期限和完成条件",
        "The next action’s owner, due time and completion condition"
      ),
      next,
      "must"
    ]
  ];
  rows.forEach(([name2, word, kind], k) => {
    const a = q * arrive(t, word), joins = word === next ? wrapName(name2, ROW_W).map((v, j) => j ? saidAt(s, "next", v) : word) : [word];
    leftForced(
      t,
      name2,
      rowsLeft,
      (parts[k][0] + parts[k][1]) / 2,
      q,
      joins,
      kind,
      kind === "must" ? Math.min(a, mustBars) : a
    );
  });
}
var WHAT_X2 = L(760, 780);
var RULE_X2 = L(1190, 1225);
var ROW_Y3 = [430, 700];
var unknownCut = (s) => L(at(s, "said"), cue(s, "不知道", "not known"));
var RULES = [
  L("必须说不知道", "Must be said plainly"),
  L("必须立即修正", "Must be revised at once")
];
var rulesLeft = () => RULE_X2 - Math.max(...RULES.map((v) => widest11(v))) / 2 - 24;
function unknownStage2(s, t, q) {
  if (q <= 0) return;
  const [unknown, said, overturned, revised] = ids27(s, ["unknown", "said", "overturned", "revised"]), lead = q * arrive(t, unknown);
  neededRing(WHAT_X2, ROW_Y3[0], { alpha: lead, r: 50 });
  nameText(L("不知道", "Something is not known"), WHAT_X2, ROW_Y3[0] - 84, { alpha: lead });
  leftForced(t, RULES[0], rulesLeft(), ROW_Y3[0], q, [said], "must", q * arrive(t, unknownCut(s)));
  const evidence = L(overturned, cue(s, "新证据", "new evidence")), o = q * arrive(t, overturned), e = q * arrive(t, evidence), turned = later(t, overturned, 0.4, 1.2), [fx, bx] = [WHAT_X2 - 110, WHAT_X2 + 110];
  factMark(fx, ROW_Y3[1], { alpha: e });
  nameText(L("新证据", "New evidence"), fx, ROW_Y3[1] - 62, { alpha: e });
  link(fx + 36, ROW_Y3[1], bx - 50, ROW_Y3[1], {
    width: WEIGHT,
    alpha: e,
    draw: { t, at: evidence }
  });
  balanceMark(bx, ROW_Y3[1] + 6, { alpha: o, tilt: mix(0, 0.38, turned) });
  nameText(L("立场", "A position"), bx, ROW_Y3[1] - 62, { alpha: o });
  leftForced(t, RULES[1], rulesLeft(), ROW_Y3[1], q, [revised], "must");
}
var PAIRS = { mid: 960, top: 350, bottom: 720, head: 410, rows: L(470, 490), pitch: 40 };
var VAGUE_X = L(862, 800);
var CHECK_X = L(1110, 1150);
var PRACTICE = { x: 580, y: [370, 510, 650] };
var READY = { x: 1320, y: 400, w: 80, h: 144 };
var ANALYSIS_X = 1360;
function pointerStage(s, t, q) {
  if (q <= 0) return;
  const [vague, checkable, page, readiness, pages, required] = ids27(s, [
    "vague",
    "checkable",
    "page",
    "readiness",
    "pages",
    "required"
  ]), practice = ids27(s, ["meetings", "documents", "sending"]), lead = q * arrive(t, vague);
  line(PAIRS.mid, PAIRS.top, PAIRS.mid, PAIRS.bottom, {
    color: P.line,
    width: WEIGHT,
    alpha: lead
  });
  nameText(L("含糊的保证", "Vague assurances"), VAGUE_X, PAIRS.head, {
    alpha: lead,
    color: P.muted
  });
  const c = q * arrive(t, checkable), checkName = L("别人能核对的说法", ["Statements another", "person can check"]);
  forcedName(checkName, CHECK_X, PAIRS.head + L(0, 16), c, "should");
  const p = q * arrive(t, page);
  tile(L("沟通", "Communication"), PAIRS.mid, 300, 300, p, {
    edge: P.authority,
    h: 72,
    set: "pages"
  });
  const rowsOf = (a, b) => () => {
    for (let k = 0; k < 6; k++) {
      const y = PAIRS.rows + k * PAIRS.pitch;
      ctx.moveTo(a, y);
      ctx.lineTo(b, y);
    }
  };
  stroke(rowsOf(L(800, 740), PAIRS.mid - 30), { color: P.muted, width: WEIGHT, alpha: lead });
  stroke(rowsOf(PAIRS.mid + 30, 1200), { color: P.evidence, width: WEIGHT, alpha: c });
  const placed = L(0, q * PLACE * arrive(t, pages)), enter = L(practice, [ahead(s, "meetings", 1.3), practice[1], ahead(s, "sending", 0.8)]);
  [
    L("会议", "Meetings"),
    L("决定文件", "Decision documents"),
    L("发出之前的做法", "Review before sending")
  ].forEach((name, i) => {
    const a = q * arrive(t, enter[i]);
    documentMark(PRACTICE.x - 28, PRACTICE.y[i], 56, 72, { alpha: Math.max(placed, a), rows: 0 });
    nameText(name, PRACTICE.x, PRACTICE.y[i] + 98, {
      alpha: a * listLevel(t, practice, i),
      size: NOTE,
      set: "practices"
    });
  });
  const r = q * arrive(t, readiness);
  documentMark(READY.x, READY.y, READY.w, READY.h, { alpha: r, rows: 0 });
  [L("就绪", "Ready"), L("受阻", "Blocked"), L("暂缓", "Deferred")].forEach((name, k) => {
    const a = q * later(t, readiness, 0.35 * (k + 1)), y = READY.y + 34 + k * 40;
    line(READY.x + 16, y, READY.x + 56, y, { color: P.ink, width: WEIGHT, alpha: a });
    nameText(name, READY.x + READY.w + 24, y, {
      align: "left",
      alpha: a,
      size: NOTE,
      set: "states"
    });
  });
  nameText(
    L("决定的三种就绪状态", ["Three states", "of readiness", "for a decision"]),
    READY.x + READY.w / 2,
    L(582, 608),
    { alpha: r, size: NOTE }
  );
  tile(
    L("分析与决定", "Analysis and Decisions"),
    ANALYSIS_X,
    300,
    L(200, 340),
    q * arrive(t, en ? readiness : pages),
    { edge: P.authority, h: 72, set: "pages" }
  );
  ruleRow(
    L("其中有必须遵守的", "Parts of each required"),
    PAIRS.mid,
    750,
    q * arrive(t, required),
    { kind: "must", size: LABEL }
  );
}
scenes["18"] = function(s, t) {
  const [update, vague] = ids27(s, ["update", "vague"]), gap = cue(s, "事实或权限", "decisive facts or authority"), unknown = unknownCut(s);
  answerStage(s, t, stageOut(t, gap));
  gapStage(s, t, stageIn(t, gap) * stageOut(t, update));
  updateStage(s, t, stageIn(t, update) * stageOut(t, unknown));
  unknownStage2(s, t, stageIn(t, unknown) * stageOut(t, vague));
  pointerStage(s, t, stageIn(t, vague));
};

// picture/film/scenes/f19/scene.js
var ids28 = (s, names) => names.map((v) => at(s, v));
var widest12 = (v, size = LABEL) => Math.max(...[v].flat().map((x) => measure(x, size)));
var HEAD_X = 900;
var HEAD_Y4 = L(380, 360);
function choiceStage(s, t, q) {
  if (q <= 0) return;
  const [head, owner, decides] = ids28(s, ["head", "content-owner", "decides"]), lead = q * arrive(t, head);
  illustrative(lead);
  releaseLine(lead);
  personMark(HEAD_X, HEAD_Y4, { alpha: lead, color: P.authority });
  nameText(L("研究负责人", "The head of research"), HEAD_X, HEAD_Y4 + 66, { alpha: lead });
  nameText(
    L("报告内容的决策负责人", ["The decision owner", "of the report's content"]),
    HEAD_X,
    HEAD_Y4 + L(102, 116),
    {
      alpha: q * arrive(t, owner),
      size: NOTE,
      color: P.muted
    }
  );
  const d = q * arrive(t, decides);
  releaseMark(d, P.authority);
  link(HEAD_X + 40, HEAD_Y4 - 8, PAGE_X, 462, {
    route: "hv",
    color: P.authority,
    width: WEIGHT,
    alpha: d,
    draw: { t, at: decides }
  });
  extensionTag(PAGE_X + 50, 452, d, "left");
  nameText(L("这次发布不含这项结果", "The release goes ahead without this result"), PAGE_X, 652, {
    alpha: d
  });
  const r = q * arrive(t, saidAt(s, "decides", L("这项结果", "this result")));
  resultCard(r);
  nameText(L("这项结果", "This result"), CARD4.x + CARD4.w / 2, CARD4.y + CARD4.h + 36, { alpha: r });
}
function optionsStage2(s, t, q) {
  if (q <= 0) return;
  const [options, statusQuo, authorized, analysis, standIn] = ids28(s, [
    "options",
    "status-quo",
    "authorized",
    "analysis",
    "stand-in"
  ]), lead = q * arrive(t, options);
  const O = { x: 875, y: 360 }, WHO_X = 740, WAY_Y3 = 690, LONG = { x: 1260, y: 580 };
  documentMark(O.x, O.y, 150, 190, { alpha: lead, rows: 0 });
  nameText(L("方案", "Options"), O.x + 75, O.y - 40, { alpha: lead });
  const quo = q * arrive(t, statusQuo);
  [0, 1, 2].forEach(
    (k) => line(O.x + 26, O.y + 56 + k * 46, O.x + 120, O.y + 56 + k * 46, {
      color: P.ink,
      width: WEIGHT,
      alpha: k ? lead : Math.max(lead * 0.62, quo)
    })
  );
  force("should", O.x + 190, O.y + 56, 30, quo);
  nameText(L("维持现状", "The status quo"), O.x + 214, O.y + 56, { align: "left", alpha: quo });
  const who = q * arrive(t, authorized);
  personMark(WHO_X, 560, { alpha: who, color: P.authority });
  nameText(L("由经授权的人决定", "Authorized person decides"), WHO_X, 626, { alpha: who });
  sealMark(WHO_X, WAY_Y3, 28, { alpha: who });
  const long = q * arrive(t, analysis);
  documentMark(LONG.x, LONG.y, 90, 160, { alpha: long, rows: 6 });
  nameText(L("再长的分析", "A long analysis"), LONG.x + 45, LONG.y + 198, { alpha: long });
  const refuse2 = q * arrive(t, standIn), crossX = (LONG.x - 4 + WHO_X + 36) / 2;
  link(LONG.x - 4, WAY_Y3, WHO_X + 36, WAY_Y3, {
    width: WEIGHT,
    alpha: refuse2,
    draw: { t, at: standIn }
  });
  cross(crossX, WAY_Y3, 26, { alpha: q * later(t, standIn, 0.4), width: WEIGHT });
  nameText(L("代替授权", "Stand in for authorization"), crossX, WAY_Y3 + 44, {
    alpha: refuse2,
    size: NOTE
  });
}
var FIELDS = {
  left: L(650, 560),
  mid: L(990, 1e3),
  right: L(1330, 1440),
  top: 380,
  bottom: 760,
  inset: 30
};
var FIELD_Y = [420, 488, 556, 624, 692];
function recordStage2(s, t, q) {
  if (q <= 0) return;
  const [made, record] = ids28(s, ["made", "record"]), decided = ids28(s, ["what", "who", "date", "why", "revisit"]), action = ids28(s, ["first-action", "action-owner", "done"]), lead = q * arrive(t, made);
  rails(FIELDS.left, FIELDS.right, FIELDS.top, FIELDS.bottom, lead);
  line(FIELDS.mid, FIELDS.top, FIELDS.mid, FIELDS.bottom, {
    color: P.line,
    width: WEIGHT,
    alpha: lead
  });
  nameText(L("决定作出后", "Once a choice is made"), 960, 252, {
    alpha: lead,
    size: NOTE,
    color: P.muted
  });
  const r = q * arrive(t, record), head = L("必须在现有的工作记录里写明", "The existing work record must state"), w = widest12(head), left = 960 - (w + 104) / 2;
  recordMark(left, 270, 56, 72, { alpha: r, rows: 3 });
  force("must", left + 80, 306, 34, r);
  nameText(head, left + 104, 306, { align: "left", alpha: r });
  [
    L("决定了什么", "What was decided"),
    L("由谁", "By whom"),
    L("在哪一天", "On what date"),
    L("为什么", "Why"),
    L("重新审视的条件", "Its revisit trigger")
  ].forEach(
    (name, i) => field(
      name,
      FIELDS.left + FIELDS.inset,
      FIELD_Y[i],
      q * arrive(t, decided[i]) * listLevel(t, decided, i)
    )
  );
  [
    L("第一项行动", "The first action"),
    L("它的负责人", "Its owner"),
    L("完成条件", "Its completion condition")
  ].forEach(
    (name, i) => field(
      name,
      FIELDS.mid + FIELDS.inset,
      FIELD_Y[i],
      q * arrive(t, action[i]) * listLevel(t, action, i)
    )
  );
}
function field(name, x, y, alpha) {
  line(x, y, x + 24, y, { color: P.evidence, width: WEIGHT, alpha });
  nameText(name, x + 44, y, { align: "left", alpha, set: "fields" });
}
function notDecisionsStage(s, t, q) {
  if (q <= 0) return;
  const [inPrinciple, progressing, notDecisions] = ids28(s, [
    "in-principle",
    "progressing",
    "not-decisions"
  ]), lead = q * arrive(t, inPrinciple);
  const NOTE_X2 = [660, 1260], NOTE_Y = 400, TILE_Y = 700, BEND = 610;
  [
    [L("“原则上同意”", "‘Agreed in principle’"), NOTE_X2[0], lead],
    [L("“继续推进”", "‘Continue progressing’"), NOTE_X2[1], q * arrive(t, progressing)]
  ].forEach(([name, x, a]) => {
    documentMark(x - 55, NOTE_Y - 70, 110, 140, { alpha: a, rows: 1 });
    nameText(name, x, NOTE_Y + 110, { alpha: a });
  });
  const n = q * arrive(t, notDecisions);
  tile(L("决定", "Decisions"), 960, TILE_Y, 260, n, { edge: P.authority, size: LABEL });
  link(NOTE_X2[0], NOTE_Y + 146, 900, TILE_Y - 36, {
    route: "vhv",
    mid: BEND,
    width: WEIGHT,
    alpha: n,
    draw: { t, at: notDecisions }
  });
  link(NOTE_X2[1], NOTE_Y + 146, 1020, TILE_Y - 36, {
    route: "vhv",
    mid: BEND,
    width: WEIGHT,
    alpha: n,
    draw: { t, at: notDecisions }
  });
  cross((NOTE_X2[0] + 900) / 2, BEND, 26, { alpha: q * later(t, notDecisions, 0.4), width: WEIGHT });
  cross((NOTE_X2[1] + 1020) / 2, BEND, 26, {
    alpha: q * later(t, notDecisions, 0.4),
    width: WEIGHT
  });
}
var RULE_PAGE = { x: 870, y: 340, w: 180, h: 240 };
var RULE_ALONE_Y = 650;
var ruleHead = () => [
  L("写给人读的文字，", "Writing for a person "),
  L("必须做到信、达、雅。", "must have fidelity, clarity and elegance.")
];
var RANK_R = [11, 8, 5];
var BODY_IDS = ["xin-body", "da-body", "ya-body"];
var TERM_X = L(785, 590);
var BODY_X = TERM_X + 60;
var BODY_W = L(500, 1080);
var RULE_Y2 = 367;
var ONE_Y = L(470, [470, 504]);
var ITEM_Y2 = L([570, 642, 696], [570, 638, 694]);
var PREC_Y = 748;
var ONE_CLEAR = 0.75;
function definitionStage(s, t, q) {
  if (q <= 0) return;
  const [writing, mustHave, root, before, order, prevails] = ids28(s, [
    "writing",
    "must-have",
    "root",
    "before",
    "order",
    "prevails"
  ]), terms = ids28(s, ["xin", "da", "ya"]), lead = q * arrive(t, writing);
  const head = ruleHead(), start = 960 - widthOf(head) / 2 + 40, rise = RULE_ALONE_Y - RULE_Y2, riseAt = arriveAt(root), risen = glide(t, riseAt, rise), ruleY = RULE_ALONE_Y - rise * risen;
  documentMark(RULE_PAGE.x, RULE_PAGE.y, RULE_PAGE.w, RULE_PAGE.h, {
    alpha: lead * (1 - ramp(t, riseAt, 0.1)),
    rows: 5
  });
  documentMark(start - 92, RULE_Y2 - 24, 36, 48, { alpha: lead * risen, rows: 2 });
  sentence(head, [writing, mustHave], 960, ruleY, q, t, 80);
  force("must", start - 24, ruleY, 34, q * arrive(t, mustHave));
  const one = q * clamp((risen - ONE_CLEAR) / (1 - ONE_CLEAR));
  if (L(true, false)) sentence(["以信为根，", "达而后雅。"], [root, before], 960, ONE_Y, one, t);
  else {
    sentence(["Fidelity is the root; "], [root], 960, ONE_Y[0], one, t);
    sentence(["clarity comes before elegance."], [before], 960, ONE_Y[1], one, t);
  }
  const items = [
    [
      L("信，是忠实：", "Fidelity:"),
      L(
        ["意思、", "事实、", "限定条件、", "由谁做、", "由谁负责、", "不确定之处，", "都不走样。"],
        [
          "meaning, ",
          "facts, ",
          "conditions and limits, ",
          "who does the work ",
          "and who is responsible, ",
          "and what is uncertain ",
          "all stay intact."
        ]
      )
    ],
    [
      L("达，是通达：", "Clarity:"),
      L(
        ["读者读得懂，", "也能据此判断和行动。"],
        ["the reader understands the text ", "and can judge and act on it."]
      )
    ],
    [
      L("雅，是有文采：", "Elegance:"),
      L(
        ["在信和达之上，", "让文字得体而有美感。"],
        ["on top of fidelity and clarity, ", "the writing is fitting and beautiful."]
      )
    ]
  ];
  items.forEach(([term, body], i) => {
    nameText(term, TERM_X, ITEM_Y2[i], {
      align: "right",
      alpha: q * arrive(t, terms[i]),
      set: "terms"
    });
    builtNote(t, s, [BODY_IDS[i], body], BODY_X, ITEM_Y2[i], {
      size: L(LABEL, NOTE),
      width: BODY_W,
      valign: "middle",
      alpha: q
    });
  });
  const [first, second] = partTimes(
    s,
    "prevails",
    L(
      ["信优先于达，", "达优先于雅"],
      ["fidelity prevails over clarity ", "and clarity over elegance"]
    )
  ), rank = (k) => q * arrive(t, k ? second : first);
  dot(TERM_X + 30, ITEM_Y2[0], RANK_R[0], { color: P.ink, alpha: rank(0) });
  link(TERM_X + 30, ITEM_Y2[0] + RANK_R[0] + 5, TERM_X + 30, ITEM_Y2[1] - RANK_R[1] - 5, {
    width: WEIGHT,
    alpha: rank(0),
    draw: { t, at: first },
    end: false
  });
  dot(TERM_X + 30, ITEM_Y2[1], RANK_R[1], { color: P.ink, alpha: rank(0) });
  link(TERM_X + 30, ITEM_Y2[1] + RANK_R[1] + 5, TERM_X + 30, ITEM_Y2[2] - RANK_R[2] - 5, {
    width: WEIGHT,
    alpha: rank(1),
    draw: { t, at: second },
    end: false
  });
  dot(TERM_X + 30, ITEM_Y2[2], RANK_R[2], { color: P.ink, alpha: rank(1) });
  sentence(
    L(
      ["取舍：三者冲突时，", "信优先于达，达优先于雅。"],
      ["When they conflict, fidelity prevails over clarity and clarity over elegance."]
    ),
    L([order, prevails], [order]),
    960,
    PREC_Y,
    q,
    t
  );
}
var widthOf = (texts, size = LABEL) => texts.reduce((w, v) => w + measure(v, size), 0);
function sentence(texts, words, x, y, q, t, shift = 0) {
  let left = x - widthOf(texts) / 2 + shift / 2;
  texts.forEach((v, k) => {
    text(v, left, y, LABEL, { align: "left", alpha: q * arrive(t, words[k]), whole: v.trim() });
    left += measure(v, LABEL);
  });
}
scenes["19"] = function(s, t) {
  const [options, made, inPrinciple, writing] = ids28(s, [
    "options",
    "made",
    "in-principle",
    "writing"
  ]);
  choiceStage(s, t, stageOut(t, options));
  optionsStage2(s, t, stageIn(t, options) * stageOut(t, made));
  recordStage2(s, t, stageIn(t, made) * stageOut(t, inPrinciple));
  notDecisionsStage(s, t, stageIn(t, inPrinciple) * stageOut(t, writing));
  definitionStage(s, t, stageIn(t, writing));
};

// picture/film/scenes/f20/scene.js
var ids29 = (s, names) => names.map((v) => at(s, v));
var widest13 = (v, size = LABEL) => Math.max(...[v].flat().map((x) => measure(x, size)));
var CARD5 = chartOf({ x0: 750, x1: 1170, axis: 570, cy: 500, sy: 0.32 });
function returnsStage(s, t, q) {
  if (q <= 0) return;
  const [returns, researcher, actual, summary] = ids29(s, [
    "returns",
    "researcher",
    "actual",
    "summary"
  ]), lead = q * Math.max(opens(t, s), arrive(t, returns));
  illustrative(lead);
  box2(720, 430, 480, 170, { fill: P.row, stroke: P.line, width: WEIGHT, alpha: lead, radius: 8 });
  line(CARD5.x0, CARD5.axis, CARD5.x1, CARD5.axis, { color: P.line, width: WEIGHT, alpha: lead });
  correction(CARD5, lead, { published: 0.62 });
  extensionTag(1200, 406, lead);
  nameText(L("比对结果", "The comparison"), 960, 632, { alpha: q * arrive(t, returns) });
  const r = q * arrive(t, researcher);
  personMark(960, 330, { alpha: r });
  nameText(L("研究员", "The researcher"), 920, 330, { align: "right", alpha: r });
  link(960, 362, 960, 422, {
    width: WEIGHT,
    alpha: q * arrive(t, actual),
    draw: { t, at: actual }
  });
  const m = q * arrive(t, summary);
  documentMark(880, 670, 70, 88, { alpha: m, rows: 3 });
  agentMark(1050, 714, { alpha: m });
  link(1028, 714, 958, 714, { width: WEIGHT, alpha: m, end: false });
  nameText(L("智能体的摘要", "The Agent's summary"), 965, 790, { alpha: m });
}
var CHECK_SIZE = L(LABEL, NOTE);
var ROW_Y4 = L([610, 655, 700, 745], [650, 695, 740, 785]);
var BEND_Y = 572;
var SPINE_X2 = L(650, 640);
var PAGE = { w: 128, h: 160, step: 16 };
var FRONT = [L(1066, 1060), L(368, 408)];
var NAME_GAP2 = L(60, 20);
function groupsMark(alpha) {
  const { w, h, step } = PAGE, [fx, fy] = FRONT, behind = [2, 1].map((k) => [fx - k * step, fy - k * step]);
  for (const [x, y] of [...behind, FRONT]) box2(x, y, w, h, { fill: P.row, alpha, radius: 0 });
  stroke(
    () => {
      for (const [x, y] of behind) {
        ctx.moveTo(x + step, y + h);
        ctx.lineTo(x, y + h);
        ctx.lineTo(x, y);
        ctx.lineTo(x + w, y);
        ctx.lineTo(x + w, y + step);
      }
      ctx.moveTo(fx, fy);
      ctx.lineTo(fx + w, fy);
      ctx.lineTo(fx + w, fy + h);
      ctx.lineTo(fx, fy + h);
      ctx.closePath();
      for (let i = 0; i < 3; i++) {
        const ry = fy + h * (0.32 + i * 0.5 / 3);
        ctx.moveTo(fx + w * 0.18, ry);
        ctx.lineTo(fx + w * (i % 2 ? 0.6 : 0.8), ry);
      }
    },
    { color: P.ink, width: WEIGHT, alpha }
  );
}
var PILE_Y = (FRONT[1] - 2 * PAGE.step + FRONT[1] + PAGE.h) / 2;
var NAME_RIGHT = FRONT[0] - 2 * PAGE.step - NAME_GAP2;
function threeStage(s, t, q) {
  if (q <= 0) return;
  const [three, said, evidence, approval] = ids29(s, ["three", "version", "evidence", "approval"]), rest = en ? null : at(s, "rest"), version = cue(s, "包括", "Among them"), items = [version, evidence, approval], lead = q * arrive(t, three), name = L("三组必查事项", "Three groups of required checks");
  groupsMark(lead);
  force("must", NAME_RIGHT - widest13(name) - 24, PILE_Y, 32, lead);
  nameText(name, NAME_RIGHT, PILE_Y, { align: "right", alpha: lead });
  if (en) {
    const pileX = FRONT[0] - 2 * PAGE.step + (PAGE.w + 2 * PAGE.step) / 2;
    tile(PAGES[5][1], pileX, L(256, 296), 384, lead, { edge: P.authority, h: 72, set: "pages" });
    link(pileX, L(294, 334), pileX, FRONT[1] - 2 * PAGE.step - 2, {
      width: WEIGHT,
      alpha: lead,
      end: false
    });
  }
  const g = q * arrive(t, version), wayX = FRONT[0] + PAGE.w / 2;
  link(wayX, FRONT[1] + PAGE.h + 4, SPINE_X2, ROW_Y4[0], {
    route: "vhv",
    mid: BEND_Y,
    width: WEIGHT,
    alpha: g,
    draw: { t, at: version },
    end: false
  });
  const place2 = (i) => [SPINE_X2, ROW_Y4[i]], drop = (i, alpha) => i && line(SPINE_X2, ROW_Y4[i - 1], SPINE_X2, ROW_Y4[i], { color: P.line, width: WEIGHT, alpha });
  [
    L("核验在当前版本上运行", "Verification ran on the current version"),
    L("说法是否超出证据", "The claim stays inside its evidence"),
    L("决策负责人的明确批准", "The decision owner's explicit approval")
  ].forEach((v, i) => {
    const a = q * arrive(t, items[i]), [x, y] = place2(i);
    drop(i, Math.min(a, g));
    link(x, y, x + 30, y, { width: WEIGHT, alpha: a, end: false });
    check(x + 56, y, 26, { alpha: a, draw: { t, at: i ? items[i] : said }, width: WEIGHT });
    nameText(v, x + 90, y, {
      align: "left",
      alpha: a * listLevel(t, items, i),
      set: "checks",
      size: CHECK_SIZE
    });
  });
  const r = q * (en ? completes(t, approval, 0.3) : arrive(t, rest)), [rx, ry] = place2(3);
  drop(3, Math.min(r, g));
  link(rx, ry, rx + 30, ry, { width: WEIGHT, alpha: r, end: false });
  documentMark(rx + 40, ry - 20, 32, 40, { alpha: r, rows: 2 });
  nameText(L("细目见原文", "In the guidelines"), rx + 90, ry, {
    align: "left",
    alpha: r,
    color: P.muted,
    size: CHECK_SIZE
  });
}
function enteredStage(s, t, q) {
  if (q <= 0) return;
  const [output, source, entered] = ids29(s, ["output", "source", "entered", "fact"]), lead = q * arrive(t, output), [srcAt, sysAt] = en ? [source, entered] : [cue(s, "也要", "its source"), cue(s, "来源和限度", "that work's authoritative system")], X2 = L(930, 925), DY = 20, RIGHT = X2 + 72, LEFT = X2 - 72, way = (y1, y2, a, b) => {
    const w = Math.max(a, b);
    link(X2, y1 + DY, X2, y2 + DY, { width: WEIGHT, alpha: q * arrive(t, w), draw: { t, at: w } });
  };
  documentMark(X2 - 35, 305 + DY, 70, 90, { alpha: lead, rows: 3 });
  check(X2 - 57, 300 + DY, 26, { alpha: lead, draw: { t, at: output }, width: WEIGHT });
  nameText(L("检查过的输出", "Checked output"), RIGHT, 350 + DY, { align: "left", alpha: lead });
  const src = q * arrive(t, srcAt);
  recordMark(X2 - 40, 430 + DY, 80, 100, { alpha: src, rows: 3 });
  nameText(L("来源和限度", "Its source and limits"), LEFT, 480 + DY, {
    align: "right",
    alpha: src
  });
  const sys = q * arrive(t, sysAt);
  tableMark(X2 - 50, 570 + DY, 100, 80, { alpha: sys, rows: 3, cols: 3 });
  nameText(L("这项工作的权威系统", "That work’s authoritative system"), RIGHT, 610 + DY, {
    align: "left",
    alpha: sys
  });
  const factAt = cue(s, "长期作为团队的事实", "a durable team fact"), ring3 = q * arrive(t, factAt), solid = later(t, Math.max(source, entered), 0.25);
  neededRing(X2, 730 + DY, { alpha: ring3 * (1 - solid), r: 30 });
  factMark(X2, 730 + DY, { alpha: ring3 * solid });
  nameText(L("长期作为团队的事实", "A durable team fact"), LEFT, 730 + DY, {
    align: "right",
    alpha: ring3
  });
  way(399, 426, output, srcAt);
  way(534, 566, srcAt, sysAt);
  way(654, 696, sysAt, factAt);
}
scenes["20"] = function(s, t) {
  const [output] = ids29(s, ["output"]), three = cue(s, "必查事项", "required checks");
  returnsStage(s, t, stageOut(t, three));
  threeStage(s, t, stageIn(t, three) * stageOut(t, output));
  enteredStage(s, t, stageIn(t, output));
};

// picture/film/scenes/f21/a.js
var ids30 = (s, names) => names.map((v) => at(s, v));
var widest14 = (v, size = LABEL) => Math.max(...[v].flat().map((x) => measure(x, size)));
var C = chartOf({ x0: 665, x1: 1425, axis: 600, cy: 440, sy: 0.75 });
var [A, B] = C.window;
var MID = (A + B) / 2;
var NAME_Y = C.top - 48;
function firstStage2(s, t, q) {
  if (q <= 0) return;
  const [some, snapshot2, corrected2, decisions, avail] = ids30(s, [
    "some",
    "snapshot",
    "corrected",
    "decisions",
    "later"
  ]), lead = q * arrive(t, some), sn = q * arrive(t, snapshot2), cr = q * arrive(t, corrected2), d = q * arrive(t, decisions), av = q * arrive(t, avail), joined = Math.max(decisions, avail), [d0, d1, d2] = C.decisions, rep = C.republished;
  illustrative(lead);
  extensionTag(C.x1, C.top - 52, lead);
  line(C.x0, C.axis, C.x1, C.axis, { color: P.line, width: WEIGHT, alpha: lead });
  trace(C.published(C.x0, A), { alpha: sn, draw: { t, at: snapshot2 } });
  trace(C.published(A, MID), { alpha: sn * mix(1, 0.62, cr), draw: { t, at: snapshot2 } });
  nameText(L("更正前的快照", "The earlier snapshot"), A - L(46, 30), NAME_Y, {
    align: "right",
    alpha: sn
  });
  const rev = C.revised(A, MID);
  trace(rev, { color: P.unknown, alpha: cr, draw: { t, at: corrected2 } });
  nameText(L("更正后的数值", "The corrected values"), L((A + MID) / 2, A + 30), NAME_Y, {
    color: P.unknown,
    alpha: cr,
    align: L("center", "left")
  });
  stroke(
    () => {
      for (const x of [d0, d1, d2]) {
        ctx.moveTo(x, C.axis - 16);
        ctx.lineTo(x, C.axis + 32);
      }
      ctx.moveTo(d0, C.axis + 32);
      ctx.lineTo(d2, C.axis + 32);
    },
    { color: P.authority, width: WEIGHT, alpha: d }
  );
  nameText(L("模拟决策", "Simulated decisions"), d0 - 24, C.axis + 32, {
    align: "right",
    color: P.authority,
    alpha: d
  });
  link(d2, C.axis, rep, C.axis, {
    color: P.evidence,
    width: WEIGHT,
    alpha: q * arrive(t, joined),
    draw: { t, at: joined },
    end: false
  });
  line(rep, C.axis - 18, rep, C.axis + 18, { color: P.evidence, width: WEIGHT, alpha: av });
  nameText(L("才可以获得", "Available only after"), rep, C.axis - 54, {
    color: P.evidence,
    alpha: av
  });
  line(A, C.axis + 72, MID, C.axis + 72, { color: P.unknown, width: WEIGHT, alpha: lead });
  nameText(L("一部分日期", "Some dates"), (A + MID) / 2, C.axis + 112, { alpha: lead });
}
var TOP = 82;
var LOW2 = 614;
var CARD_X2 = L(680, 720);
var M = chartOf({ x0: CARD_X2 - 170, x1: CARD_X2 + 330, axis: 455 + TOP, cy: 400 + TOP, sy: 0.3 });
var GEAR_X3 = CARD_X2 + 40;
var RING_X = 1340;
var RERUN = { x: 910, w: 240 };
function dutyStage2(s, t, q) {
  if (q <= 0) return;
  const [values, said, replace, rerun, admission] = ids30(s, [
    "values",
    "info",
    "replace",
    "rerun",
    "admission"
  ]), info = cue(s, "不能当作", "cannot be used"), lead = q * arrive(t, values), [wa, wb] = M.window;
  box2(CARD_X2 - 150, 330 + TOP, 300, 150, {
    fill: P.row,
    stroke: P.line,
    width: WEIGHT,
    alpha: lead,
    radius: 8
  });
  line(CARD_X2 - 130, M.axis, CARD_X2 + 130, M.axis, { color: P.line, width: WEIGHT, alpha: lead });
  trace(M.revised(wa, wb), { color: P.unknown, alpha: lead });
  nameText(L("这些数值", "Those values"), CARD_X2, 296 + TOP, { alpha: lead });
  const i = q * arrive(t, info);
  link(CARD_X2 + 158, 405 + TOP, RING_X - 50, 405 + TOP, {
    width: WEIGHT,
    alpha: i,
    draw: { t, at: info }
  });
  cross((CARD_X2 + 158 + RING_X - 50) / 2, 405 + TOP, 26, {
    alpha: q * later(t, said, 0.45),
    width: WEIGHT
  });
  neededRing(RING_X, 405 + TOP, { alpha: i, r: 28 });
  nameText(L("当时可以获得的信息", ["Information", "available then"]), RING_X, TOP + L(348, 328), {
    alpha: i
  });
  const gearX = L(GEAR_X3, GEAR_X3 + 60), g = q * arrive(t, replace), gname = L("替换或剔除", "Replaced or excluded");
  link(gearX, 484 + TOP, gearX, LOW2 - 36, {
    width: WEIGHT,
    alpha: g,
    draw: { t, at: replace },
    end: false
  });
  gearMark(gearX, LOW2, 28, { alpha: g });
  force("must", gearX - 40 - widest14(gname) - 24, LOW2 + 70, 32, g);
  nameText(gname, gearX - 40, LOW2 + 70, { align: "right", alpha: g });
  const r = q * arrive(t, rerun);
  link(gearX + 38, LOW2, RERUN.x - 8, LOW2, { width: WEIGHT, alpha: r, draw: { t, at: rerun } });
  backtestCard(RERUN.x, LOW2 - 85, RERUN.w, 150, { alpha: r, name: 0, rise: 70 });
  nameText(
    L("重新运行受影响的结果", "The affected results rerun"),
    RERUN.x + RERUN.w / 2,
    LOW2 + 122,
    { alpha: r }
  );
  const a = q * arrive(t, admission);
  link(RERUN.x + RERUN.w + 8, LOW2, RING_X - 138, LOW2, {
    width: WEIGHT,
    alpha: a,
    draw: { t, at: admission }
  });
  tile(L("用途准入", "Use admission"), RING_X, LOW2, 260, a, { edge: P.authority });
}

// picture/film/scenes/f21/b.js
var ids31 = (s, names) => names.map((v) => at(s, v));
var SCOPE_X = 960;
var RESEARCHER_X2 = 560;
var HEAD_X2 = 1360;
var DECISION_Y = 470;
var DROP2 = 20;
var NAMES_Y = 748 + DROP2;
function scopeStage2(s, t, q) {
  if (q <= 0) return;
  const [scope, researcher, head, reframe, change, recorded] = ids31(s, [
    "scope",
    "researcher",
    "head",
    "reframe",
    "change",
    "recorded"
  ]), lead = q * arrive(t, scope), grow = mix(0, 44, ramp(t, arriveAt(scope), 0.8)), r = q * arrive(t, researcher), h = q * arrive(t, head), rec = q * arrive(t, Math.min(change, recorded));
  illustrative(lead);
  boundaryFrame(SCOPE_X - 120 - grow, 540 + DROP2, SCOPE_X + 120 + grow, 700 + DROP2, {
    alpha: lead
  });
  gearMark(SCOPE_X, 620 + DROP2, 34, { alpha: lead });
  extensionTag(SCOPE_X + 120 + grow, 508 + DROP2, lead);
  nameText(L("工作的范围", "The scope"), SCOPE_X, NAMES_Y, { alpha: lead });
  personMark(RESEARCHER_X2, 360, { alpha: r });
  nameText(L("研究员", "The researcher"), RESEARCHER_X2, 426, { alpha: r });
  personMark(HEAD_X2, 360, { color: P.authority, alpha: h });
  nameText(L("研究负责人", "The head of research"), HEAD_X2, 426, { alpha: h });
  link(RESEARCHER_X2 + 44, 360, HEAD_X2 - 44, 360, {
    color: P.authority,
    width: WEIGHT,
    alpha: h,
    draw: { t, at: head }
  });
  nameText(
    L("重新界定结论能说什么", "What the conclusion may claim"),
    (RESEARCHER_X2 + HEAD_X2) / 2,
    312,
    { alpha: q * arrive(t, reframe), size: NOTE }
  );
  recordMark(RESEARCHER_X2 - 55, 560 + DROP2, 110, 140, { alpha: rec, rows: 3 });
  nameText(L("改变和决定", "The change and the decision"), RESEARCHER_X2, NAMES_Y, { alpha: rec });
  link(SCOPE_X - 200, 640 + DROP2, RESEARCHER_X2 + 65, 640 + DROP2, {
    width: WEIGHT,
    alpha: q * arrive(t, change),
    draw: { t, at: change }
  });
  link(HEAD_X2, 456, RESEARCHER_X2 + 40, 552 + DROP2, {
    route: "vhv",
    mid: DECISION_Y,
    color: P.authority,
    width: WEIGHT,
    alpha: q * arrive(t, recorded),
    draw: { t, at: recorded }
  });
}

// picture/film/scenes/f21/c.js
var ids32 = (s, names) => names.map((v) => at(s, v));
var G = chartOf({ x0: 340, x1: 1580, axis: 500, cy: 380, sy: 0.45 });
var GAP = [(G.window[0] + G.window[1]) / 2, G.window[1]];
var MIDX = (GAP[0] + GAP[1]) / 2;
var RING_Y = 390;
var OVER_Y = 330;
var XS = [0.2, 0.5, 0.8].map((k) => GAP[0] + (GAP[1] - GAP[0]) * k);
var TAG_Y = 346;
var BAND_Y = L(582, 556);
var ROW = { vendor: 560, items: 780, gear: 1300, tile: 1530 };
function snapshot(alpha, rings, whole = 0) {
  line(G.x0, G.axis, G.x1, G.axis, { color: P.line, width: WEIGHT, alpha });
  line(G.x0, G.axis, G.x0, G.axis - 170, { color: P.line, width: WEIGHT, alpha });
  trace(G.published(G.x0, GAP[0]), { alpha });
  trace(G.published(GAP[1], G.x1), { alpha });
  trace(G.published(GAP[0], GAP[1]), { alpha: alpha * whole });
  stroke(
    () => {
      for (const x of XS) {
        ctx.moveTo(x, G.axis);
        ctx.lineTo(x, RING_Y + 20);
        ctx.moveTo(x + 20, RING_Y);
        ctx.ellipse(x, RING_Y, 20, 20, 0, 0, Math.PI * 2);
      }
    },
    { color: P.evidence, width: WEIGHT, alpha: rings, dash: [8, 7] }
  );
}
function gapStage2(s, t, q) {
  if (q <= 0) return;
  const [other, none, agent, stops, rest, done] = ids32(s, [
    "other",
    "nodelivery",
    "agent",
    "stops",
    "rest",
    "done"
  ]), lead = q * arrive(t, other), gone = q * arrive(t, none), a = q * arrive(t, agent), halted = q * arrive(t, stops), goesOn = Math.min(rest, done), completed = q * arrive(t, goesOn), ticked = q * arrive(t, Math.max(rest, done));
  illustrative(lead);
  snapshot(lead, gone, 1 - gone);
  extensionTag(G.x1, TAG_Y, lead);
  line(GAP[0], BAND_Y, GAP[1], BAND_Y, { color: P.ink, width: WEIGHT, alpha: lead });
  nameText(L("另一部分日期", "Other dates"), GAP[1] + 36, BAND_Y, { align: "left", alpha: lead });
  nameText(L("没有存下当时的交付", "No delivery from that time"), MIDX, OVER_Y - 16, {
    alpha: gone
  });
  agentMark(380, 700, { alpha: a });
  nameText(L("智能体", "The Agent"), 380, 648, { alpha: a });
  link(414, 700, GAP[0] - 34, 700, {
    width: WEIGHT,
    alpha: Math.min(a, halted),
    draw: { t, at: stops }
  });
  stopMark(GAP[0], 700, 22, { alpha: halted });
  nameText(L("在那里停下", "Stopped there"), GAP[0], 648, { alpha: halted });
  link(GAP[1] + 12, 700, 1560, 700, { width: WEIGHT, alpha: completed, draw: { t, at: goesOn } });
  stroke(
    () => {
      for (const x of [600, 1320]) {
        ctx.moveTo(x - 13, 700);
        ctx.lineTo(x - 3.12, 709.88);
        ctx.lineTo(x + 14.3, 689.08);
      }
    },
    { color: P.evidence, width: WEIGHT, alpha: ticked }
  );
  nameText(L("其余的比对照常完成", "Completed the rest"), 1320, 648, { alpha: completed });
}
function nextStage(s, t, q) {
  if (q <= 0) return;
  const [unknown, validity, vendor, snap, history, recheck, admission] = ids32(s, [
    "unknown",
    "validity",
    "vendor",
    "snap",
    "history",
    "recheck",
    "admission-2"
  ]), lead = q * arrive(t, unknown), unproved = q * arrive(t, validity), on = (v) => q * arrive(t, v), hop = (x1, x2, a, b) => link(x1, 700, x2, 700, {
    width: WEIGHT,
    alpha: on(Math.max(a, b)),
    draw: { t, at: Math.max(a, b) }
  });
  const rowVendor = L(ROW.vendor, 620), rowItems = L(ROW.items, 820);
  illustrative(lead);
  snapshot(lead, lead);
  extensionTag(G.x1, TAG_Y, lead);
  nameText(L("可得时间不明", "Availability is unknown"), MIDX, OVER_Y, { alpha: lead });
  line(GAP[0], BAND_Y, GAP[1], BAND_Y, { color: P.unknown, width: WEIGHT, alpha: unproved });
  nameText(L("当时的有效性", "Point-in-time validity"), MIDX, L(608, 600), {
    color: P.unknown,
    alpha: unproved
  });
  const first = L("更正前的快照", "The earlier snapshot"), second = L("更正记录", "Correction history"), reach = rowItems + 68 + Math.max(measure(first, LABEL), measure(second, LABEL)) + 24, top = L(672, 662), bottom = 752, way = (x1, y1, x2, y2, mid, a, b, end = true) => link(x1, y1, x2, y2, {
    route: "hvh",
    mid,
    width: WEIGHT,
    alpha: on(Math.max(a, b)),
    draw: { t, at: Math.max(a, b) },
    end
  });
  documentMark(rowVendor - 28, 665, 56, 70, { alpha: on(vendor), rows: 2 });
  nameText(L("供应商", "The vendor"), rowVendor, 786, { alpha: on(vendor) });
  documentMark(rowItems, top - 30, 48, 60, { alpha: on(snap), rows: 2 });
  nameText(first, rowItems + 68, top, { align: "left", alpha: on(snap) });
  recordMark(rowItems, bottom - 30, 48, 60, { alpha: on(history) });
  nameText(second, rowItems + 68, bottom, { align: "left", alpha: on(history) });
  gearMark(ROW.gear, 700, 28, { alpha: on(recheck) });
  nameText(L("重新核对可得时间", "Recheck availability"), ROW.gear, 786, { alpha: on(recheck) });
  tile(L("用途准入", "Use admission"), ROW.tile, 700, 260, on(admission), { edge: P.authority });
  const fork = rowVendor + 36, into = rowItems - 16;
  way(fork, 700, into, top, (fork + into) / 2, vendor, snap);
  way(fork, 700, into, bottom, (fork + into) / 2, vendor, history);
  way(reach, top, ROW.gear - 50, 700, (reach + ROW.gear - 50) / 2, snap, recheck);
  way(reach, bottom, ROW.gear - 50, 700, (reach + ROW.gear - 50) / 2, history, recheck, false);
  hop(ROW.gear + 42, ROW.tile - 138, recheck, admission);
}
function exploreStage2(s, t, q) {
  if (q <= 0) return;
  const [limit, explore] = ids32(s, ["limit", "explore"]), lead = q * arrive(t, Math.min(limit, explore)), turn = clamp((voiceTime(t) - voiceTime(arriveAt(explore))) / 3) * (Math.PI / 2);
  illustrative(lead);
  snapshot(lead, lead);
  extensionTag(G.x1, TAG_Y, lead);
  nameText(L("可得时间不明", "Availability is unknown"), MIDX, OVER_Y, { alpha: lead });
  boundaryFrame(800, 572, 1120, 740, { alpha: q * arrive(t, limit) });
  nameText(L("在这个限度内", "Within that limit"), 960, 608, { alpha: q * arrive(t, limit) });
  gearMark(960, 685, 30, { alpha: q * arrive(t, explore), turn });
  nameText(L("经过授权的探索性分析", "Authorized exploratory analysis"), 960, 776, {
    alpha: q * arrive(t, explore)
  });
}

// picture/film/scenes/f21/scene.js
scenes["21"] = function(s, t) {
  const [values, scope, other, unknown, limit, explore] = [
    "values",
    "scope",
    "other",
    "unknown",
    "limit",
    "explore"
  ].map((v) => at(s, v)), last = Math.min(limit, explore);
  firstStage2(s, t, stageOut(t, values));
  dutyStage2(s, t, stageIn(t, values) * stageOut(t, scope));
  scopeStage2(s, t, stageIn(t, scope) * stageOut(t, other));
  gapStage2(s, t, stageIn(t, other) * stageOut(t, unknown));
  nextStage(s, t, stageIn(t, unknown) * stageOut(t, last));
  exploreStage2(s, t, stageIn(t, last));
};

// picture/film/scenes/f22/a.js
var ids33 = (s, names) => names.map((v) => at(s, v));
var widest15 = (v, size = LABEL) => Math.max(...[v].flat().map((x) => measure(x, size)));
var bracket = (x1, x2, y, o) => {
  line(x1, y, x2, y, o);
  line(x1, y - 12, x1, y + 12, o);
  line(x2, y - 12, x2, y + 12, o);
};
var DOC = { x: 960, y: 380, w: 120, h: 125 };
var BAR_Y = [600, 680];
var ITEM_X2 = L(
  [
    [570, 830, 1090, 1350],
    [700, 960, 1220]
  ],
  [
    [420, 780, 1140, 1500],
    [600, 960, 1320]
  ]
);
var WAY_X2 = (ITEM_X2[0][2] + ITEM_X2[0][3]) / 2;
var at7 = (k) => k < 4 ? [ITEM_X2[0][k], BAR_Y[0]] : [ITEM_X2[1][k - 4], BAR_Y[1]];
function claimStage(s, t, q) {
  if (q <= 0) return;
  const [claim, ...asked] = ids33(s, [
    "claim",
    "claimed",
    "subject",
    "when",
    "whom",
    "method",
    "covered",
    "unproved"
  ]), lead = q * arrive(t, claim), title = L("每个完成的说法", "Every completion claim"), names = L(
    ["说的是什么", "对象和版本", "何时", "由谁", "用什么方法", "覆盖了什么", "什么没有证明"],
    [
      "What is claimed",
      "Subject and version",
      "Verified when",
      "By whom",
      "By what method",
      "Covering what",
      "Leaving what unproved"
    ]
  );
  documentMark(DOC.x - DOC.w / 2, DOC.y, DOC.w, DOC.h, { alpha: lead, rows: 4 });
  force("must", DOC.x - widest15(title) / 2 - 24, DOC.y + DOC.h + 40, 32, lead);
  nameText(title, DOC.x, DOC.y + DOC.h + 40, { alpha: lead });
  const answer = cue(s, "都必须回答", "must answer"), spine = q * arrive(t, answer), side = DOC.x + DOC.w / 2 + 4;
  link(side, DOC.y + DOC.h / 2, WAY_X2, BAR_Y[0], {
    route: "hv",
    width: WEIGHT,
    alpha: spine,
    draw: { t, at: answer },
    end: false
  });
  line(ITEM_X2[0][0], BAR_Y[0], ITEM_X2[0][3], BAR_Y[0], {
    color: P.line,
    width: WEIGHT,
    alpha: spine
  });
  line(ITEM_X2[1][1], BAR_Y[0], ITEM_X2[1][1], BAR_Y[1], {
    color: P.line,
    width: WEIGHT,
    alpha: spine
  });
  line(ITEM_X2[1][0], BAR_Y[1], ITEM_X2[1][2], BAR_Y[1], {
    color: P.line,
    width: WEIGHT,
    alpha: spine
  });
  names.forEach((name, k) => {
    const a = q * arrive(t, asked[k]), [x, y] = at7(k);
    link(x, y, x, y + 10, { width: WEIGHT, alpha: a, end: false });
    nameText(name, x, y + 40, {
      alpha: a * listLevel(t, asked, k),
      set: "questions",
      color: k === 6 ? P.unknown : P.ink,
      size: L(LABEL, NOTE)
    });
  });
}
var D = chartOf({ x0: 340, x1: 1580, axis: 440, cy: 320, sy: 0.45 });
var GAP2 = [(D.window[0] + D.window[1]) / 2, D.window[1]];
var MIDX2 = (GAP2[0] + GAP2[1]) / 2;
function narrowStage(s, t, q) {
  if (q <= 0) return;
  const [short, narrow, inflate] = ids33(s, ["short", "narrow", "inflate"]), lead = q * arrive(t, short), n = q * arrive(t, narrow), w = q * arrive(t, inflate), rule = L("必须收窄说法", "The claim must be narrowed");
  illustrative(lead);
  line(D.x0, D.axis, D.x1, D.axis, { color: P.line, width: WEIGHT, alpha: lead });
  trace(D.published(D.x0, GAP2[0]), { alpha: lead });
  trace(D.published(GAP2[1], D.x1), { alpha: lead });
  extensionTag(D.x1, 286, lead);
  line(GAP2[0], 484, GAP2[1], 484, { color: P.unknown, width: WEIGHT, alpha: lead });
  nameText(L("证据不够", "Evidence is missing"), MIDX2, 526, { color: P.unknown, alpha: lead });
  bracket(D.x0, D.x1, 596, { color: P.muted, width: WEIGHT, alpha: w });
  refusedName(L("抬高措辞", "The wording inflated"), MIDX2, 640, { alpha: w });
  bracket(D.x0, GAP2[0] - 12, 720, { color: P.ink, width: WEIGHT, alpha: n });
  bracket(GAP2[1] + 12, D.x1, 720, { color: P.ink, width: WEIGHT, alpha: n });
  force("must", MIDX2 - widest15(rule) / 2 - 24, 774, 32, n);
  nameText(rule, MIDX2, 774, { alpha: n });
}

// picture/film/scenes/f22/b.js
var ids34 = (s, names) => names.map((v) => at(s, v));
var RAIL_Y = 610;
var CARD_X3 = L(820, 770);
var CARD_Y = L(380, 420);
var UNSAID_AT = [4.3, 5, 5.7, 8.3, 6.4];
var X = (i) => 960 + (i - 4) * L(164, 196);
var STATES = L(
  [
    ["未界定"],
    ["已计划"],
    ["执行中"],
    ["受阻"],
    ["等待核验"],
    ["已核验"],
    ["已验收"],
    ["已发布"],
    ["已生效或在使用"]
  ],
  [
    ["Unframed"],
    ["Planned"],
    ["Executing"],
    ["Blocked"],
    ["Awaiting verification"],
    ["Verified"],
    ["Accepted"],
    ["Published"],
    ["Effective", "or in use"]
  ]
);
var ring2 = (x, alpha) => stroke(() => ctx.ellipse(x, RAIL_Y, 14, 14, 0, 0, Math.PI * 2), {
  color: P.ink,
  width: WEIGHT,
  alpha
});
function ladderStage(s, t, q) {
  if (q <= 0) return;
  const [rerun, awaiting, verified, published, used] = ids34(s, [
    "rerun",
    "awaiting",
    "verified",
    "published",
    "used"
  ]), said = { 4: awaiting, 5: verified, 7: published, 8: used }, unsaid = [0, 1, 2, 3, 6], lead = q * arrive(t, rerun);
  illustrative(lead);
  line(X(0) - 40, RAIL_Y, X(8) + 40, RAIL_Y, { color: P.line, width: WEIGHT, alpha: lead });
  STATES.forEach((name, i) => {
    const a = q * (i in said ? arrive(t, said[i]) : later(t, rerun, L(0.3 * (unsaid.indexOf(i) + 1), UNSAID_AT[unsaid.indexOf(i)])));
    ring2(X(i), a);
    nameText(name, X(i), RAIL_Y + 36, { alpha: a, size: NOTE, set: "states", valign: "top" });
  });
  const m = q * arrive(t, rerun), tied = q * arrive(t, awaiting);
  backtestCard(CARD_X3, CARD_Y, 240, 130, { alpha: m, name: 0, rise: 60 });
  extensionTag(CARD_X3 + 240, CARD_Y - 24, m);
  nameText(L("重新运行的结果", "The rerun’s result"), CARD_X3 + 120, CARD_Y - 92, { alpha: m });
  dot(X(4), RAIL_Y, 6, { color: P.ink, alpha: tied });
  link(CARD_X3 + 40, CARD_Y + 134, X(4), RAIL_Y - 18, {
    route: "vhv",
    width: WEIGHT,
    alpha: tied,
    draw: { t, at: awaiting }
  });
  link(X(5), RAIL_Y - 18, X(7) - 18, RAIL_Y - 18, {
    route: "vhv",
    mid: RAIL_Y - 70,
    width: WEIGHT,
    alpha: q * arrive(t, published),
    draw: { t, at: published }
  });
  cross((X(5) + X(6)) / 2, RAIL_Y - 70, 26, {
    alpha: q * later(t, published, 0.45),
    width: WEIGHT
  });
  link(X(7) + 18, RAIL_Y - 18, X(8), RAIL_Y - 18, {
    route: "vhv",
    mid: RAIL_Y - 46,
    width: WEIGHT,
    alpha: q * arrive(t, used),
    draw: { t, at: used }
  });
  cross((X(7) + 18 + X(8)) / 2, RAIL_Y - 46, 26, { alpha: q * later(t, used, 0.1), width: WEIGHT });
}

// picture/film/scenes/f22/c.js
var ids35 = (s, names) => names.map((v) => at(s, v));
var COL_X = L([790, 1130], [735, 1185]);
var ROW_TOP3 = [380, 616];
var PAGE2 = { w: 90, h: 128 };
var TRUNK = { x: 960, bar: 356, low: ROW_TOP3[1] + PAGE2.h / 2 };
var at4 = (i) => [COL_X[i % 2], ROW_TOP3[Math.floor(i / 2)]];
var ROWS4 = [9, 8, 3, 3];
var PAGE_NAMES2 = L(
  [
    ["九种状态"],
    ["八种观察", "各自的限度"],
    ["交付前必须", "讲明的三件事"],
    ["完成报告和交接", "要写的内容"]
  ],
  [
    ["What each of nine", "states permits"],
    ["What each of eight observations", "does not establish"],
    ["The three things to identify", "before handover"],
    ["What a completion report", "and a handoff must contain"]
  ]
);
function pagesStage(s, t, q) {
  if (q <= 0) return;
  const [page, ...lists] = ids35(s, ["page", "nine", "eight", "three", "report"]), [guidelines] = ids35(s, ["in-guidelines"]), p = q * arrive(t, page);
  tile(L("执行与交付", "Execution and Delivery"), 960, 300, 384, p, {
    edge: P.authority,
    h: 72,
    set: "pages"
  });
  link(TRUNK.x, 338, TRUNK.x, TRUNK.bar, {
    width: WEIGHT,
    alpha: p,
    draw: { t, at: page },
    end: false
  });
  line(COL_X[0], TRUNK.bar, COL_X[1], TRUNK.bar, { color: P.line, width: WEIGHT, alpha: p });
  line(TRUNK.x, TRUNK.bar, TRUNK.x, TRUNK.low, { color: P.line, width: WEIGHT, alpha: p });
  PAGE_NAMES2.forEach((name, i) => {
    const a = q * arrive(t, lists[i]), [cx, y] = at4(i), x = cx - PAGE2.w / 2;
    if (i < 2)
      line(cx, TRUNK.bar, cx, y - 4, { color: P.line, width: WEIGHT, alpha: Math.min(a, p) });
    else
      line(TRUNK.x, TRUNK.low, i % 2 ? x - 4 : x + PAGE2.w + 4, TRUNK.low, {
        color: P.line,
        width: WEIGHT,
        alpha: Math.min(a, p)
      });
    documentMark(x, y, PAGE2.w, PAGE2.h, { alpha: a, rows: 0 });
    for (let k = 0; k < ROWS4[i]; k++) {
      const ry = y + 26 + k * 82 / ROWS4[i];
      line(x + 16, ry, x + (k % 2 ? 54 : 72), ry, { color: P.ink, width: WEIGHT, alpha: a });
    }
    const lines = wrapName(name, Infinity, NOTE), whole = lines.join(L("", " ")), step = labelSize(NOTE) * 1.3;
    lines.forEach(
      (v, k) => text(v, cx, y + PAGE2.h + 36 + k * step, NOTE, {
        align: "center",
        alpha: a,
        whole,
        set: "lists"
      })
    );
  });
  for (const i of [2, 3])
    beats(
      t,
      at4(i)[0],
      at4(i)[1] + PAGE2.h / 2,
      70,
      [Math.max(guidelines, arriveAt(lists[i]) + 0.4)],
      { alpha: q * arrive(t, lists[i]) }
    );
}
function grantsStage(s, t, q) {
  if (q <= 0) return;
  const [grants, decisions] = ids35(s, ["grants", "decisions"]), lead = q * arrive(t, grants), d = q * arrive(t, decisions);
  check(960, 410, 44, { alpha: lead, draw: { t, at: grants }, width: WEIGHT });
  nameText(L("通过检查", "Passing checks"), 960, 336, { alpha: lead });
  link(960, 436, 960, 650, { width: WEIGHT, alpha: lead, draw: { t, at: grants } });
  cross(960, 549, 26, { alpha: q * later(t, decisions, 0.45), width: WEIGHT });
  tile(L("验收、准入或发布的决定", "Acceptance, admission or release"), 960, 690, 520, d, {
    edge: P.authority
  });
}

// picture/film/scenes/f22/scene.js
scenes["22"] = function(s, t) {
  const [short, rerun, page, grants] = ["short", "rerun", "page", "grants"].map((v) => at(s, v));
  claimStage(s, t, stageOut(t, short));
  narrowStage(s, t, stageIn(t, short) * stageOut(t, rerun));
  ladderStage(s, t, stageIn(t, rerun) * stageOut(t, page));
  pagesStage(s, t, stageIn(t, page) * stageOut(t, grants));
  grantsStage(s, t, stageIn(t, grants));
};

// picture/film/scenes/f23/scene.js
var ids36 = (s, names) => names.map((v) => at(s, v));
var soon2 = (s, own, floor, lead = 1.3) => {
  const from = Math.max(floor, own - lead);
  return s.words.find((w) => w.start >= from - 1e-6)?.start ?? own;
};
var ASK = { x: 960, card: 220, w: 560, h: 240, person: 696 };
function askStage(s, t, q) {
  if (q <= 0) return;
  const [rerun, awaiting, researcher, deliveries, notArchived, revision, notDetected] = ids36(s, [
    "rerun",
    "awaiting",
    "researcher",
    "deliveries",
    "not-archived",
    "revision",
    "not-detected"
  ]), lead = q * Math.max(opens(t, s), arrive(t, rerun));
  illustrative(lead);
  backtestCard(ASK.x - ASK.w / 2, ASK.card, ASK.w, ASK.h, { alpha: lead, name: 0, rise: 150 });
  nameText(L("重新运行的回测", "The rerun"), ASK.x, ASK.card + ASK.h + 32, {
    alpha: q * arrive(t, rerun)
  });
  const state = q * arrive(t, awaiting);
  link(ASK.x, ASK.card + ASK.h + 60, ASK.x, ASK.card + ASK.h + 84, {
    width: WEIGHT,
    alpha: state,
    draw: { t, at: awaiting },
    end: false
  });
  tile(L("等待核验", "Awaiting verification"), ASK.x, ASK.card + ASK.h + 116, 360, state, {
    edge: P.unknown,
    set: "state"
  });
  const r = q * arrive(t, researcher);
  personMark(ASK.x, ASK.person, { alpha: r });
  nameText(L("研究员", "The researcher"), ASK.x, ASK.person + 64, { alpha: r });
  [
    [
      deliveries,
      notArchived,
      L("那段时间的交付", "The deliveries of that period"),
      L("没有存档", "were not archived")
    ],
    [
      revision,
      notDetected,
      L("供应商的修订", "The vendor’s revision"),
      L("没有被及时发现", "was not detected in time")
    ]
  ].forEach(([name, note, v, n], i) => {
    const side = i ? 1 : -1, y = ASK.person, align = i ? "left" : "right", a = q * arrive(t, name);
    link(ASK.x + side * 36, y, ASK.x + side * 174, y, {
      width: WEIGHT,
      alpha: a,
      draw: { t, at: name },
      end: false
    });
    neededRing(ASK.x + side * 200, y, { alpha: a });
    nameText(v, ASK.x + side * 244, y - 18, { align, alpha: a, set: "asked" });
    nameText(n, ASK.x + side * 244, y + 22, {
      align,
      alpha: q * arrive(t, note),
      size: NOTE,
      color: P.muted
    });
  });
  extensionTag(L(1400, 1580), ASK.person - 76, q * arrive(t, deliveries));
}
var WHY = { bar: 300, left: L(500, 480), right: 1440, fy: L(680, 710), gap: 480, name: 594 };
function explainStage(s, t, q) {
  if (q <= 0) return;
  const [failure, explain, directCause, systemGap, changed, missed, noArchive, noCheck] = ids36(s, [
    "failure",
    "explain",
    "direct-cause",
    "system-gap",
    "changed",
    "missed",
    "no-archive",
    "no-check"
  ]), [preserve, inGuidelines] = en ? [explain, null] : ids36(s, ["preserve", "in-guidelines"]), lead = q * arrive(t, failure), w = L(620, 420), h = L(64, 136), fl = 960 - w / 2, fr = 960 + w / 2;
  box2(fl, WHY.fy - h / 2, w, h, {
    fill: P.row,
    stroke: P.unknown,
    width: WEIGHT,
    alpha: lead,
    radius: 8
  });
  builtNote(
    t,
    s,
    [
      "failure",
      L(
        ["事故、", "异常、", "延迟、", "质量问题", "或反复的争议"],
        ["An incident, ", "anomaly, ", "delay, ", "quality problem ", "or recurring dispute"]
      )
    ],
    960,
    WHY.fy,
    // Each part joins on its own words in both editions (035t: the English lines joined whole on their first words, so
    // "anomaly," stood 0.44 s and "quality problem" 0.40 s before them).
    {
      align: "center",
      centred: L(false, true),
      wholeLines: false,
      valign: "middle",
      width: L(Infinity, 380),
      size: LABEL,
      alpha: q
    }
  );
  link(960, WHY.fy - h / 2, 960, WHY.bar, {
    width: WEIGHT,
    alpha: lead,
    draw: { t, at: failure },
    end: false
  });
  line(WHY.left, WHY.bar, WHY.right, WHY.bar, { color: P.line, width: WEIGHT, alpha: lead });
  const must = q * arrive(t, explain), mustName = L("必须既讲", "Must be explained"), my = WHY.fy + L(h / 2 + 28, 40), mx = fr + 54;
  force("must", mx - 24, my, 36, must);
  nameText(mustName, mx, my, { align: "left", alpha: must, size: NOTE });
  const a = q * arrive(t, directCause), b = q * arrive(t, systemGap);
  link(WHY.left, WHY.bar, WHY.left, WHY.bar + 26, {
    width: WEIGHT,
    alpha: a,
    draw: { t, at: directCause },
    end: false
  });
  nameText(L("直接原因", "The direct cause"), WHY.left, WHY.bar + 56, { alpha: a, set: "lanes" });
  link(WHY.right, WHY.bar, WHY.right, WHY.bar + 26, {
    width: WEIGHT,
    alpha: b,
    draw: { t, at: systemGap },
    end: false
  });
  nameText(L("现有体系", "The existing system"), WHY.right, WHY.bar + 56, {
    alpha: b,
    set: "lanes"
  });
  builtLabel(
    t,
    L(["没能及时防止或发现"], ["did not prevent", "or detect it in time"]),
    [systemGap, ...en ? [saidAt(s, "system-gap", "or detect it in time")] : []],
    WHY.right,
    WHY.bar + L(96, 110),
    { alpha: q, size: NOTE, color: P.muted }
  );
  const c = q * arrive(t, changed);
  illustrative(c);
  link(WHY.left, WHY.bar + 88, WHY.left, WHY.bar + 110, {
    width: WEIGHT,
    alpha: c,
    draw: { t, at: changed },
    end: false
  });
  tableMark(WHY.left - 60, WHY.bar + 114, 120, 84, { alpha: c });
  line(WHY.left - 48, WHY.bar + 156, WHY.left + 48, WHY.bar + 156, {
    color: P.unknown,
    width: WEIGHT,
    alpha: q * later(t, changed, 0.6)
  });
  nameText(
    L("供应商改动了历史数值", ["The vendor’s change", "to historical values"]),
    WHY.left,
    WHY.bar + L(238, 246),
    { alpha: c }
  );
  const mAt = soon2(s, missed, changed, 1.4), m = q * arrive(t, mAt), d = q * arrive(t, noArchive), r = q * later(t, noArchive, 0.7), k = q * arrive(t, noCheck), xs = [L(1262, 1185), 1440, 1590];
  link(WHY.right, WHY.bar + L(132, 154), WHY.right, WHY.gap, {
    width: WEIGHT,
    alpha: m,
    draw: { t, at: mAt },
    end: false
  });
  line(xs[0], WHY.gap, xs[2], WHY.gap, { color: P.line, width: WEIGHT, alpha: m });
  line(xs[0], WHY.gap, xs[0], WHY.gap + 22, { color: P.line, width: WEIGHT, alpha: d });
  documentMark(xs[0] - 38, WHY.gap + 32, 52, 66, { alpha: d, rows: 2 });
  documentMark(xs[0] - 14, WHY.gap + 24, 52, 66, { alpha: d, rows: 2 });
  nameText(L("那段时间的交付", "That period’s deliveries"), xs[0], WHY.name, {
    alpha: d,
    valign: "top"
  });
  line(xs[1], WHY.gap, xs[1], WHY.gap + 30, { color: P.line, width: WEIGHT, alpha: r });
  neededRing(xs[1], WHY.gap + 56, { alpha: r });
  nameText(L("存档", "Archive"), xs[1], WHY.name, { alpha: r, valign: "top" });
  line(xs[2], WHY.gap, xs[2], WHY.gap + 30, { color: P.line, width: WEIGHT, alpha: k });
  neededRing(xs[2], WHY.gap + 56, { alpha: k });
  nameText(L("检查", "Check"), xs[2], WHY.name, { alpha: k, valign: "top" });
  extensionTag(1290, WHY.gap - 40, d);
  nameText(L("历史数值被改动时提示", "flagged a change to history"), xs[2], WHY.name + L(56, 72), {
    valign: "top",
    alpha: q * later(t, noCheck, 0.5),
    size: NOTE,
    color: P.muted
  });
  const pv = q * arrive(t, preserve), gd = q * (en ? completes(t, explain, 0.25) : arrive(t, inGuidelines)), pr = fl - 30, guide = L("见原文", "Analysis and Decisions");
  nameText(
    L("保留症状、复现和复查的要求", "What to preserve, reproduce and recheck"),
    pr,
    WHY.fy - 6,
    { align: "right", valign: "bottom", alpha: pv, size: NOTE, color: P.muted }
  );
  documentMark(pr - measure(guide, NOTE) - 46, WHY.fy + 10, 30, 40, { alpha: gd, rows: 2 });
  nameText(guide, pr, WHY.fy + 30, { align: "right", alpha: gd, size: NOTE });
}
var BAND = { x: 670, w: 500, h: 92, y: [330, 436, 542] };
function layersStage(s, t, q) {
  if (q <= 0) return;
  const [layers, firstTwo, systemic, prevent2, must, lightest, existing, created] = ids36(s, [
    "three-layers",
    "first-two",
    "systemic",
    "prevent-2",
    "must",
    "lightest",
    "existing",
    "new"
  ]), bands = ids36(s, ["contain", "repair", "prevent"]), right = BAND.x + BAND.w, foot = BAND.y[2] + BAND.h;
  [
    L("控制影响", "Containment"),
    L("直接修复", "Direct repair"),
    L("防止复发", "Prevention of recurrence")
  ].forEach((name, i) => {
    const a = q * arrive(t, bands[i]);
    tile(name, BAND.x + BAND.w / 2, BAND.y[i] + BAND.h / 2, BAND.w, a * listLevel(t, bands, i), {
      edge: i === 2 ? P.ink : P.line,
      h: BAND.h,
      set: "layers"
    });
  });
  const should = q * arrive(t, layers);
  force("should", BAND.x - 30, (BAND.y[0] + foot) / 2, foot - BAND.y[0], should);
  nameText(L("应当分三层", "Should be distinct layers"), BAND.x + BAND.w / 2, BAND.y[0] - 30, {
    alpha: should,
    size: NOTE,
    color: P.muted
  });
  const two = q * arrive(t, firstTwo), sys = q * arrive(t, systemic), bx = right + 24, low = BAND.y[1] + BAND.h - 10, sx = 1250, sy = foot + L(56, 50);
  line(bx, BAND.y[0] + 10, bx, low, { color: P.line, width: WEIGHT, alpha: two });
  nameText(L("只做前两层", "The first two alone"), L(bx + 26, sx + 100), BAND.y[0] + L(4, -30), {
    align: L("left", "right"),
    alpha: two,
    size: NOTE
  });
  link(bx, low, sx, sy - 34, { route: "hv", width: WEIGHT, alpha: sys, draw: { t, at: systemic } });
  cross(sx, sy - 90, 22, { alpha: q * later(t, systemic, 0.4), width: WEIGHT });
  tile(L("系统性的修复", "Systemic fix"), sx, sy, 200, sys, { edge: P.ink, set: "fix" });
  const p = q * arrive(t, prevent2), light = q * arrive(t, lightest), mustA = q * arrive(t, must), lightName = L("足以应对风险的最轻措施", ["The lightest measure", "sufficient for the risk"]), px = BAND.x + 30;
  link(px, foot, px + 16, sy, {
    route: "vh",
    width: WEIGHT,
    alpha: p,
    draw: { t, at: prevent2 },
    end: false
  });
  force("must", px + 24, sy, L(36, 72), mustA);
  nameText(lightName, px + 48, sy, { align: "left", alpha: light });
  const e = q * arrive(t, existing), n = q * arrive(t, created), ry = sy + L(100, 96);
  if (L(true, false)) {
    force("must", 576, ry, 36, e);
    tile("先改进或链接现有的资产", 770, ry, 340, e, { edge: P.ink, set: "assets" });
    link(944, ry, 1010, ry, { width: WEIGHT, alpha: n, draw: { t, at: created } });
    tile("再考虑新建", 1150, ry, 260, n, { set: "assets" });
  } else {
    const parts = [
      "An existing asset must be improved ",
      "or linked ",
      "before another is created"
    ], wide = Math.max(measure(parts[0], NOTE), measure(parts[1] + parts[2], NOTE)) + 2, cx = 900, left = cx - (wide + 60) / 2;
    force("must", left - 24, ry, 36, e);
    box2(left, ry - 48, wide + 60, 96, {
      fill: P.row,
      stroke: P.ink,
      width: WEIGHT,
      alpha: e,
      radius: 8
    });
    builtNote(
      t,
      s,
      [
        ["existing", parts.slice(0, 2)],
        ["new", parts.slice(2)]
      ],
      cx,
      ry,
      { centred: true, wholeLines: false, valign: "middle", width: wide, alpha: q, set: "assets" }
    );
  }
}
var FLOW_Y = 520;
function measureStage(s, t, q) {
  if (q <= 0) return;
  const [measure2, ingestion, snapshot2, availability, changedValues, flag, owner, review] = ids36(s, [
    "measure",
    "ingestion",
    "snapshot",
    "availability",
    "changed-values",
    "flag",
    "owner",
    "review"
  ]), lead = q * arrive(t, measure2);
  illustrative(lead);
  gearMark(960, FLOW_Y, 50, { alpha: lead });
  nameText(L("研究员选的措施", "The researcher’s measure"), 960, FLOW_Y - 96, { alpha: lead });
  extensionTag(L(1150, 1040), FLOW_Y - 139, lead);
  const ing = q * arrive(t, ingestion);
  link(500, FLOW_Y, 904, FLOW_Y, {
    width: WEIGHT,
    alpha: ing,
    draw: { t, at: ingestion },
    end: false
  });
  link(1016, FLOW_Y, 1500, FLOW_Y, { width: WEIGHT, alpha: ing, draw: { t, at: ingestion } });
  nameText(
    L(["研究部现有的", "数据接入流程"], ["The research team’s", "existing ingestion"]),
    420,
    FLOW_Y - 96 + labelSize(LABEL) / 2,
    {
      align: "left",
      valign: "bottom",
      alpha: q * arrive(t, cue(s, "研究部现有的数据接入流程", "the research team’s existing ingestion"))
    }
  );
  [L(1170, 1110), L(1250, 1190)].forEach(
    (x, i) => documentMark(x - 26, FLOW_Y - 34, 52, 68, {
      alpha: q * later(t, ingestion, 0.3 + 0.25 * i),
      rows: 2
    })
  );
  const k = q * arrive(t, snapshot2), av = q * arrive(t, availability), sx = L(820, 760);
  link(sx, FLOW_Y + 4, sx, FLOW_Y + 56, {
    width: WEIGHT,
    alpha: k,
    draw: { t, at: snapshot2 },
    end: false
  });
  recordMark(sx - 48, FLOW_Y + 60, 96, 110, { alpha: k });
  nameText(L("快照", "Snapshot"), sx, FLOW_Y + 212, { alpha: k });
  if (L(true, false))
    nameText(L("可得时间", ""), sx, FLOW_Y + 252, { alpha: av, color: P.evidence });
  else {
    line(sx - 80, FLOW_Y + 120, sx - 80, FLOW_Y + 160, {
      color: P.evidence,
      width: WEIGHT,
      alpha: av
    });
    nameText(L("", "Availability time"), sx - 104, FLOW_Y + 140, {
      align: "right",
      alpha: av,
      color: P.evidence
    });
  }
  const chAt = L(changedValues, soon2(s, changedValues, availability, 1.55)), ch = q * arrive(t, chAt), f = q * arrive(t, en ? Math.min(flag, changedValues - 1.4) : flag), cx = 1240;
  tableMark(cx - 60, FLOW_Y - 154, 120, 84, { alpha: ch });
  line(cx - 48, FLOW_Y - 112, cx + 48, FLOW_Y - 112, {
    color: P.unknown,
    width: WEIGHT,
    alpha: ch
  });
  nameText(L("历史数值一旦被改动", "Any change to historical values"), cx, FLOW_Y - 200, {
    alpha: ch,
    size: NOTE
  });
  link(cx, FLOW_Y - 4, cx, FLOW_Y - 62, {
    width: WEIGHT,
    alpha: ch,
    draw: { t, at: chAt },
    end: false
  });
  line(cx + 80, FLOW_Y - 158, cx + 80, FLOW_Y - 94, { color: P.unknown, width: WEIGHT, alpha: f });
  box2(cx + 80, FLOW_Y - 158, 40, 26, { fill: P.unknown, alpha: f, radius: 2 });
  nameText(L("就提示", "Flags"), cx + 140, FLOW_Y - 144, {
    align: "left",
    alpha: f,
    color: P.unknown
  });
  const o = q * arrive(t, owner), r = q * arrive(t, review);
  link(960, FLOW_Y + 70, 960, FLOW_Y + 110, {
    width: WEIGHT,
    alpha: o,
    draw: { t, at: owner },
    end: false
  });
  personMark(960, FLOW_Y + 146, { alpha: o });
  nameText(L("负责人", "An owner"), 960, FLOW_Y + 212, { alpha: o });
  line(380, FLOW_Y + 256, 620, FLOW_Y + 256, { color: P.line, width: WEIGHT, alpha: r });
  line(500, FLOW_Y + 238, 500, FLOW_Y + 274, { color: P.ink, width: WEIGHT, alpha: r });
  nameText(L("复查的日期", "A review date"), 500, FLOW_Y + 210, { alpha: r });
}
scenes["23"] = function(s, t) {
  const [failure, contain, measure2] = ids36(s, ["failure", "contain", "measure"]);
  askStage(s, t, stageOut(t, failure));
  explainStage(s, t, stageIn(t, failure) * stageOut(t, contain));
  layersStage(s, t, stageIn(t, contain) * stageOut(t, measure2));
  measureStage(s, t, stageIn(t, measure2));
};

// picture/film/scenes/f24/stage.js
var ids37 = (s, names) => names.map((v) => at(s, v));

// picture/film/scenes/f24/proposal.js
function proposalStage2(s, t, q) {
  if (q <= 0) return;
  const [someone, every, rule, anomaly, trend, mustCheck, remedy] = ids37(s, [
    "someone",
    "archive-every",
    "dept-rule",
    "anomaly",
    "trend",
    "must-check",
    "remedy"
  ]), looks = ids37(s, ["pattern", "impact", "direction"]), lead = q * arrive(t, someone), tw = L(380, 460), ty = 530;
  illustrative(lead);
  personMark(960, 390, { alpha: lead });
  nameText(L("有人提议", "Someone proposes"), L(1e3, 960), L(386, 330), {
    align: L("left", "center"),
    alpha: lead
  });
  const e = q * arrive(t, every), ax = L(770, 730), rx = 1190;
  link(960, 436, ax, ty - 40, { route: "vh", width: WEIGHT, alpha: e, draw: { t, at: every } });
  tile(L("每次交付都存档", "The archiving of every delivery"), ax, ty, tw, e, { edge: P.ink });
  const rAt = Math.max(soon3(s, rule, every), ahead(s, "dept-rule", 1.3)), r = q * arrive(t, rAt), placed = L(Math.max(e * placeFor(P.authority), r), r);
  link(ax + tw / 2, ty, rx - 178, ty, { width: WEIGHT, alpha: r, draw: { t, at: rAt } });
  box2(rx - 170, ty - 32, 340, 64, { fill: P.row, alpha: placed, radius: 8 });
  box2(rx - 170, ty - 32, 340, 64, {
    stroke: P.authority,
    width: WEIGHT,
    alpha: placed,
    radius: 8,
    dash: [10, 8]
  });
  nameText(L("部门的规则", "A department rule"), rx, ty, { alpha: r, size: NOTE });
  extensionTag(rx + 170, ty - 66, r);
  const a = q * arrive(t, anomaly), am = q * arrive(t, anomaly - 0.45), ay = 720;
  line(300, ay, 1620, ay, { color: P.line, width: WEIGHT, alpha: am });
  box2(418, ay - 12, 24, 24, { fill: P.unknown, alpha: am, radius: 12 });
  nameText(L("一次异常", "One anomaly"), 430, ay - 40, { alpha: a });
  refusedName(L("当作趋势", "A trend"), 560, ay - 64, {
    align: "left",
    alpha: q * arrive(t, trend),
    size: NOTE
  });
  const m = q * arrive(t, mustCheck), checkName = L("必须先看清", "Must be checked");
  const ry = ay - 74;
  force("must", 1020 - measure(checkName, NOTE) / 2 - 24, ry - 48, 30, m);
  nameText(checkName, 1020, ry - 48, { alpha: m, size: NOTE });
  const pitch = L(120, 132);
  [L("规律", "Pattern"), L("影响", "Impact"), L("走向", "Direction")].forEach((name, i) => {
    const x = 1020 + (i - 1) * pitch, w = q * arrive(t, looks[i]);
    neededRing(x, ry, { alpha: w });
    nameText(name, x, ry + 48, { alpha: q * listArrive(t, looks, i), size: NOTE, set: "looks" });
  });
  const g = q * arrive(t, remedy);
  link(1060 + pitch, ry, 1360, ry, { width: WEIGHT, alpha: g, draw: { t, at: remedy } });
  gearMark(1400, ry, 26, { alpha: g });
  nameText(L("补救的办法", "A remedy"), 1460, ry, { align: "left", alpha: g });
}
var soon3 = (s, own, floor, lead = 1.3) => {
  const from = Math.max(floor, own - lead);
  return s.words.find((w) => w.start >= from - 1e-6)?.start ?? own;
};

// picture/film/scenes/f24/admission.js
function admissionStage(s, t, q) {
  if (q <= 0) return;
  const [kinds, practice, establish, require2] = ids37(s, [
    "kinds",
    "practice",
    "establish",
    "require"
  ]), grounds = ids37(s, ["problem", "risk", "obligation"]), needs = ids37(s, ["trial", "owner", "benefit"]), lead = q * arrive(t, kinds), dx = ADM.away * (1 - glide(t, arriveAt(practice), ADM.away)), gx = ADM.gx + dx;
  builtNote(
    t,
    s,
    [
      "kinds",
      L(
        ["规则、", "模板、", "工具、", "智能体工作流", "或平台机制"],
        ["A rule, ", "template, ", "tool, ", "Agent workflow ", "or platform mechanism"]
      )
    ],
    ADM.kx + dx,
    // The kinds stand under the way, which starts at their left edge (below).
    ADM.y + L(36, 48),
    // In English the kinds take 430 px, where the shared setter keeps the wrapping rule with its break before "or",
    // not inside "Agent workflow" (27 November; the English reading of the 0.35.0 preview, item 5).
    // In both editions the five items join one by one on their own words, as the narration lists them. They stand under
    // the way, which starts at their left edge, so the way and the gate are named by the first item from the stage's
    // first words (the engine's seat check, 0.6 s). Joined whole on 「规则」, the Chinese stage stood still for 3.9 s while
    // they were said (the engine's motion audit, 536.20-540.10 s; the retaken timeline of 27 November). Until 035t
    // (item 7) the English lines joined whole on "A rule" and "or", so "tool," and "Agent workflow" stood 0.66 s and
    // 1.14 s before their words; built item by item at that place, left of the way, the way stood 0.7 s unnamed (the
    // seat check) and the stage leaned up to +205 px (cells), then +101 to +104 for 0.5 s. Under the way, the
    // English stage opens on the way, the gate, the tile and "A rule," and leans +100 px (cells) for 0.2 s until
    // "template," joins (504.15-504.30 s), where the whole first line leaned +40 px (cells) and +99 px (lit pixels) for
    // 1.8 s (504.15-505.95 s).
    { valign: "middle", width: L(ADM.kw, 430), alpha: q, wholeLines: false }
  );
  const p = q * arrive(t, practice);
  link(ADM.kx + dx, ADM.y, gx, ADM.y, { width: WEIGHT, alpha: lead, end: false });
  line(gx, ADM.y - ADM.gate, gx, ADM.y + ADM.gate, { color: P.ink, width: WEIGHT, alpha: lead });
  if (en) {
    link(gx, ADM.y, gx + 40, ADM.y, { width: WEIGHT, alpha: p, end: false });
    box2(gx + 40, ADM.y - 48, ADM.bw, 96, {
      fill: P.row,
      stroke: P.ink,
      width: WEIGHT,
      alpha: p,
      radius: 8
    });
    nameText(["Department", "practice"], gx + 40 + ADM.bw / 2, ADM.y, { alpha: p });
  } else {
    const tileIn = q * arrive(t, clauseStart(practice));
    link(gx, ADM.y, gx + 24, ADM.y, { width: WEIGHT, alpha: tileIn, end: false });
    tile("部门的做法", gx + 24 + ADM.bw / 2, ADM.y, ADM.bw, tileIn, { edge: P.ink });
  }
  const est = q * arrive(t, establish);
  force("must", ADM.bar, GROUND_Y[1], 120, est);
  if (en)
    builtNote(t, s, ["establish", ["Only once ", "established"]], ADM.bar + 24, GROUND_Y[1], {
      valign: "middle",
      alpha: q,
      wholeLines: false
    });
  else nameText("必须先确立", ADM.bar + 24, GROUND_Y[1], { align: "left", alpha: est, size: NOTE });
  [
    L("已观察到的问题", "An observed problem"),
    L("有依据的实质风险", "A substantiated material risk"),
    L("适用的义务", "An applicable obligation")
  ].forEach(
    (name, i) => nameText(name, ADM.list, GROUND_Y[i], {
      align: "left",
      alpha: q * listArrive(t, grounds, i),
      set: "grounds"
    })
  );
  line(ADM.list - 30, GROUND_Y[0], ADM.list - 30, GROUND_Y[2], {
    color: P.line,
    width: WEIGHT,
    alpha: q * arrive(t, grounds[0])
  });
  const req = q * arrive(t, require2), reqName = L("并要求", "Also required");
  force("must", ADM.bar, NEED_Y2[1], 120, req);
  nameText(reqName, ADM.bar + 24, NEED_Y2[1], { align: "left", alpha: req, size: NOTE });
  [
    L("有边界的试行", "A bounded trial"),
    L("负责人", "A responsible owner"),
    L("净收益的证据", "Evidence of net benefit")
  ].forEach(
    (name, i) => nameText(name, ADM.list, NEED_Y2[i], {
      align: "left",
      alpha: q * listArrive(t, needs, i),
      set: "needs"
    })
  );
  line(ADM.list - 30, NEED_Y2[0], ADM.list - 30, NEED_Y2[2], {
    color: P.line,
    width: WEIGHT,
    alpha: q * arrive(t, needs[0])
  });
  const upper = q * arrive(t, grounds[1]), lower = q * arrive(t, needs[1]), wx = L(1013, 1125);
  link(wx, GROUND_Y[1], gx, ADM.y - ADM.gate - 2, {
    route: "hv",
    width: WEIGHT,
    alpha: upper,
    draw: { t, at: grounds[1] },
    end: false
  });
  link(L(867, 1062), NEED_Y2[1], gx, ADM.y + ADM.gate + 2, {
    route: "hv",
    width: WEIGHT,
    alpha: lower,
    draw: { t, at: needs[1] },
    end: false
  });
  const d = q * (en ? completes(t, require2, 0.25) : arrive(t, at(s, "details")));
  documentMark(gx + L(140, 60), 640, 60, 76, { alpha: d, rows: 3 });
  nameText(L("见原文", "Practice and Evolution"), gx + L(170, 90), 756, { alpha: d, size: NOTE });
}
var ADM = {
  y: 530,
  kx: L(640, 550),
  kw: L(500, 330),
  gx: L(1190, 1210),
  bw: L(160, 200),
  list: L(760, 730),
  bar: L(560, 400),
  gate: L(140, 120),
  away: L(0, 80)
};
var GROUND_Y = [340, 390, 440];
var NEED_Y2 = [640, 690, 740].map((y) => y + L(0, 12));

// picture/film/scenes/f24/safeguard.js
function safeguardStage(s, t, q) {
  if (q <= 0) return;
  const [safeguards, wait, trial, implementation, notDecide] = ids37(s, [
    "safeguards",
    "wait",
    "trial-use",
    "implementation",
    "not-decide"
  ]), lead = q * arrive(t, safeguards);
  const name = L("必要的防护", "Necessary safeguards");
  force("must", 770, GUARD.y, 64, lead);
  tile(name, 960, GUARD.y, 320, lead, { edge: P.ink });
  const w = q * arrive(t, wait), incident = 1180, admission = 1340;
  line(520, GUARD.line, 1400, GUARD.line, { color: P.line, width: WEIGHT, alpha: w });
  line(incident, GUARD.line - 16, incident, GUARD.line + 16, {
    color: P.unknown,
    width: WEIGHT,
    alpha: w
  });
  line(admission, GUARD.line - 16, admission, GUARD.line + 16, {
    color: P.authority,
    width: WEIGHT,
    alpha: w
  });
  link(1120, GUARD.y, incident, GUARD.line - 20, {
    route: "hv",
    width: WEIGHT,
    alpha: w,
    draw: { t, at: wait }
  });
  cross(incident, (GUARD.y + GUARD.line - 20) / 2 + 10, 22, {
    alpha: q * later(t, wait, 0.4),
    width: WEIGHT
  });
  nameText(
    L("等出了事或做法准入之后才加", "Wait for an incident or for practice admission"),
    incident - 34,
    L(476, 482),
    {
      align: "right",
      alpha: w,
      size: NOTE,
      color: P.muted
    }
  );
  nameText(L("在现有权限内落实", "Within existing authority"), 960, GUARD.line + 34, {
    alpha: q * arrive(t, cue(s, "现有权限", "existing authority")),
    size: NOTE,
    color: P.muted
  });
  const tr = q * arrive(t, trial), im = q * arrive(t, implementation), gx = L(640, 540);
  gearMark(gx, GUARD.row, 28, {
    alpha: tr,
    turn: clamp((voiceTime(t) - voiceTime(arriveAt(trial))) / 3) * (Math.PI / 2)
  });
  nameText(L("试行", "The trial"), gx, GUARD.row + 70, { alpha: tr });
  const nd = q * arrive(t, notDecide);
  if (L(true, false)) {
    link(gx + 46, GUARD.row, 840, GUARD.row, {
      width: WEIGHT,
      alpha: im,
      draw: { t, at: implementation }
    });
    tile("相称的实现方式", 1040, GUARD.row, 380, im, { edge: P.ink });
    nameText("不用来决定义务是否适用", 1040, GUARD.row + 72, {
      alpha: nd,
      size: NOTE,
      color: P.muted
    });
  } else {
    const parts = [
      "Chooses and verifies a proportionate implementation, ",
      "not ",
      "whether the obligation applies"
    ], wide = measure(parts[0] + parts[1], NOTE) + 2, left = gx + 150;
    link(gx + 46, GUARD.row, left - 8, GUARD.row, {
      width: WEIGHT,
      alpha: im,
      draw: { t, at: implementation }
    });
    box2(left, GUARD.row - 48, wide + 48, 96, {
      fill: P.row,
      stroke: P.ink,
      width: WEIGHT,
      alpha: tr,
      radius: 8
    });
    builtNote(
      t,
      s,
      [
        ["trial-use", parts.slice(0, 1)],
        ["not-decide", parts.slice(1)]
      ],
      left + 24,
      GUARD.row,
      { valign: "middle", width: wide, alpha: q }
    );
  }
}
var GUARD = { y: 400, line: 540, row: 650 };

// picture/film/scenes/f24/scene.js
var soon4 = (s, own, floor, lead = 1.3) => {
  const from = Math.max(floor, own - lead);
  return s.words.find((w) => w.start >= from - 1e-6)?.start ?? own;
};
var KIND = { x: [700, 1220, 960], y: [320, 320, 430], w: 300, h: 80 };
var ITEM_X3 = [690, 870, 1050, 1230];
var ITEM_Y3 = 560;
function leftStage(s, t, q) {
  if (q <= 0) return;
  const [standard, high, repeated, beforeComplete, mustLeave, home] = ids37(s, [
    "standard",
    "high",
    "repeated",
    "before-complete",
    "must-leave",
    "system"
  ]), kinds = [standard, soon4(s, high, standard), soon4(s, repeated, high)], items = ids37(s, ["test", "monitor", "rule-asset", "recovery"]);
  [
    L("标准档", "Standard"),
    L("高风险档", "High-risk"),
    L("反复出现的工作", "Repeated work")
  ].forEach(
    (name, i) => tile(name, KIND.x[i], KIND.y[i], KIND.w, q * listArrive(t, kinds, i), {
      set: "kinds",
      h: KIND.h
    })
  );
  const g = q * arrive(t, repeated), m = q * arrive(t, mustLeave), gy = KIND.y[2] + KIND.h / 2 + 24;
  line(KIND.x[0], KIND.y[0] + KIND.h / 2, KIND.x[0], gy, {
    color: P.line,
    width: WEIGHT,
    alpha: g
  });
  line(KIND.x[1], KIND.y[1] + KIND.h / 2, KIND.x[1], gy, {
    color: P.line,
    width: WEIGHT,
    alpha: g
  });
  line(KIND.x[2], KIND.y[2] + KIND.h / 2, KIND.x[2], gy, {
    color: P.line,
    width: WEIGHT,
    alpha: g
  });
  line(KIND.x[0], gy, KIND.x[1], gy, { color: P.line, width: WEIGHT, alpha: g });
  link(960, gy, 960, ITEM_Y3 - 24, {
    width: WEIGHT,
    alpha: m,
    draw: { t, at: mustLeave },
    end: false
  });
  const marks = items.map((when) => q * arrive(t, when));
  check(ITEM_X3[0], ITEM_Y3, 30, { alpha: marks[0], draw: { t, at: items[0] }, width: WEIGHT });
  gearMark(ITEM_X3[1], ITEM_Y3, 20, {
    alpha: marks[1],
    turn: clamp((voiceTime(t) - voiceTime(arriveAt(items[1]))) / 3) * (Math.PI / 2)
  });
  documentMark(ITEM_X3[2] - 22, ITEM_Y3 - 28, 44, 56, { alpha: marks[2], rows: 2 });
  link(ITEM_X3[3] - 36, ITEM_Y3 - 16, ITEM_X3[3] + 36, ITEM_Y3 + 20, {
    route: "hv",
    width: WEIGHT,
    alpha: marks[3],
    draw: { t, at: items[3] }
  });
  [
    L("测试", "Test"),
    L("监控", "Monitor"),
    L("规则", "Rule"),
    L("恢复路径", "Recovery path")
  ].forEach(
    (name, i) => nameText(name, ITEM_X3[i], ITEM_Y3 + 60, {
      alpha: q * listArrive(t, items, i),
      size: NOTE,
      set: "left"
    })
  );
  const sys = q * arrive(t, home), homeName = L("现有的责任体系", ["The existing system", "of responsibility"]), hy = ITEM_Y3 + L(136, 150), sw = Math.max(...[homeName].flat().map((v) => measure(v, LABEL)));
  line(ITEM_X3[0] - 40, ITEM_Y3 + 102, ITEM_X3[3] + 40, ITEM_Y3 + 102, {
    color: P.line,
    width: WEIGHT,
    alpha: sys
  });
  force("must", 960 - sw / 2 - 24, hy, L(36, 64), sys);
  nameText(homeName, 960, hy, { alpha: sys });
  const done = q * arrive(t, beforeComplete), ty = 770;
  line(300, ty, 1620, ty, { color: P.line, width: WEIGHT, alpha: done });
  line(1480, ty - 16, 1480, ty + 16, { color: P.ink, width: WEIGHT, alpha: done });
  nameText(L("完成", "Complete"), 1480, ty + 46, { alpha: done });
  link(ITEM_X3[3] + 40, ITEM_Y3 + 102, 1360, ty - 8, {
    route: "hv",
    width: WEIGHT,
    alpha: sys,
    draw: { t, at: home }
  });
}
var FIELD_Y2 = [620, 660, 700, 740];
function passesStage(s, t, q) {
  if (q <= 0) return;
  const [rerun, passes, recorded] = ids37(s, ["rerun", "passes", "record"]), fields2 = ids37(s, ["subject", "version", "environment", "dates"]), lead = q * arrive(t, rerun), cx = 560;
  illustrative(lead);
  backtestCard(cx, 340, 520, 240, { alpha: lead, name: 0, rise: 150 });
  nameText(L("重新运行的回测", "The rerun"), cx + 260, FIELD_Y2[0], { alpha: lead });
  const pAt = Math.max(rerun, passes - 1.4), ok = q * arrive(t, pAt);
  [1130, 1180, 1230].forEach(
    (x, i) => check(x, 410, 30, { alpha: ok, draw: { t, at: pAt + 0.15 * i }, width: WEIGHT })
  );
  nameText(L("通过了约定的检查", "Passes the agreed checks"), 1110, 470, {
    align: "left",
    alpha: ok,
    size: NOTE
  });
  link(1140, 500, 1140, 552, { width: WEIGHT, alpha: ok, draw: { t, at: pAt } });
  const r = q * arrive(t, fields2[0]);
  recordMark(1110, 560, 120, 210, { alpha: r, rows: 0 });
  extensionTag(L(1310, 1322), 532, r);
  [
    L("对象", "Subject"),
    L("版本", "Version"),
    L("环境", "Environment"),
    L("覆盖的日期", "Covered dates")
  ].forEach((name, i) => {
    const a = q * arrive(t, fields2[i]);
    line(1130, FIELD_Y2[i], 1210, FIELD_Y2[i], { color: P.evidence, width: WEIGHT, alpha: a });
    nameText(name, 1086, FIELD_Y2[i], {
      align: "right",
      alpha: q * listArrive(t, fields2, i),
      set: "fields"
    });
  });
  nameText(L("都有记录", "Recorded"), 1170, 802, {
    alpha: q * arrive(t, recorded),
    color: P.evidence
  });
}
var COND_Y2 = [338, 404, 470, 536, 602, 708];
var COND = { x0: L(690, 590), w: L(612, 824), refused: 810 };
var RULE_GAP = 64;
var BAR = 24;
function conditionsStage2(s, t, q) {
  if (q <= 0) return;
  const [complete, allHold, near, planned] = ids37(s, ["complete", "all-hold", "near", "planned"]), conds = ids37(s, [
    "deliverable",
    "criteria",
    "verified",
    "recorded",
    "lifecycle",
    "human-accepted"
  ]), lead = q * arrive(t, complete), x0 = COND.x0;
  const head = L("完成", "Complete"), holds = L("条件必须全部成立", "Every condition holds"), headW = measure(head, LABEL), hx = x0 + (COND.w - headW - RULE_GAP - measure(holds, LABEL)) / 2, holdX = hx + headW + RULE_GAP, away = Math.min(x0 + (COND.w - headW) / 2 - hx, x0 + COND.w - holdX - measure(holds, LABEL)), shift = away * (1 - glide(t, arriveAt(allHold), away)), joins = q * arrive(t, allHold);
  line(x0, 304, x0, 740, { color: P.line, width: WEIGHT, alpha: lead });
  line(x0, 304, x0 + COND.w, 304, { color: P.line, width: WEIGHT, alpha: lead });
  nameText(head, hx + shift, 272, { align: "left", alpha: lead });
  force("must", holdX - BAR + shift, 272, 36, joins);
  nameText(holds, holdX + shift, 272, { align: "left", alpha: joins });
  [
    L("交付物在约定的位置", "The deliverable is at the agreed location"),
    L("每项完成标准都满足", "Every completion criterion is met"),
    L(
      "与说法相符的当前核验已经运行并通过",
      "Current verification matching the claim has run and passed"
    ),
    null,
    L("达到了约定的生命周期状态", "The agreed lifecycle state is reached"),
    L("经授权的人已经验收", "An authorized person has accepted the result")
  ].forEach((name, i) => {
    const a = q * arrive(t, conds[i]);
    check(x0 + 30, COND_Y2[i], 26, { alpha: a, draw: { t, at: conds[i] }, width: WEIGHT });
    if (name)
      nameText(name, x0 + 70, COND_Y2[i], {
        align: "left",
        alpha: q * listArrive(t, conds, i),
        set: "conditions",
        size: NOTE
      });
    else
      builtNote(
        t,
        s,
        [
          "recorded",
          L(
            ["风险、", "限度、", "未覆盖的情况", "和后续负责人", "都已记录"],
            ["Risks, ", "limits, ", "uncovered cases ", "and follow-up ownership ", "are recorded"]
          )
        ],
        x0 + 70,
        COND_Y2[i],
        { valign: "middle", width: Infinity, alpha: q * listLevel(t, conds, i) }
      );
  });
  nameText(L("需要人验收时", "Where human acceptance is required"), x0 + 70, COND_Y2[5] - 40, {
    align: "left",
    alpha: q * arrive(t, cue(s, "需要人验收时", "where human acceptance is required")),
    color: P.muted,
    size: NOTE
  });
  const refused = [L("接近的状态", "A nearby state"), L("计划中的检查", "A planned check")], widths = refused.map((v) => measure(v, NOTE) + 40), gap = 80;
  let rx = COND.x0 + COND.w / 2 - (widths[0] + gap + widths[1]) / 2;
  [near, planned].forEach((when, i) => {
    refusedName(refused[i], rx, COND.refused, {
      align: "left",
      alpha: q * arrive(t, when),
      size: NOTE
    });
    rx += widths[i] + gap;
  });
}
var DATES = chartOf({ x0: 740, x1: 1180, axis: 300, cy: 300, sy: 0.3 });
var GAP3 = [(DATES.window[0] + DATES.window[1]) / 2, DATES.window[1]];
var ACC = {
  band: 290,
  card: 330,
  cardH: 150,
  person: L(640, 600),
  way: L(770, 730),
  cardX: L(760, 790)
};
function acceptStage(s, t, q) {
  if (q <= 0) return;
  const [acceptor, compares, accepted, narrowed, covers, unproved, researcher, vendor, missing] = ids37(s, [
    "acceptor",
    "compares",
    "accepted",
    "narrowed",
    "covers",
    "unproved",
    "researcher",
    "vendor",
    "missing"
  ]), lead = q * arrive(t, acceptor);
  illustrative(lead);
  personMark(960, ACC.person, { color: P.authority, alpha: lead, outline: true });
  nameText(L("模型复核负责人", "The model review lead"), 1e3, ACC.person - L(0, 14), {
    align: "left",
    alpha: lead
  });
  nameText(
    L("对照这些条件", "Against them"),
    L(936, 920),
    L(ACC.card + ACC.cardH + 44, ACC.person - 14),
    { align: "right", alpha: q * arrive(t, compares), size: NOTE, color: P.muted }
  );
  const cAt = L(soon4(s, narrowed, compares, 1.35), narrowed), c = q * arrive(t, cAt);
  backtestCard(ACC.cardX, ACC.card, 340, ACC.cardH, { alpha: c, name: 0, dashed: 1, rise: 80 });
  extensionTag(ACC.cardX + 460, ACC.card + 30, c, "left");
  nameText(L("收窄后的回测", "The narrowed backtest"), ACC.cardX - 20, ACC.card + ACC.cardH / 2, {
    align: "right",
    alpha: q * arrive(t, narrowed)
  });
  const ok = q * arrive(t, accepted);
  link(960, ACC.person - 52, 960, ACC.card + ACC.cardH + 8, {
    color: P.authority,
    width: WEIGHT,
    alpha: ok,
    draw: { t, at: accepted }
  });
  check(1080, ACC.card + 40, 36, {
    color: P.authority,
    alpha: ok,
    draw: { t, at: accepted },
    width: WEIGHT
  });
  nameText(
    L("验收了", "Accepts it"),
    L(984, 940),
    L(ACC.card + ACC.cardH + 44, (ACC.person - 52 + ACC.card + ACC.cardH + 8) / 2),
    { align: L("left", "right"), alpha: ok, size: NOTE, color: P.authority }
  );
  const cov = q * arrive(t, covers), un = q * arrive(t, unproved);
  line(DATES.x0, ACC.band, GAP3[0] - 10, ACC.band, {
    color: P.evidence,
    width: WEIGHT * 2,
    alpha: cov
  });
  line(GAP3[0], ACC.band, GAP3[1], ACC.band, { color: P.unknown, width: WEIGHT * 2, alpha: un });
  line(GAP3[1] + 10, ACC.band, DATES.x1, ACC.band, {
    color: P.evidence,
    width: WEIGHT * 2,
    alpha: cov
  });
  nameText(L("覆盖哪些日期", "Which dates it covers"), DATES.x0 - 20, ACC.band, {
    align: "right",
    alpha: cov,
    size: NOTE,
    color: P.evidence
  });
  nameText(L("哪些仍未证明", "Which remain unproved"), DATES.x1 + 20, ACC.band, {
    align: "left",
    alpha: un,
    size: NOTE,
    color: P.unknown
  });
  const r = q * arrive(t, researcher), v = q * arrive(t, vendor), m = q * arrive(t, missing);
  personMark(700, ACC.way, { alpha: r });
  nameText(L("研究员", "The researcher"), 666, ACC.way + 4, { align: "right", alpha: r });
  link(740, ACC.way, 1150, ACC.way, { width: WEIGHT, alpha: v, draw: { t, at: vendor } });
  documentMark(1160, ACC.way - 36, 58, 74, { alpha: v, rows: 2 });
  nameText(L("供应商", "The vendor"), 1236, ACC.way + 4, { align: "left", alpha: v });
  neededRing(950, ACC.way - 42, { alpha: m });
  nameText(L("缺失的快照", "The missing snapshots"), 950, ACC.way + 38, { alpha: m, size: NOTE });
}
var AIM_X = L([800, 1120, 1440], [762, 1117, 1472]);
var AIM_W = L(300, 340);
var SPINE2 = L(620, 580);
var LY = 90;
function learnStage(s, t, q) {
  if (q <= 0) return;
  const [purpose, next] = ids37(s, ["purpose", "next"]), aims = ids37(s, ["earlier", "easier", "less-rescue"]), enter = [aims[0], L(soon4(s, aims[1], aims[0], 0.9), aims[1]), aims[2]], lead = q * arrive(t, purpose), nx = 470, rule = [nx - 30, AIM_X[2] + AIM_W / 2];
  nameText(L("学习的目的", "The aim of learning"), (rule[0] + rule[1]) / 2, LY + 290, {
    alpha: lead
  });
  line(SPINE2, LY + 330, SPINE2, LY + 510, { color: P.line, width: WEIGHT, alpha: lead });
  line(rule[0], LY + 330, rule[1], LY + 330, { color: P.line, width: WEIGHT, alpha: lead });
  const n = q * arrive(t, next);
  box2(nx - 30, LY + 440, 60, 60, { stroke: P.unknown, width: WEIGHT, alpha: n, radius: 30 });
  nameText(L("下一次失败", "The next failure"), nx, LY + 540, { alpha: n });
  link(nx + 34, LY + 470, SPINE2, LY + 470, {
    width: WEIGHT,
    alpha: q * arrive(t, aims[0]),
    draw: { t, at: aims[0] },
    end: false
  });
  [
    L(["更早被发现"], ["Earlier"]),
    L(["更容易判断"], ["Judge it more easily"]),
    L(["更少依赖", "人工补救"], ["Need less manual rescue"])
  ].forEach((pieces, i) => {
    const a = q * arrive(t, enter[i]) * listLevel(t, aims, i);
    tile([], AIM_X[i], LY + 470, AIM_W, a, { edge: P.ink });
    pieces.reduce(
      (x, piece) => {
        nameText(piece, x, LY + 470, { align: "left", alpha: a, size: NOTE, set: "aims" });
        return x + measure(piece, NOTE);
      },
      AIM_X[i] - measure(pieces.join(""), NOTE) / 2
    );
  });
}
var RETIRE_X = L([800, 1120], [770, 1150]);
var RETIRE_W = L(300, 360);
var RETIRE_Y = L([505, 595], [495, 609]);
function retireStage(s, t, q) {
  if (q <= 0) return;
  const [oldRule, retire] = ids37(s, ["old-rule", "retire"]), four = ids37(s, ["lost", "no-user", "duplicates", "costs"]), lead = q * arrive(t, oldRule), gone = ramp(t, arriveAt(retire), 0.6);
  documentMark(920, 335, 80, 100, { alpha: lead * mix(1, 0.62, gone), rows: 3 });
  nameText(L("一条规则", "A rule"), 896, 385, { align: "right", alpha: lead });
  link(960, 439, 960, RETIRE_Y[1], {
    width: WEIGHT,
    alpha: q * arrive(t, four[0]),
    draw: { t, at: four[0] },
    end: false
  });
  [
    L("失去对象", "Has lost its subject"),
    L("没有人用", "Has no user"),
    L("与权威来源重复", "Duplicates a source of truth"),
    L("得不偿失", ["Costs more", "than it returns"])
  ].forEach((name, i) => {
    const col = i % 2, y = RETIRE_Y[i >> 1], x = RETIRE_X[col];
    tile(name, x, y, RETIRE_W, q * listArrive(t, four, i), { set: "retire", h: L(64, 96) });
  });
  const r = q * arrive(t, retire), retireName = L("就应当废止", "Should be retired");
  force("should", 960 - measure(retireName, LABEL) / 2 - 24, L(695, 715), 36, r);
  nameText(retireName, 960, L(695, 715), { alpha: r });
}
scenes["24"] = function(s, t) {
  const [rerun, complete, acceptor, purpose, someone, kinds, safeguards, oldRule] = ids37(s, [
    "rerun",
    "complete",
    "acceptor",
    "purpose",
    "someone",
    "kinds",
    "safeguards",
    "old-rule"
  ]);
  leftStage(s, t, stageOut(t, rerun));
  passesStage(s, t, stageIn(t, rerun) * stageOut(t, complete));
  conditionsStage2(s, t, stageIn(t, complete) * stageOut(t, acceptor));
  acceptStage(s, t, stageIn(t, acceptor) * stageOut(t, purpose));
  learnStage(s, t, stageIn(t, purpose) * stageOut(t, someone));
  proposalStage2(s, t, stageIn(t, someone) * stageOut(t, kinds));
  admissionStage(s, t, stageIn(t, kinds) * stageOut(t, safeguards));
  safeguardStage(s, t, stageIn(t, safeguards) * stageOut(t, oldRule));
  retireStage(s, t, stageIn(t, oldRule));
};

// picture/film/scenes/f25/signal.js
var soon5 = (s, own, floor, lead = 1.3) => {
  const from = Math.max(floor, own - lead);
  return s.words.find((w) => w.start >= from - 1e-6)?.start ?? own;
};
var ids38 = (s, names) => names.map((v) => at(s, v));
function stepMark(x, y, n, alpha) {
  box2(x - 22, y - 22, 44, 44, { stroke: P.ink, width: WEIGHT, alpha, radius: 22 });
  for (let k = 0; k < n; k++)
    box2(x - 5 + (n === 2 ? k ? 8 : -8 : 0), y - 5, 10, 10, { fill: P.ink, alpha, radius: 5 });
}
var GROUP_X = 960;
var LIST_X2 = L([640, 960, 1280], [700, 960, 1220]);
var LIST_Y2 = L(660, 530);
var LIST_ROWS = [4, 3, 8];
var PAGE_Y = L(340, 350);
var BAR_Y2 = L(560, 430);
function pointerStage2(s, t, q) {
  if (q <= 0) return;
  const [page, four, leave, three, keep, eight] = ids38(s, [
    "page",
    "four",
    "leave",
    "three",
    "keep",
    "eight"
  ]), heads = [four, three, eight], musts = [leave, keep, null], bar = L(true, false) ? saidAt(s, "page", "还列出") : four, first = four, lead = q * arrive(t, page), dx = building(t, heads, (LIST_X2[1] - LIST_X2[0]) / 2);
  tile(L("实践与演进", "Practice and Evolution"), GROUP_X, PAGE_Y, 384, lead, {
    edge: P.authority,
    h: 96,
    set: "pages"
  });
  const names = L(
    [["四种情形"], ["三类定期复盘，", "各自的目的都必须保留"], ["八种风险"]],
    [["Four conditions"], "Three periodic reviews", ["Eight hard risks"]]
  );
  const stem = q * arrive(t, bar);
  link(GROUP_X, PAGE_Y + 48, GROUP_X, BAR_Y2, {
    width: WEIGHT,
    alpha: stem,
    draw: { t, at: bar },
    end: false
  });
  line(LIST_X2[0], BAR_Y2, LIST_X2[2], BAR_Y2, { color: P.line, width: WEIGHT, alpha: stem });
  LIST_X2.forEach((place2, i) => {
    const x = place2 + dx, a = q * arrive(t, heads[i]), enter = i ? heads[i] : first, p = q * arrive(t, enter), y = LIST_Y2;
    link(x, BAR_Y2, x, LIST_Y2 - 84, { width: WEIGHT, alpha: p, draw: { t, at: enter }, end: false });
    documentMark(x - 45, y - 75, 90, 150, { alpha: p, rows: 0 });
    for (let k = 0; k < LIST_ROWS[i]; k++) {
      const ry = y - 41 + k * 100 / LIST_ROWS[i];
      line(x - 29, ry, x + (k % 2 ? 9 : 27), ry, { color: P.ink, width: WEIGHT, alpha: a });
    }
    const nameLines = wrapName(names[i], L(Infinity, 260), NOTE), lines = nameLines.length, step = labelSize(NOTE) * 1.3, apart = L(i === 1, false), joins = nameLines.map((v, j) => apart && j ? saidAt(s, "keep", v) : heads[i]), ny = y + 110;
    nameLines.forEach(
      (v, j) => text(v, x, ny + j * step, NOTE, {
        align: "center",
        alpha: q * arrive(t, joins[j]),
        whole: apart ? v : nameLines.join(L("", " ")),
        set: "lists"
      })
    );
    if (musts[i] !== null) {
      const w = Math.max(...nameLines.map((v) => measure(v, NOTE)));
      const due = Math.max(musts[i], ...joins);
      force(
        "must",
        x - w / 2 - 24,
        ny + step * (lines - 1) / 2,
        labelSize(NOTE) * (1 + 0.3 * (lines - 1)) + 8,
        q * arrive(t, due, L(0.2, ENTER))
      );
    }
  });
  const offsets = builtNote(
    t,
    s,
    [
      "eight",
      L(
        ["表述再流畅、", "付出再多、", "智能体的效率再高"],
        ["Fluency, ", "effort ", "or Agent efficiency"]
      )
    ],
    LIST_X2[2] + dx,
    LIST_Y2 + 110 + labelSize(NOTE) / 2 + 20,
    {
      centred: true,
      wholeLines: false,
      width: L(measure("表述再流畅、付出再多、", NOTE) + 2, Infinity),
      color: P.muted,
      alpha: q
    }
  ), size = Math.min(26, labelSize(NOTE) * 0.9);
  cross(
    LIST_X2[2] + dx + offsets.widest / 2 + 16 + size / 2,
    (offsets.top + offsets.bottom) / 2,
    size,
    {
      alpha: q * arrive(t, saidAt(s, "eight", L("抵消", "offset"))),
      width: WEIGHT
    }
  );
  const condition = at(s, "condition");
  builtLabel(
    t,
    L(["任何一种带来实质风险"], ["Once any creates", "a material risk"]),
    [condition, ...en ? [saidAt(s, "condition", "a material risk")] : []],
    LIST_X2[0] + dx,
    LIST_Y2 + 110 + labelSize(NOTE) / 2 + 20,
    { alpha: q, size: NOTE, color: P.muted, valign: "top" }
  );
}
function signalStage(s, t, q) {
  if (q <= 0) return;
  const [signal, observed, escalated, calendar, delay] = ids38(s, [
    "signal",
    "observed",
    "escalated",
    "calendar",
    "delay"
  ]), lead = q * arrive(t, signal);
  line(280, 560, 1640, 560, { color: P.line, width: WEIGHT, alpha: lead });
  const SX = 820;
  box2(SX - 12, 548, 24, 24, { fill: P.unknown, alpha: lead, radius: 4 });
  nameText(L("高风险的苗头", "High-risk signals"), SX, 610, { alpha: lead });
  const o = q * arrive(t, observed);
  nameText(L("一经发现", "When observed"), SX, 656, { alpha: o, size: NOTE, color: P.evidence });
  const e = q * arrive(t, escalated), up = L("必须上报", "Must be escalated");
  link(SX - 8, 546, 900, 340, {
    route: "vh",
    color: P.authority,
    width: WEIGHT,
    alpha: e,
    draw: { t, at: escalated }
  });
  personMark(940, 340, { color: P.authority, alpha: e });
  force("must", 990, 340, 36, e);
  nameText(up, 1014, 340, { align: "left", alpha: e });
  const c = q * arrive(t, calendar), d = q * arrive(t, delay);
  line(1360, 540, 1360, 580, { color: P.ink, width: WEIGHT, alpha: c });
  nameText(L("日程", "A calendar"), 1360, 616, { alpha: c });
  link(SX + 20, 546, 1360, 534, {
    route: "vhv",
    mid: 480,
    width: WEIGHT,
    alpha: d,
    draw: { t, at: delay },
    end: false
  });
  cross(1140, 480, 26, { alpha: q * later(t, delay, 0.4), width: WEIGHT });
  nameText(L("耽误控制影响或作出决定", "Delay containment or a decision"), 1140, 434, {
    alpha: d,
    size: NOTE,
    color: P.muted
  });
}
var THREAT = { y: 442, line: 540, under: 600, steps: 672 };
function threatStage(s, t, q) {
  if (q <= 0) return;
  const [failures, threatens, twoSteps] = ids38(s, ["failures", "threatens", "two-steps"]), lead = q * arrive(t, failures), fails = [
    [L("数据错误", "A data error"), L("数据错误", "a data error")],
    [L("生产故障", "A production failure"), L("生产故障", "a production failure")],
    [
      L("权限、合规上的违规", "A permission or compliance breach"),
      L("权限、合规上的违规", "a permission or compliance breach")
    ]
  ], widths = fails.map(([name]) => Math.max(200, measure(name, NOTE) + 64)), gap = 30;
  let x = 960 - (widths.reduce((a, b) => a + b, 0) + gap * (widths.length - 1)) / 2;
  const centres = fails.map(
    (_, i) => x + widths.slice(0, i).reduce((a, b) => a + b, 0) + i * gap + widths[i] / 2
  );
  fails.forEach(([name, said], i) => {
    tile(
      name,
      centres[i],
      THREAT.y,
      widths[i],
      q * arrive(
        t,
        i ? L(
          saidAt(s, "failures", said),
          soon5(s, saidAt(s, "failures", said), failures, i === 1 ? 0.5 : 1.2)
        ) : saidAt(s, "failures", said)
      ),
      { edge: P.unknown, set: "failures", h: 80 }
    );
    x += widths[i] + gap;
  });
  const th = q * arrive(t, threatens);
  line(300, THREAT.line, 1620, THREAT.line, { color: P.line, width: WEIGHT, alpha: lead });
  const BR = THREAT.y + 52, bracketMid = (centres[0] + centres[2]) / 2 + (en ? 3 : 0);
  stroke(
    () => {
      ctx.moveTo(centres[0], THREAT.y + 42);
      ctx.lineTo(centres[0], BR);
      ctx.lineTo(centres[2], BR);
      ctx.lineTo(centres[2], THREAT.y + 42);
      ctx.moveTo(bracketMid, BR);
    },
    { color: P.line, width: WEIGHT, alpha: th }
  );
  link(bracketMid, BR, bracketMid, THREAT.line, {
    width: WEIGHT,
    alpha: th,
    draw: { t, at: threatens },
    end: false
  });
  [
    [L("数据", "Data"), L("数据", "data")],
    [L("生产", "Production"), L("生产", "production")],
    [L("下游使用", "Downstream use"), L("下游使用", "downstream use")],
    [L("合规", "Compliance"), L("合规", "compliance")]
  ].forEach(
    ([name, said], i) => tile(name, 420 + i * 360, THREAT.under, 240, q * arrive(t, saidAt(s, "threatens", said)), {
      edge: P.ink,
      set: "threatened"
    })
  );
  const two = q * arrive(t, twoSteps), twoName = L("责任分两步", "Responsibility falls in two steps"), tw = measure(twoName, LABEL), left = 960 - (tw + 24 + 48 + 16 + 48) / 2;
  nameText(twoName, left, THREAT.steps, { align: "left", alpha: two });
  [left + tw + 24 + 24, left + tw + 24 + 48 + 16 + 24].forEach((cx, i) => {
    box2(cx - 24, THREAT.steps - 24, 48, 48, {
      stroke: P.ink,
      width: WEIGHT,
      alpha: two,
      radius: 24
    });
    for (let k = 0; k <= i; k++)
      box2(cx - 5 + (i ? k ? 8 : -8 : 0), THREAT.steps - 5, 10, 10, {
        fill: P.ink,
        alpha: two,
        radius: 5
      });
  });
}

// picture/film/scenes/f25/duty.js
var soon6 = (s, own, floor, lead = 1.3) => {
  const from = Math.max(floor, own - lead);
  return s.words.find((w) => w.start >= from - 1e-6)?.start ?? own;
};
var ids39 = (s, names) => names.map((v) => at(s, v));
var FIRST2 = {
  person: L(840, 755),
  step: 700,
  stepY: 360,
  frame: L([960, 1240], [940, 1220]),
  top: 420,
  bottom: 630,
  owner: 720
};
function firstStage3(s, t, q) {
  if (q <= 0) return;
  const [first, discoverer, authority, contain, notify, responsible] = ids39(s, [
    "first",
    "discoverer",
    "authority",
    "contain",
    "notify",
    "responsible"
  ]), lead = q * arrive(t, first), [fl, fr] = FIRST2.frame, fx = (fl + fr) / 2, py = (FIRST2.top + FIRST2.bottom) / 2;
  stepMark(FIRST2.step, FIRST2.stepY, 1, lead);
  nameText(L("第一步", "First"), FIRST2.step + 40, FIRST2.stepY, { align: "left", alpha: lead });
  const p = q * arrive(t, discoverer);
  personMark(FIRST2.person, py, { alpha: p });
  nameText(L("发现的人", "Whoever discovers it"), FIRST2.person, L(py + 70, py + 70), { alpha: p });
  const aAt = soon6(s, authority, discoverer), cAt = soon6(s, contain, discoverer), a = q * arrive(t, aAt);
  boundaryFrame(fl, FIRST2.top, fr, FIRST2.bottom, { alpha: a });
  nameText(
    L("现有权限内", "Within their existing authority"),
    fx,
    L(FIRST2.top + 26, FIRST2.top - 30),
    { alpha: a, size: NOTE }
  );
  link(FIRST2.person + 40, py, fl - 8, py, {
    width: WEIGHT,
    alpha: p,
    draw: { t, at: discoverer },
    end: false
  });
  const c = q * arrive(t, cAt);
  gearMark(fx, L(py, py - 12), 28, {
    alpha: c,
    turn: clamp((voiceTime(t) - voiceTime(arriveAt(cAt))) / 3) * (Math.PI / 2)
  });
  nameText(L("先控制影响", "Containment steps"), fx, py + L(66, 52), { alpha: c, size: NOTE });
  const n = q * arrive(t, notify), r = q * arrive(t, responsible);
  link(fx, FIRST2.bottom, fx, FIRST2.owner - 40, {
    color: P.authority,
    width: WEIGHT,
    alpha: n,
    draw: { t, at: notify }
  });
  nameText(L("通知", "Notifies"), fx + 24, (FIRST2.bottom + FIRST2.owner - 40) / 2, {
    align: "left",
    alpha: n,
    size: NOTE,
    color: P.authority
  });
  personMark(fx, FIRST2.owner, { color: P.authority, alpha: r });
  nameText(
    L("负责的数据或生产负责人", ["The responsible data", "or production owner"]),
    fx - 40,
    FIRST2.owner,
    { align: "right", alpha: r }
  );
}
var SECOND2 = { step: [720, L(340, 320)], x: 990, y: L(545, 520), gear: L(1170, 1110) };
var KEEP = { person: [1160, 530], record: [L(710, 640), 460], owner: 310, side: 1186 };
var wordsBefore = (s, id, n) => {
  const from = at(s, id), k = s.words.findIndex((w) => w.start >= from - 1e-6);
  return s.words[k - n].start;
};
function secondStage(s, t, q) {
  if (q <= 0) return;
  const [second, affected, , response] = ids39(s, ["second", "affected-work", "lead", "response"]), lead = q * arrive(t, second), [sx, sy] = SECOND2.step, px = SECOND2.x, py = SECOND2.y;
  stepMark(sx, sy, 2, lead);
  nameText(L("第二步", "Second"), sx + 40, sy, { align: "left", alpha: lead });
  const p = q * arrive(t, affected);
  personMark(px, py, { alpha: p });
  nameText(
    L("受影响工作的负责人", ["The person responsible", "for the affected work"]),
    px,
    L(py + 70, py + 86),
    { alpha: p }
  );
  const lAt = wordsBefore(s, "lead", L(4, 1));
  nameText(L("任务负责人", "The task lead"), px, L(py + 114, py + 142), {
    alpha: q * arrive(t, lAt),
    size: NOTE,
    color: P.muted
  });
  const rAt = L(soon6(s, response, affected), response), r = q * arrive(t, rAt), gx = SECOND2.gear;
  link(px + 40, py - 10, gx - 44, py - 10, {
    width: WEIGHT,
    alpha: r,
    draw: { t, at: rAt },
    end: false
  });
  gearMark(gx, py - 10, 26, {
    alpha: r,
    turn: clamp((voiceTime(t) - voiceTime(arriveAt(rAt))) / 3) * (Math.PI / 2)
  });
  nameText(L("应对和后续", "The response and the follow-through"), gx, L(py - 74, py - 74), {
    alpha: r,
    size: NOTE
  });
}
function keepStage(s, t, q) {
  if (q <= 0) return;
  const [person, , inputs, versions, impact, verifyCorrection, more, escalateUp, owner] = ids39(s, [
    "person",
    "preserve",
    "inputs",
    "versions",
    "impact",
    "verify-correction",
    "more",
    "escalate-up",
    "owner"
  ]), [px, py] = KEEP.person, p = q * arrive(t, person);
  personMark(px, py, { alpha: p });
  nameText(
    L("受影响工作的负责人", ["The person responsible", "for the affected work"]),
    px,
    L(py + 70, py + 86),
    { alpha: p }
  );
  beats(t, px, py - 6, 42, [person], { alpha: p });
  const k = q * arrive(t, person), [rx, ry] = KEEP.record;
  force("must", rx - 24, ry - 40, 32, k);
  nameText(L("必须保留", "Must preserve"), rx, ry - 40, { align: "left", alpha: k, size: NOTE });
  recordMark(rx, ry, 110, 140, { alpha: k, rows: 0 });
  [inputs, versions].forEach((when, i) => {
    const a = q * arrive(t, when);
    line(rx + 18, ry + 48 + i * 46, rx + 92, ry + 48 + i * 46, {
      color: P.evidence,
      width: WEIGHT,
      alpha: a
    });
    nameText([L("输入", "The inputs"), L("版本", "Versions")][i], rx + 130, ry + 48 + i * 46, {
      align: "left",
      alpha: a,
      set: "kept"
    });
  });
  [
    [impact, L("确定影响、", "To establish the impact")],
    [verifyCorrection, L("核验修正所需", "and verify a correction")]
  ].forEach(
    ([when, v], i) => nameText(v, rx, ry + 180 + i * 34, {
      align: "left",
      alpha: q * arrive(t, when),
      size: NOTE,
      color: P.muted
    })
  );
  const m = q * arrive(t, more), e = q * arrive(t, escalateUp), o = q * arrive(t, owner), oy = KEEP.owner, wy = (py - 40 + oy + 32) / 2;
  link(px, py - 40, px, oy + 32, {
    color: P.authority,
    width: WEIGHT,
    alpha: e,
    draw: { t, at: escalateUp },
    end: false
  });
  force("must", KEEP.side, wy, 32, e);
  nameText(L("必须上报", "Must escalate"), KEEP.side + 24, wy, {
    align: "left",
    alpha: e,
    size: NOTE
  });
  personMark(px, oy, { color: P.authority, alpha: o });
  nameText(L("决策负责人", "The decision owner"), px - 40, oy, { align: "right", alpha: o });
  nameText(
    L("需要更多权限时", "Needs more permission"),
    L(px - 40, KEEP.side + 24),
    L(oy + 40, wy + 22),
    { align: L("right", "left"), valign: L("middle", "top"), alpha: m, size: NOTE, color: P.muted }
  );
}

// picture/film/scenes/f25/response.js
var soon7 = (s, own, floor, lead = 1.3) => {
  const from = Math.max(floor, own - lead);
  return s.words.find((w) => w.start >= from - 1e-6)?.start ?? own;
};
var ids40 = (s, names) => names.map((v) => at(s, v));
function urgencyStage(s, t, q) {
  if (q <= 0) return;
  const [urgency, uncertain, reliable, grants] = ids40(s, [
    "urgency",
    "uncertain",
    "reliable",
    "grants"
  ]), lead = q * arrive(t, urgency), dx = L(-20, -10), cx = 1e3 + dx, cy = 340, ux = 740 + dx, uy = 600;
  box2(cx - 40, cy - 40, 80, 80, { stroke: P.unknown, width: WEIGHT, alpha: lead, radius: 40 });
  line(cx, cy, cx, cy - 26, { color: P.unknown, width: WEIGHT, alpha: lead });
  line(cx, cy, cx + 22, cy, { color: P.unknown, width: WEIGHT, alpha: lead });
  nameText(L("紧急", "Urgency"), cx - 60, cy, { align: "right", alpha: lead });
  const u = q * arrive(t, uncertain), r = q * arrive(t, reliable);
  box2(ux - 30, uy - 30, 60, 60, { stroke: P.unknown, width: WEIGHT, alpha: u, radius: 30 });
  nameText(L("不确定的结果", "An uncertain result"), ux, uy + 78, { alpha: u });
  link(cx, cy + 44, ux, uy - 38, { route: "vh", mid: null, width: WEIGHT, alpha: u, end: false });
  link(ux + 40, uy, 1072 + dx, uy, { width: WEIGHT, alpha: r, draw: { t, at: reliable } });
  cross(980 + dx, uy, 26, { alpha: q * later(t, reliable, 0.4), width: WEIGHT });
  tile(L("变得可靠", "Reliable"), 1200 + dx, uy, 240, r, { edge: P.evidence });
  const g = q * arrive(t, grants);
  const sx = L(1260, 1300) + dx;
  link(cx + 44, cy, sx - 38, cy, { width: WEIGHT, alpha: g, draw: { t, at: grants } });
  cross(1080 + dx, cy, 26, { alpha: q * later(t, grants, 0.4), width: WEIGHT });
  sealMark(sx, cy, 30, { alpha: g });
  nameText(L("授予行动的权限", "Authority to act"), sx, cy + 64, { alpha: g, color: P.authority });
}
var REC = { line: 490, gear: L(710, 650), record: 1130, row: 84 };
var REC_TOP = REC.line - 96;
function recordStage3(s, t, q) {
  if (q <= 0) return;
  const [recordingFirst, containFirst, write, whoDecided, rest] = ids40(s, [
    "recording-first",
    "contain-first",
    "write",
    "who-decided",
    "rest-of-record"
  ]), lead = q * arrive(t, recordingFirst), y = REC.line, rx = REC.record;
  nameText(L("先记录会拖慢应对时", "Recording first would delay the response"), 960, REC_TOP, {
    alpha: lead,
    color: P.muted,
    size: NOTE
  });
  line(520, y, 1400, y, { color: P.line, width: WEIGHT, alpha: lead });
  const c = q * arrive(t, containFirst), first = L("必须先控制影响", "Containment");
  gearMark(REC.gear, y, 26, {
    alpha: c,
    turn: clamp((voiceTime(t) - voiceTime(arriveAt(containFirst))) / 3) * (Math.PI / 2)
  });
  force("must", REC.gear - measure(first, NOTE) / 2 - 24, y + REC.row, 32, c);
  nameText(first, REC.gear, y + REC.row, { alpha: c, size: NOTE });
  const w = q * arrive(t, write), must = L("事后必须写明", "The record must then state");
  link(REC.gear + 50, y, rx - 63, y, {
    width: WEIGHT,
    alpha: w,
    draw: { t, at: write },
    end: false
  });
  const who = L("谁凭哪些事实和权限决定了什么", "Who decided what, on which facts and authority"), whoLeft = rx - measure(who) / 2;
  recordMark(rx - 55, y - 58, 110, 116, { alpha: lead, rows: 2 });
  force("must", whoLeft - 24, y + REC.row, 32, w);
  nameText(must, whoLeft, y + REC.row, { align: "left", alpha: w, size: NOTE });
  const whoY = y + REC.row + 46;
  nameText(who, rx, whoY, { alpha: q * arrive(t, whoDecided) });
  const rr = q * arrive(t, rest), top = whoY + 56, head = L(32, 34), gap = 40, lx = whoLeft;
  nameText(L("记录的其余内容", "What else the record must hold"), lx, top, {
    align: "left",
    alpha: rr,
    size: NOTE
  });
  if (en) {
    const pr = lx - 52, page = PAGES[6][1];
    documentMark(pr - measure(page, NOTE) - 46, top - 20, 30, 40, { alpha: rr, rows: 2 });
    nameText(page, pr, top, { align: "right", alpha: rr, size: NOTE });
  }
  let ix = lx;
  [
    L("措施的期限", "The measure’s expiry"),
    L("接手的负责人", "Takeover owner"),
    L("回滚的条件", "Rollback condition")
  ].forEach((name, i) => {
    nameText(name, ix, top + head, {
      align: "left",
      alpha: q * completes(t, rest, 0.35 * (i + 1)),
      size: NOTE,
      color: P.muted,
      set: "record"
    });
    ix += measure(name, NOTE) + gap;
  });
  line(lx - 24, top + 22, lx - 24, top + head + 14, { color: P.line, width: WEIGHT, alpha: rr });
}
var VER = { top: 360, fix: 440, tiles: 520, mech: 680 };
function verifyStage(s, t, q) {
  if (q <= 0) return;
  const [controlled, mustVerify, affected, downstream, fix, repeated, mustMech, mechanism] = ids40(
    s,
    [
      "controlled",
      "must-verify",
      "affected-data",
      "downstream",
      "verify-fix",
      "repeated",
      "must-mech",
      "mechanism"
    ]
  ), lead = q * arrive(t, controlled);
  const ctl = L("风险控制住之后", "Once the risk is controlled"), cw = 60 + 24 + measure(ctl, LABEL), TITLE = L(0, 70), cl = 960 - cw / 2 + TITLE;
  boundaryFrame(cl, VER.top - 24, cl + 60, VER.top + 24, { alpha: lead });
  box2(cl + 21, VER.top - 9, 18, 18, { fill: P.unknown, alpha: lead, radius: 4 });
  nameText(ctl, cl + 84, VER.top, { align: "left", alpha: lead });
  const fAt = L(soon7(s, fix, mustVerify), fix), aAt = soon7(s, affected, L(mustVerify, fix), L(1.3, 1.4)), dAt = soon7(s, downstream, aAt), f = q * arrive(t, fAt);
  nameText(L("核验修正", "The correction"), 960 + TITLE, VER.fix, { alpha: f });
  force("must", L(600, 600), VER.tiles, 64, q * arrive(t, Math.max(mustVerify, aAt)));
  [
    [aAt, L("受影响的数据", "Affected data"), L(790, 820)],
    [dAt, L("下游使用", "Dependent uses"), L(1130, 1220)]
  ].forEach(([when, name, x]) => {
    const a = q * arrive(t, when);
    tile(name, x, VER.tiles, 300, a, { edge: P.ink, set: "verified" });
    check(x, VER.tiles + 64, 30, { alpha: a, draw: { t, at: when }, width: WEIGHT });
  });
  const r = q * arrive(t, repeated), dx = L(0, -40), gx = 1130 + dx;
  [710, 790, 870].forEach(
    (x, i) => box2(x + dx - 14, VER.mech - 14, 28, 28, {
      fill: P.unknown,
      alpha: q * later(t, repeated, 0.3 * i),
      radius: 4
    })
  );
  nameText(
    L("同类的紧急例外反复出现", "Repeated emergency exceptions of one kind"),
    790 + dx,
    L(VER.mech + 56, VER.mech + 70),
    { alpha: r, size: NOTE }
  );
  if (!en)
    nameText("补全记录、复查原因", 960, VER.tiles + 58, {
      alpha: q * arrive(t, cue(s, "补全记录", "complete the record")),
      size: NOTE,
      color: P.muted
    });
  const m = q * arrive(t, mustMech), mech = q * arrive(t, mechanism), mechName = L("机制问题", "A mechanism problem");
  link(900 + dx, VER.mech, gx - 44, VER.mech, {
    width: WEIGHT,
    alpha: m,
    draw: { t, at: mustMech },
    end: false
  });
  gearMark(gx, VER.mech, 26, { alpha: mech });
  nameText(L("必须当作", "Must be handled"), gx + 84, VER.mech - 18, {
    align: "left",
    alpha: m,
    size: NOTE
  });
  force("must", gx + 60, VER.mech - 18, 32, m);
  nameText(mechName, gx + 84, VER.mech + 22, { align: "left", alpha: mech });
}
var MGR = { y: L(460, 445), x: L([480, 1440], [530, 1270]) };
function managersStage(s, t, q) {
  if (q <= 0) return;
  const [managers, protect, exposers, mustNot] = ids40(s, [
    "managers",
    "protect",
    "exposers",
    "must-not"
  ]), items = ids40(s, ["punish", "rescue", "fault", "ceremony", "micro"]), lead = q * arrive(t, managers), [mx, ex] = MGR.x, y = MGR.y;
  personMark(mx, y, { color: P.authority, alpha: lead, size: 1.33 });
  nameText(L("管理者", "Managers"), mx, y + 50, { alpha: lead, valign: "top" });
  const p = q * arrive(t, protect), e = q * arrive(t, exposers);
  link(mx + 40, y, ex - 40, y, {
    color: P.authority,
    width: WEIGHT,
    alpha: p,
    draw: { t, at: protect },
    end: false
  });
  nameText(L("保护", "Protect"), (mx + ex) / 2, y - 56, {
    alpha: p,
    size: NOTE,
    color: P.authority
  });
  personMark(ex, y, { alpha: e, size: 1.33 });
  nameText(L("如实暴露问题的人", ["People who honestly", "expose problems"]), ex, y + 50, {
    alpha: e,
    valign: "top"
  });
  const n = q * arrive(t, mustNot), names = [
    L("惩罚诚实的不确定", "Penalize honest uncertainty"),
    L("让一个人的反复补救成为部门的常态", [
      "Make one person’s repeated rescue",
      "the department’s normal way of working"
    ]),
    L("把指南用来事后挑错", "Use these guidelines for retrospective fault-finding"),
    L("做流于形式的评审", "Ceremonial review"),
    L("事无巨细地管控", "Micromanagement")
  ], width = (v) => Math.max(...[v].flat().map((w) => measure(w, NOTE))), head = L("不得", "Must not"), wa = Math.max(...names.slice(0, 3).map(width)), wb = Math.max(...names.slice(3).map(width)), hw = measure(head, LABEL), gap = 60, two = true, whole = hw + 16 + 8 + 22 + (two ? wa + gap + wb : Math.max(wa, wb)), left = 960 - whole / 2, bar = left + hw + 16, colA = bar + 30, colB = two ? colA + wa + gap : colA, rows = L(
    [y + 120, y + 164, y + 208, y + 120, y + 164],
    [y + 130, y + 186.5, y + 243, y + 170, y + 243]
  ), last = two ? rows[2] : rows[4];
  force("must", bar, (rows[0] + last) / 2, last - rows[0] + 40, n);
  nameText(head, bar - 16, (rows[0] + last) / 2, { align: "right", alpha: n });
  names.forEach(
    (name, i) => nameText(name, i < 3 ? colA : colB, rows[i], {
      align: "left",
      alpha: q * listArrive(t, items, i),
      size: NOTE,
      set: "not"
    })
  );
}
var CASE = L(
  { x: [720, 1200, 960], y: [410, 410, 524], w: 290 },
  { x: [815, 1105, 670, 960, 1250], y: [410, 410, 524, 524, 524], w: 260 }
);
var CASE_H = 84;
var REP = { x: 960, repair: 670 };
var WAY_TOP = CASE.y.at(-1) + CASE_H / 2;
function repairStage(s, t, q) {
  if (q <= 0) return;
  const [conflict, short, stall, should, repair, blame] = ids40(s, [
    "conflict",
    "short",
    "stall",
    "should",
    "repair",
    "blame"
  ]);
  if (en) {
    const named = [conflict, at(s, "drift"), short, stall, at(s, "mislead")];
    [
      "Goals conflict",
      "Priorities drift",
      "Resources run short",
      "Decisions stall",
      "Interfaces mislead"
    ].forEach((name, i) => {
      const x = CASE.x[i], y = CASE.y[i], a = q * arrive(t, named[i]);
      box2(x - CASE.w / 2, y - CASE_H / 2, CASE.w, CASE_H, {
        stroke: P.ink,
        width: WEIGHT,
        alpha: q * PLACE * (1 - a),
        radius: 8
      });
      tile(name, x, y, CASE.w, a, { edge: P.unknown, set: "cases", h: CASE_H });
    });
  } else {
    const further = at(s, "further");
    [
      [conflict, "目标冲突"],
      [soon7(s, short, conflict), "资源不足"],
      [soon7(s, stall, short), "决定停滞"]
    ].forEach(
      ([when, name], i) => tile(name, CASE.x[i], CASE.y[i], CASE.w, q * arrive(t, when), {
        edge: P.unknown,
        set: "cases",
        h: CASE_H
      })
    );
    const fx = CASE.x[2] + CASE.w / 2 + 25;
    nameText("其他情形", fx, CASE.y[2] - 30, {
      align: "left",
      alpha: q * arrive(t, further),
      size: NOTE
    });
    ["优先级反复变动", "接口让人误判"].forEach(
      (name, i) => nameText(name, fx, CASE.y[2] + 12 + i * 38, {
        align: "left",
        alpha: q * later(t, further, 0.15 * (i + 1)),
        size: NOTE,
        color: P.muted,
        set: "further"
      })
    );
  }
  const r = q * arrive(t, repair), sh = q * arrive(t, should), b = q * arrive(t, blame), wayAt = L(repair, conflict);
  const row2 = CASE.x.slice(2), rowLeft2 = Math.min(...row2) - CASE.w / 2, rowRight = Math.max(...row2) + CASE.w / 2;
  line(rowLeft2, WAY_TOP, rowRight, WAY_TOP, { color: P.line, width: WEIGHT, alpha: q });
  link(REP.x, WAY_TOP, REP.x, REP.repair - L(40, 56), {
    width: WEIGHT,
    alpha: q * arrive(t, wayAt),
    draw: { t, at: wayAt }
  });
  if (!en) {
    tile("归咎于成员的能力", REP.x - 340, REP.repair, 280, b, { set: "blame" });
    force("should", REP.x - 130 - 30, REP.repair, 64, sh);
    tile("先修复管理体系", REP.x, REP.repair, 260, r, { edge: P.ink });
  } else {
    const parts = [
      "The management system ",
      "should ",
      "be repaired",
      " before a member’s ",
      "capability is blamed"
    ], first = measure(parts.slice(0, 3).join(""), NOTE), wide = Math.max(first, measure(parts.slice(3).join("").trim(), NOTE)) + 2, left = REP.x - (wide + 48) / 2;
    force("should", left - 30, REP.repair, 64, sh);
    box2(left, REP.repair - 48, wide + 48, 96, {
      fill: P.row,
      stroke: P.ink,
      width: WEIGHT,
      alpha: r,
      radius: 8
    });
    builtNote(
      t,
      s,
      [
        ["repair", parts.slice(0, 1)],
        // "before" is said between the two anchors: it joins on its own word, read from the "should" anchor's run (the
        // 035k English reader: taken from "blame", it reached half contrast 0.38 s after "before", while the cue yields).
        ["should", parts.slice(1, 4)],
        ["blame", parts.slice(4)]
      ],
      REP.x,
      REP.repair,
      { centred: true, wholeLines: false, valign: "middle", width: first + 2, alpha: q }
    );
  }
}

// picture/film/scenes/f25/scene.js
var ids41 = (s, names) => names.map((v) => at(s, v));
scenes["25"] = function(s, t) {
  const [
    signal,
    failures,
    first,
    second,
    person,
    urgency,
    recordingFirst,
    controlled,
    managers,
    conflict
  ] = ids41(s, [
    "signal",
    "failures",
    "first",
    "second",
    "person",
    "urgency",
    "recording-first",
    "controlled",
    "managers",
    "conflict"
  ]);
  const repairCut = en ? at(s, "repair") : conflict;
  pointerStage2(s, t, stageOut(t, signal));
  signalStage(s, t, stageIn(t, signal) * stageOut(t, failures));
  threatStage(s, t, stageIn(t, failures) * stageOut(t, first));
  firstStage3(s, t, stageIn(t, first) * stageOut(t, second));
  secondStage(s, t, stageIn(t, second) * stageOut(t, person));
  keepStage(s, t, stageIn(t, person) * stageOut(t, urgency));
  urgencyStage(s, t, stageIn(t, urgency) * stageOut(t, recordingFirst));
  recordStage3(s, t, stageIn(t, recordingFirst) * stageOut(t, controlled));
  verifyStage(s, t, stageIn(t, controlled) * stageOut(t, managers));
  managersStage(s, t, stageIn(t, managers) * stageOut(t, repairCut));
  repairStage(s, t, stageIn(t, repairCut));
};

// picture/film/scenes/f26/stage.js
var ids42 = (s, names) => names.map((v) => at(s, v));

// picture/film/scenes/f26/reach.js
function reachStage(s, t, q) {
  if (q <= 0) return;
  const [reach] = ids42(s, ["reach"]), lead = q * arrive(t, reach);
  dot(REACH2.x, REACH2.base, 7, { color: P.ink, alpha: lead * PLACE });
  nameText(
    L("能够依靠其工作的范围", "The reach of work others can rely on"),
    REACH2.x,
    REACH2.whole,
    {
      alpha: lead,
      size: NOTE,
      color: P.muted
    }
  );
  [
    ["delivery", L("交付：可以依靠的结果", "Delivery")],
    ["methods", L("方法和机制：本人不在也能依靠", "Methods")],
    ["growing", L("培养别人：更多可依靠的人", "More people")]
  ].forEach(([id, name], i) => {
    const said = at(s, id), named = q * arrive(t, said), outer = i === REACH2.rx.length - 1, draw = { t, at: reach + 0.3 * i };
    [1, -1].forEach(
      (side) => path(reachRun(i, side), {
        color: P.ink,
        width: WEIGHT,
        alpha: Math.max(q * (outer ? 1 : PLACE), named),
        draw
      })
    );
    const drop = REACH2.drop + (i === 1 && !en ? 12 : 0);
    nameText(name, REACH2.x, REACH2.base - REACH2.ry[i] + drop, { alpha: named, size: NOTE });
    const way = reachWay(i), length = lengthOf(way), qf = loopPhase(flowingSince(t, said), length);
    if (qf !== null) {
      const [x, y] = along(way, qf).point;
      flowDot(x, y, 6, qf, { color: P.evidence, alpha: named }, length);
    }
  });
}
var REACH2 = { x: 960, base: 670, rx: [250, 440, 630], ry: [120, 230, 340], drop: 34, whole: 290 };
var reachRun = (i, side) => Array.from({ length: ARC_STEPS + 1 }, (_, k) => {
  const a = Math.PI / 2 + side * Math.PI * k / (2 * ARC_STEPS);
  return [REACH2.x + REACH2.rx[i] * Math.cos(a), REACH2.base - REACH2.ry[i] * Math.sin(a)];
});
var reachWay = (i) => [...reachRun(i, 1).reverse(), ...reachRun(i, -1).slice(1)];
var ARC_STEPS = 48;

// picture/film/scenes/f26/ask.js
function askStage2(s, t, q) {
  if (q <= 0) return;
  const [sameQuestion, whoRelies] = ids42(s, ["same-question", "who-relies"]), lead = q * arrive(t, sameQuestion);
  nameText(L("同一个问题", "One question"), 960, 330, { alpha: lead, size: NOTE, color: P.muted });
  nameText(
    L("现在谁能依靠这位成员做过的事", ["who can now rely on what the member did"]),
    960,
    404,
    {
      alpha: q * arrive(t, whoRelies)
    }
  );
  const m = q * arrive(t, whoRelies);
  personMark(760, 596, { alpha: m });
  nameText(L("这位成员", "This member"), 760, 668, { alpha: m, size: NOTE });
  pileMark(1010, 570, 104, 74, 3, { alpha: m });
  if (!en)
    nameText(L("做过的事", "what they did"), 1062, 668, { alpha: m, size: NOTE, color: P.muted });
  link(796, 560, 1010, 604, { width: WEIGHT, alpha: lead, flowing: flowingSince(t, sameQuestion) });
}

// picture/film/scenes/f26/scales.js
function scalesStage(s, t, q) {
  if (q <= 0) return;
  const [
    department,
    piece,
    ,
    apart,
    standard,
    score,
    risk,
    tier,
    ownGrade,
    periodWork,
    grade,
    carry
  ] = ids42(s, [
    "department",
    "piece",
    "member-period",
    "apart",
    "standard",
    "score",
    "risk",
    "tier",
    "own-grade",
    "period-work",
    "grade",
    "carry"
  ]), lead = q * arrive(t, department);
  balanceMark(COL.divider, L(300, 274), { alpha: lead });
  nameText(L("部门", "The department"), COL.divider, L(244, 218), { alpha: lead, size: NOTE });
  line(COL.divider, L(324, 298), COL.divider, 830, { color: P.line, width: WEIGHT, alpha: lead });
  const ap = q * arrive(t, apart);
  nameText(L("分开评判", "Separately"), COL.divider + 16, 420, {
    align: "left",
    alpha: ap,
    size: NOTE,
    color: P.muted
  });
  const pc = q * arrive(t, piece);
  documentMark(COL.work - 28, 454, 56, 70, { alpha: pc, rows: 3 });
  nameText(L("一件工作", "One piece of work"), COL.work, 556, { alpha: pc });
  const memberAt = L(ahead(s, "member-period", 0.6), ahead(s, "member-period", 0.4)), mp = q * arrive(t, memberAt);
  personMark(COL.member, 470, { alpha: mp });
  const span = L(150, 198);
  line(COL.member - span, 516, COL.member + span, 516, { color: P.line, width: WEIGHT, alpha: mp });
  periodTicks(COL.member - span, COL.member + span, 514, { alpha: mp, h: 10 });
  if (en) {
    nameText("A member’s competence and performance", COL.member, 568, { alpha: mp, size: NOTE });
    nameText("over a period", COL.member + span + 16, 516, {
      align: "left",
      alpha: q * arrive(t, overAPeriod(s)),
      size: NOTE
    });
  } else
    nameText(["一位成员一段时期的", "专业能力和工作表现"], COL.member, 568, {
      alpha: mp,
      size: NOTE
    });
  const own = q * arrive(t, standard);
  line(COL.work, 590, COL.work, 620, { color: P.line, width: WEIGHT, alpha: own });
  line(COL.member, 616, COL.member, 624, { color: P.line, width: WEIGHT, alpha: own });
  line(COL.tier, 624, COL.grade, 624, { color: P.line, width: WEIGHT, alpha: own });
  const sc = q * arrive(t, score);
  scaleMark(COL.work, RULER.top + 50, RULER.bottom + 30, 5, { alpha: sc });
  nameText(L("工作评分", "A work score"), COL.work, 756, { alpha: sc });
  if (en) {
    const lines = ["One piece of work’s", "delivery risk"];
    growName(t, lines, [risk, partTimes(s, "risk", lines)[1]], COL.work, 782, {
      alpha: q,
      size: NOTE,
      valign: "top",
      align: "center",
      build: true,
      width: Math.max(...lines.map((v) => measure(v, NOTE))) + 2
    });
  } else
    nameText("一件工作的交付风险", COL.work, 782, {
      alpha: q * arrive(t, risk),
      size: NOTE,
      valign: "top"
    });
  const tr = q * arrive(t, tier);
  scaleMark(COL.tier, RULER.top + 50, RULER.bottom + 30, 5, { alpha: tr });
  nameText(L("评定等级", "A tier"), COL.tier, 756, { alpha: tr });
  nameText(L("一个时期的工作", "One period’s work"), COL.tier, 794, {
    alpha: q * arrive(t, periodWork),
    size: NOTE
  });
  nameText(L("按成员本人的职级", "At the member’s own grade"), COL.tier, 814, {
    alpha: q * arrive(t, ownGrade),
    size: NOTE,
    color: P.muted,
    valign: "top"
  });
  const gr = q * arrive(t, grade);
  scaleMark(COL.grade, RULER.top + 50, RULER.bottom + 30, 8, { alpha: gr });
  nameText(L("职级", "A grade"), COL.grade, 756, { alpha: gr });
  nameText(
    L(
      ["已经证明能够", "可靠承担的责任"],
      "The responsibility the member has shown they can reliably carry"
    ),
    COL.grade,
    782,
    { alpha: q * arrive(t, carry), size: NOTE, valign: "top", width: L(Infinity, 380) }
  );
}
var COL = {
  work: L(560, 565),
  divider: L(840, 777),
  member: L(1260, 1188),
  tier: L(1120, 990),
  grade: L(1400, 1386)
};
var RULER = { top: 590, bottom: 690 };
var overAPeriod = (s) => partTimes(s, "member-period", ["A member’s competence and performance", "over a period"])[1];

// picture/film/scenes/f26/scene.js
var PERIOD = { y: 600, from: 660, to: 1180 };
function periodStage(s, t, q) {
  if (q <= 0) return;
  const [period, researcher, assessed] = ids42(s, ["period", "researcher", "assessed"]), lead = q * Math.max(opens(t, s), arrive(t, period));
  illustrative(lead);
  line(420, PERIOD.y, 1500, PERIOD.y, { color: P.line, width: WEIGHT, alpha: lead });
  periodTicks(PERIOD.from, PERIOD.to, PERIOD.y, { alpha: lead });
  nameText(L("这一时期", "The period"), (PERIOD.from + PERIOD.to) / 2, 648, { alpha: lead });
  const r = q * arrive(t, researcher);
  personMark(560, 430, { alpha: r });
  nameText(L("研究员", "The researcher"), 560, 498, { alpha: r });
  [790, 860, 930, 1e3].forEach((x) => documentMark(x - 24, 520, 48, 60, { alpha: r, rows: 2 }));
  nameText(L("研究员的工作", "The researcher’s work"), 895, 482, { alpha: r });
  const a = q * arrive(t, assessed);
  link(PERIOD.to, PERIOD.y - 22, 1290, 450, {
    width: WEIGHT,
    alpha: a,
    draw: { t, at: assessed },
    route: "vh",
    end: false
  });
  balanceMark(1340, 450, { alpha: a });
  nameText(L("接受评定", "Assessed"), 1340, 520, { alpha: a });
  extensionTag(1460, 370, a);
}
var GROW = { grade: 700, tier: 1220, top: 296, bottom: 708, names: 752 };
function growthStage(s, t, q) {
  if (q <= 0) return;
  const [tierHelp] = ids42(s, ["tier-help"]), lead = q * arrive(t, tierHelp), growAt = saidAt(s, "tier-help", L("成长", "grow"));
  scaleMark(GROW.grade, GROW.top, GROW.bottom, 8, { alpha: lead, tick: 14 });
  scaleMark(GROW.tier, GROW.top, GROW.bottom, 5, { alpha: lead, tick: 18 });
  nameText(L("职级", "A grade"), GROW.grade, GROW.names, { alpha: lead, size: NOTE });
  nameText(L("评定等级", "A tier"), GROW.tier, GROW.names, { alpha: lead, size: NOTE });
  const span = GROW.bottom - GROW.top;
  [GROW.grade, GROW.tier].forEach((x, i) => {
    const qf = loopPhase(flowingSince(t, tierHelp) + i * 0.4, span);
    if (qf !== null)
      flowDot(x, GROW.bottom - qf * span, 6, qf, { color: P.evidence, alpha: lead }, span);
  });
  nameText(L("帮助每位成员成长", "They help each member grow"), 960, 244, {
    alpha: q * arrive(t, growAt)
  });
}
var REST_X = [760, 960, 1160];
function restStage(s, t, q) {
  if (q <= 0) return;
  const [allThree, did] = ids42(s, ["all-three", "did"]), lead = q * arrive(t, allThree), DY = 30;
  [5, 5, 8].forEach((n, i) => scaleMark(REST_X[i], 290 + DY, 382, n, { alpha: lead }));
  [L("工作评分", "A work score"), L("评定等级", "A tier"), L("职级", "A grade")].forEach(
    (v, i) => nameText(v, REST_X[i], 426 + DY, { alpha: lead, size: NOTE, set: "three" })
  );
  const d = q * arrive(t, did);
  for (const x of REST_X)
    link(x, 456 + DY, x, 486 + DY, { width: WEIGHT, alpha: d, draw: { t, at: did }, end: false });
  line(REST_X[0], 486 + DY, REST_X[2], 486 + DY, { color: P.line, width: WEIGHT, alpha: d });
  link(960, 486 + DY, 960, 520 + DY, { width: WEIGHT, alpha: d, draw: { t, at: did }, end: false });
  pileMark(912, 540 + DY, 84, 62, 3, { alpha: lead });
  nameText(L("成员做过的工作", "Work the member did"), 960, 640 + DY, { alpha: lead });
}
var FLOW = {
  y: L(524, 520),
  records: L(654, 622),
  tier: L(861, 806),
  periods: L([1020, 1090, 1160], [972, 1042, 1112]),
  carried: L(1224, 1192),
  grade: L(1334, 1359),
  top: L(306, 316)
};
var RECORDS_NAME = L("工作记录", "Work records");
var GRADE_NAME = L("职级的变化", "A change of grade");
function flowStage(s, t, q) {
  if (q <= 0) return;
  const [oneWay, records, supportsTier, carried, gradeChange, onePiece, inPlace, onePeriod] = ids42(
    s,
    [
      "one-way",
      "records",
      "supports-tier",
      "carried",
      "grade-change",
      "one-piece",
      "in-place",
      "one-period"
    ]
  ), lead = q * arrive(t, oneWay);
  link(FLOW.records + L(0, 44), FLOW.y, FLOW.grade - 28, FLOW.y, {
    width: WEIGHT,
    alpha: lead,
    flowing: flowingSince(t, oneWay) + 0.4,
    end: false
  });
  const head = (FLOW.records - measure(RECORDS_NAME) / 2 + FLOW.grade + measure(GRADE_NAME) / 2) / 2;
  nameText(L("证据只单向支撑", "Evidence flows one way"), head, FLOW.top, { alpha: lead });
  const r = q * arrive(t, records);
  recordMark(FLOW.records - 32, FLOW.y - 40, 64, 80, { alpha: r, rows: 3 });
  nameText(RECORDS_NAME, FLOW.records, FLOW.y + 96, { alpha: r });
  const st = q * arrive(t, supportsTier);
  scaleMark(FLOW.tier, FLOW.y - 60, FLOW.y + 60, 5, { alpha: st, lit: 2 });
  nameText(L("评定等级", "A tier"), FLOW.tier, FLOW.y + 96, { alpha: st });
  const p = q * arrive(t, ahead(s, "periods", 0.2));
  scalesMark(FLOW.periods, FLOW.y - 60, FLOW.y - 4, 5, { alpha: p, lit: [2, 1, 1], tick: 10 });
  line(FLOW.periods[0] - 14, FLOW.y - 4, FLOW.periods[2] + 14, FLOW.y - 4, {
    color: P.ink,
    width: WEIGHT,
    alpha: p
  });
  nameText(
    L("几个时期的评定等级", "Tiers over several periods"),
    FLOW.periods[1],
    L(FLOW.y + 100, FLOW.y + 50),
    {
      alpha: p,
      size: NOTE,
      valign: L("middle", "top")
    }
  );
  const carriedAt = en ? carried : early(s, "carried", { start: true }), c = q * arrive(t, carriedAt);
  gearMark(FLOW.carried, FLOW.y - 110, 22, { alpha: c, turn: turning(t, carriedAt) });
  link(FLOW.carried, FLOW.y - 82, FLOW.carried, FLOW.y - 6, {
    width: WEIGHT,
    alpha: q * arrive(t, carried),
    draw: { t, at: carried },
    end: false
  });
  builtLabel(
    t,
    L(["实际承担的责任"], ["The responsibility", "actually carried"]),
    [carriedAt, ...en ? [saidAt(s, "carried", "actually carried")] : []],
    FLOW.carried - 46,
    FLOW.y - 110,
    { align: "right", alpha: q, size: NOTE }
  );
  const g = q * arrive(t, early(s, "grade-change", { start: true }));
  scaleMark(FLOW.grade, FLOW.y - 60, FLOW.y + 60, 8, { alpha: g });
  dot(FLOW.grade, FLOW.y + 9, 9, { color: P.ink, alpha: g });
  dot(FLOW.grade, FLOW.y - 8, 9, { color: P.ink, alpha: q * later(t, gradeChange, 0.5) });
  nameText(GRADE_NAME, FLOW.grade, FLOW.y + 96, { alpha: g });
  const one = q * arrive(t, onePiece), ip = q * arrive(t, inPlace), SH = FLOW.y + 190;
  documentMark(FLOW.records - 22, SH - 28, 44, 56, { alpha: one, rows: 2 });
  nameText(L("一件工作", "One piece of work"), FLOW.records - 40, SH, {
    align: "right",
    alpha: one,
    size: NOTE
  });
  link(FLOW.records + 30, SH, FLOW.tier, FLOW.y + 134, {
    width: WEIGHT,
    alpha: one,
    draw: { t, at: onePiece },
    route: "hv"
  });
  const x1 = (FLOW.records + 30 + FLOW.tier) / 2;
  cross(x1, SH, 26, { alpha: q * later(t, inPlace, 0.2), width: WEIGHT });
  nameText(L("代替整个时期的记录", "In place of the period’s records"), x1, SH + 46, {
    alpha: ip,
    size: NOTE,
    valign: "top"
  });
  const op = q * arrive(t, onePeriod);
  scaleMark(FLOW.periods[1], SH - 28, SH + 28, 5, { alpha: op, lit: 1, tick: 10 });
  link(FLOW.periods[1] + 24, SH, FLOW.grade, FLOW.y + 134, {
    width: WEIGHT,
    alpha: op,
    draw: { t, at: onePeriod },
    route: "hv"
  });
  const x2 = (FLOW.periods[1] + 24 + FLOW.grade) / 2;
  cross(x2, SH, 26, { alpha: q * later(t, onePeriod, 0.4), width: WEIGHT });
  nameText(L("凭一个时期确定职级", "Grade from one period"), x2, SH + 46, {
    alpha: op,
    size: NOTE,
    valign: "top"
  });
}
var AUTH = { grade: 960, carry: 840, seal: 1080, low: 620 };
function authorityStage(s, t, q) {
  if (q <= 0) return;
  const [gradeShows, authorized, canCarry, grants] = ids42(s, [
    "grade-shows",
    "authorized",
    "can-carry",
    "grants"
  ]), lead = q * arrive(t, gradeShows);
  scaleMark(AUTH.grade, 280, 530, 8, { alpha: lead, lit: 4, tick: 22 });
  nameText(L("职级", "A grade"), AUTH.grade, 242, { alpha: lead });
  const carryAt = early(s, "can-carry", { start: true }), sealAt = early(s, "authorized", { start: true }), c = q * arrive(t, carryAt), gear = en ? c : q * Math.max(PLACE * arrive(t, sealAt), arrive(t, carryAt));
  link(AUTH.grade - 28, 430, AUTH.carry, AUTH.low - 40, {
    width: WEIGHT,
    alpha: c,
    draw: { t, at: carryAt },
    route: "hv"
  });
  gearMark(AUTH.carry, AUTH.low, 28, { alpha: gear, turn: turning(t, carryAt) });
  nameText(
    L("能够承担的责任", ["The responsibility", "a member can carry"]),
    AUTH.carry - 40,
    AUTH.low + 50,
    { alpha: c, size: NOTE, valign: "top" }
  );
  const a = q * (en ? Math.max(placeFor(P.authority) * arrive(t, sealAt), arrive(t, authorized)) : arrive(t, sealAt)), both = Math.max(authorized, canCarry);
  sealMark(AUTH.seal, AUTH.low, 26, { alpha: a });
  builtLabel(
    t,
    L(["经授权的负责人指派时"], ["The authorized", "owner assigns it"]),
    en ? [saidAt(s, "authorized", "the authorized"), saidAt(s, "authorized", "owner assigns it")] : [sealAt],
    L(AUTH.seal, AUTH.seal + 40),
    AUTH.low + 50,
    { alpha: q, size: NOTE, color: P.authority, valign: "top" }
  );
  link(AUTH.seal - 32, AUTH.low, AUTH.carry + 46, AUTH.low, {
    color: P.authority,
    width: WEIGHT,
    alpha: q * arrive(t, both),
    draw: { t, at: both }
  });
  const g = q * arrive(t, grants);
  link(AUTH.grade + 28, 430, AUTH.seal + 32, AUTH.low, {
    width: WEIGHT,
    alpha: g,
    draw: { t, at: grants },
    route: "hvh",
    mid: 1200
  });
  cross(1110, 430, 26, { alpha: q * later(t, grants, 0.3), width: WEIGHT });
  nameText(L("授予权限", "Grant authority"), 1110, 390, { alpha: g, size: NOTE });
}
var BAND2 = { left: 300, right: 1620, top: 330, bottom: 700 };
var GRADE_X = [...Array(8)].map((_, k) => BAND2.left + (BAND2.right - BAND2.left) / 8 * (k + 0.5));
var GRADES = L(
  ["学徒", "专员", "初级", "中级", "高级", "资深", "专家", "首席"],
  ["Apprentice", "Associate", "Junior", "Intermediate", "Senior", "Staff", "Expert", "Chief"]
);
var BANDS = L(["器", "术", "法", "道"], ["Tools", "Craft", "Method", "Direction"]);
function bandsStage(s, t, q) {
  if (q <= 0) return;
  const [eight, ...bands] = ids42(s, ["eight", "tools", "craft", "method", "direction"]), lead = q * arrive(t, eight), w = (BAND2.right - BAND2.left) / 4;
  stroke(
    () => {
      for (let k = 0; k <= 4; k++) {
        ctx.moveTo(BAND2.left + k * w, BAND2.top);
        ctx.lineTo(BAND2.left + k * w, BAND2.bottom);
      }
    },
    { color: P.line, width: WEIGHT, alpha: lead }
  );
  BANDS.forEach(
    (v, i) => nameText(v, BAND2.left + w * (i + 0.5), 384, { alpha: q * arrive(t, bands[i]), set: "bands" })
  );
  const shown = GRADE_X.map(
    (_, k) => q * (k ? later(t, eight, L(0.22, 0.14) * k) : arrive(t, eight))
  );
  gradeSteps(GRADE_X, 606, 16, 104, { shown });
  GRADES.forEach(
    (v, k) => nameText(v, GRADE_X[k] + (en && k === 3 ? -12 : 0), 664, {
      alpha: shown[k],
      size: NOTE,
      set: "grades"
    })
  );
}
var AG = { agent: L(740, 684), work: L(1140, 1084), member: L(940, 884), y: 435, low: 655 };
function agentsStage(s, t, q) {
  if (q <= 0) return;
  const [withAgents, counts, boundary, checked, answers] = ids42(s, [
    "with-agents",
    "counts",
    "boundary",
    "checked",
    "answers"
  ]), lead = q * arrive(t, withAgents);
  agentMark(AG.agent, AG.y, { alpha: lead, size: 1.6 });
  nameText(L("智能体", "Agents"), AG.agent, AG.y + 64, { alpha: lead, size: NOTE });
  link(AG.agent + 46, AG.y, AG.work - 50, AG.y, {
    width: WEIGHT,
    alpha: lead,
    draw: { t, at: withAgents }
  });
  documentMark(AG.work - 36, AG.y - 58, 72, 96, { alpha: lead, rows: 3 });
  agentMark(AG.work + 40, AG.y + 30, { alpha: lead, size: 0.6 });
  nameText(L("完成的工作", "Work done with Agents"), AG.work, AG.y - 90, {
    alpha: lead,
    size: NOTE
  });
  const memberAt = L(early(s, "boundary", { start: true }), counts);
  personMark(AG.member, AG.low, { alpha: q * arrive(t, memberAt) });
  nameText(L("成员", "The member"), AG.member, AG.low + 70, { alpha: q * arrive(t, memberAt) });
  nameText(L("为它负责", "Answers for it"), AG.member, AG.low + 112, {
    alpha: q * arrive(t, answers),
    color: P.authority,
    size: NOTE
  });
  const b = q * arrive(t, boundary);
  boundaryFrame(AG.agent - 90, AG.y - 70, AG.agent + 90, AG.y + 102, {
    alpha: L(b, q * arrive(t, counts))
  });
  link(AG.member - 34, AG.low, AG.agent - 100, AG.y + 102, {
    width: WEIGHT,
    alpha: Math.min(b, q * arrive(t, memberAt)),
    draw: { t, at: Math.max(boundary, memberAt) },
    route: "hv"
  });
  if (en) nameText("Set its boundary", AG.agent, AG.y - 104, { alpha: b, size: NOTE });
  else nameText("划定了边界", AG.agent + 40, AG.y + 128, { align: "left", alpha: b, size: NOTE });
  const c = q * arrive(t, checked);
  link(AG.work, AG.y + 46, AG.work, AG.low - 34, {
    width: WEIGHT,
    alpha: c,
    draw: { t, at: checked }
  });
  check(AG.work, AG.y + 160, 30, { alpha: c, draw: { t, at: checked }, width: WEIGHT });
  nameText(L("检查了结果", "Checked what came back"), AG.work - 36, AG.y + 160, {
    align: "right",
    alpha: c,
    size: NOTE
  });
  const k = q * arrive(t, counts);
  pileMark(AG.work - 34, AG.low - 22, 56, 44, 3, { alpha: k });
  nameText(L("成员的工作", "Counts as the member’s"), AG.work + 62, AG.low, {
    align: "left",
    alpha: k,
    size: NOTE
  });
}
scenes["26"] = function(s, t) {
  const [department, allThree, oneWay, gradeShows, eight, withAgents] = [
    "department",
    "all-three",
    "one-way",
    "grade-shows",
    "eight",
    "with-agents"
  ].map((v) => at(s, v));
  const scalesCut = L(department, at(s, "department", { end: true }));
  const growthCut = at(s, "tier-help"), reachCut = at(s, "reach"), askCut = at(s, "same-question");
  periodStage(s, t, stageOut(t, growthCut));
  growthStage(s, t, stageIn(t, growthCut) * stageOut(t, reachCut));
  reachStage(s, t, stageIn(t, reachCut) * stageOut(t, askCut));
  askStage2(s, t, stageIn(t, askCut) * stageOut(t, scalesCut));
  scalesStage(s, t, stageIn(t, scalesCut) * stageOut(t, allThree));
  restStage(s, t, stageIn(t, allThree) * stageOut(t, oneWay));
  flowStage(s, t, stageIn(t, oneWay) * stageOut(t, gradeShows));
  authorityStage(s, t, stageIn(t, gradeShows) * stageOut(t, eight));
  bandsStage(s, t, stageIn(t, eight) * stageOut(t, withAgents));
  agentsStage(s, t, stageIn(t, withAgents));
};

// picture/film/scenes/f27/a.js
var ids43 = (s, names) => names.map((v) => at(s, v));
var widest16 = (vs, size = LABEL) => Math.max(...vs.flat().map((v) => measure(v, size)));
function evidenceStage(s, t, q) {
  if (q <= 0) return;
  const [evidence, record, second] = ids43(s, ["evidence", "record", "second"]), lead = q * Math.max(opens(t, s), arrive(t, evidence)), dx = L(0, -60);
  nameText(L("证据", "Evidence"), 960 + dx, 312, { alpha: lead });
  recordMark(880 + dx, 350, 160, 290, { alpha: lead, rows: 4 });
  const r = q * arrive(t, record);
  nameText(L("能够打开的记录", "A record"), 960 + dx, 684, { alpha: r, size: NOTE });
  const a = q * arrive(t, second);
  personMark(660 + dx, 490, { alpha: a * 0.62 });
  personMark(1260 + dx, 490, { alpha: a });
  nameText(L("第二位评定人", "A second assessor can open"), 1260 + dx, 560, {
    alpha: a,
    size: NOTE,
    valign: "top"
  });
  link(1226 + dx, 476, 1048 + dx, 476, {
    width: WEIGHT,
    alpha: q * arrive(t, Math.max(second, record)),
    draw: { t, at: Math.max(second, record) }
  });
}
var kindsCut = (s) => en ? thoughtStart(at(s, "nine")) : at(s, "nine");
function kindsStage(s, t, q) {
  if (q <= 0) return;
  const [, ...kinds] = ids43(s, ["nine", "delegation-records", "states", "predictions"]), lead = q * arrive(t, kindsCut(s));
  const page = { x: 790, y: L(290, 330), w: 340, h: 410 }, rowY = (k) => page.y + 42 + k * 41;
  documentMark(page.x, page.y, page.w, page.h, { alpha: lead, rows: 0 });
  if (en)
    tile(PAGES[7][1], page.x + page.w / 2, page.y - 130, 384, lead, {
      edge: P.authority,
      h: 72,
      set: "pages"
    });
  const [d, st, pr] = kinds.map((v) => q * arrive(t, v)), named = { 0: d, 1: st, 3: pr };
  for (let k = 0; k < 9; k++)
    line(page.x + 26, rowY(k), page.x + page.w - (k % 2 ? 76 : 50), rowY(k), {
      color: P.ink,
      width: WEIGHT,
      alpha: named[k] ?? lead
    });
  nameText(
    L("九类这样的记录", "Nine kinds of such record"),
    page.x + page.w / 2,
    page.y + page.h + 40,
    { alpha: lead }
  );
  dot(page.x + page.w - 30, rowY(0), 6, { color: P.evidence, alpha: d });
  nameText(
    L("委托和验收记录", "Delegation and acceptance records"),
    page.x + page.w / 2,
    page.y - 36,
    { alpha: d, size: NOTE, set: "kinds" }
  );
  dot(page.x + page.w - 56, rowY(1), 6, { color: P.evidence, alpha: st });
  line(page.x + page.w + 14, rowY(1), page.x + page.w + 50, rowY(1), {
    color: P.line,
    width: WEIGHT,
    alpha: st
  });
  nameText(L("交付状态", "Delivery states"), page.x + page.w + 64, rowY(1), {
    align: "left",
    alpha: st,
    size: NOTE,
    set: "kinds"
  });
  dot(page.x + page.w - 56, rowY(3), 6, { color: P.evidence, alpha: pr });
  line(page.x - 14, rowY(3), page.x - 50, rowY(3), { color: P.line, width: WEIGHT, alpha: pr });
  nameText(
    L(["在结果出来之前", "记下的预测"], ["Predictions recorded", "before the result"]),
    page.x - 64,
    rowY(3),
    { align: "right", alpha: pr, size: NOTE, set: "kinds" }
  );
}
function leadsStage2(s, t, q) {
  if (q <= 0) return;
  const items = ids43(s, ["self", "titles", "demos", "tool-lists", "unchecked"]), [leads, notEvidence] = ids43(s, ["leads", "not-evidence"]), lead = q * arrive(t, items[0]);
  const tiles = [
    L("自我描述", "Self-description"),
    L("头衔", "Titles"),
    L("演示", "Demonstrations"),
    L("工具清单", "Tool lists"),
    L(
      ["成员没有核实的事实", "或智能体的输出"],
      ["Facts or Agent output", "the member did not check"]
    )
  ], w = Math.max(240, Math.max(...tiles.slice(0, 4).map((v) => widest16([v], NOTE))) + 56), w5 = widest16([tiles[4]], NOTE) + 56, h = 92, gap = 28, rows = [370, 482, 594], xs = [960 - (w + gap) / 2, 960 + (w + gap) / 2, 960 - (w + gap) / 2, 960 + (w + gap) / 2, 960], ys = [rows[0], rows[0], rows[1], rows[1], rows[2]], widths = [w, w, w, w, w5], left = 960 - w - gap / 2, spine = left - 24, end = 686;
  line(spine, rows[0] - h / 2, spine, rows[0] + h / 2 + 10, {
    color: P.line,
    width: WEIGHT,
    alpha: lead
  });
  line(spine, rows[0] + h / 2 + 10, spine, end, { color: P.line, width: WEIGHT, alpha: lead });
  [
    [rows[0], left + 2 * w + gap, lead],
    [rows[1], xs[3], q * arrive(t, items[2] + 0.3)],
    [rows[2], 940, q * arrive(t, items[4] + 0.3)]
  ].forEach(
    ([y, right, a]) => line(spine, y + h / 2 + 10, right, y + h / 2 + 10, { color: P.line, width: WEIGHT, alpha: a })
  );
  tiles.forEach((v, i) => {
    const a = q * listArrive(t, items, i);
    box2(xs[i] - widths[i] / 2, ys[i] - h / 2, widths[i], h, {
      fill: P.row,
      stroke: P.line,
      width: WEIGHT,
      alpha: a
    });
    nameText(v, xs[i], ys[i], { alpha: a, size: NOTE, set: "leads" });
  });
  const l = q * arrive(t, leads);
  link(spine, end, L(904, 896), end, {
    width: WEIGHT,
    alpha: l,
    draw: { t, at: leads },
    end: false
  });
  nameText(L("线索", "Leads"), 960, end, { alpha: l });
  ruleRow(L("证据", "Evidence"), 960, 776, q * arrive(t, notEvidence), {
    kind: "refused",
    size: LABEL
  });
}
var SHELF_X = [960, 640, 1280, 960];
var SHELF_Y = [L(290, 270), L(290, 270), L(290, 270), L(540, 584)];
var CARD6 = { w: 150, h: 140 };
function shelfStage(s, t, q) {
  if (q <= 0) return;
  const [leftBy, such, ...cards] = ids43(s, [
    "left-by",
    "such",
    "delegation",
    "decision-record",
    "hypothesis",
    "check"
  ]), lead = q * arrive(t, Math.min(cards[0], leftBy));
  illustrative(lead);
  const headY = L(510, 524);
  nameText(L("研究员这一时期留下的", "All left by this period’s work"), 900, headY, {
    alpha: q * arrive(t, leftBy)
  });
  extensionTag(L(1060, 1152), headY, q * arrive(t, leftBy), "left");
  const names = [
    L("委托", "The delegation"),
    L("决定记录", "The decision record"),
    L("事先写下的假设", "Hypothesis written down in advance"),
    L("提示历史数值改动的检查", "The check that flags changes to historical values")
  ];
  const times = cards.map(
    (when, i) => en ? i === 2 ? early(s, "hypothesis", { start: true }) : when : i < 3 ? early(s, ["delegation", "decision-record", "hypothesis"][i], { start: true }) : when
  );
  cards.forEach((_, i) => {
    const when = times[i], named = q * arrive(t, when), a = i < 3 ? named : q * Math.max(PLACE * arrive(t, times[L(2, 0)]), arrive(t, when)), x = SHELF_X[i] - CARD6.w / 2, y = SHELF_Y[i], cx = SHELF_X[i];
    const ch = CARD6.h;
    box2(x, y, CARD6.w, ch, { fill: P.row, stroke: P.ink, width: WEIGHT, alpha: a, radius: 6 });
    if (i === 0) {
      for (const k2 of [1, 2, 3])
        line(x + 18, y + ch * k2 / 4, x + CARD6.w - 18, y + ch * k2 / 4, {
          color: P.line,
          width: WEIGHT,
          alpha: a
        });
      box2(x + 22, y + ch * 3 / 4 + 10, 8, ch / 4 - 20, { fill: P.unknown, alpha: a, radius: 2 });
    } else if (i === 1) {
      line(x + 24, y + 34, x + CARD6.w - 24, y + 34, {
        color: P.authority,
        width: WEIGHT,
        alpha: a
      });
      line(x + 24, y + 34, x + 24, y + 50, { color: P.authority, width: WEIGHT, alpha: a });
      line(x + CARD6.w - 24, y + 34, x + CARD6.w - 24, y + 50, {
        color: P.authority,
        width: WEIGHT,
        alpha: a
      });
      for (const k2 of [0, 1, 2])
        line(x + 30, y + 72 + k2 * 26, x + (k2 % 2 ? 96 : 120), y + 72 + k2 * 26, {
          color: P.evidence,
          width: WEIGHT,
          alpha: a
        });
    } else if (i === 2) {
      for (const k2 of [0, 1])
        line(x + 30, y + 40 + k2 * 30, x + (k2 ? 96 : 120), y + 40 + k2 * 30, {
          color: P.evidence,
          width: WEIGHT,
          alpha: a
        });
      line(x + 22, y + 116, x + CARD6.w - 22, y + 116, { color: P.line, width: WEIGHT, alpha: a });
      line(x + 52, y + 102, x + 52, y + 130, { color: P.evidence, width: WEIGHT, alpha: a });
      line(x + 108, y + 102, x + 108, y + 130, { color: P.ink, width: WEIGHT, alpha: a });
    } else {
      tableMark(x + 22, y + 34, 84, 72, { alpha: a, rows: 2, cols: 2 });
      line(x + 28, y + 70, x + 100, y + 70, { color: P.unknown, width: WEIGHT, alpha: a });
      line(x + 124, y + 40, x + 124, y + 100, { color: P.unknown, width: WEIGHT, alpha: a });
    }
    nameText(names[i], cx, y + ch + 14, { alpha: named, size: NOTE, valign: "top" });
  });
  const k = q * arrive(t, such);
  const such_ = L("这样的记录", "Records of that kind"), half = measure(such_, LABEL) / 2 + 18, ly = L(784, 812);
  line(560, ly, 960 - half, ly, { color: P.evidence, width: WEIGHT, alpha: k });
  line(960 + half, ly, 1360, ly, { color: P.evidence, width: WEIGHT, alpha: k });
  nameText(such_, 960, ly, { alpha: k, color: P.evidence });
}

// picture/film/scenes/f27/b.js
var ids44 = (s, names) => names.map((v) => at(s, v));
var OWN = { left: 530, right: 710, rows: [360, 430, 500, 570, 640], step: 700 };
var OTHER = { left: 1310, right: 1490, rows: [280, 350, 420, 490, 560], step: 620 };
function tiersStage(s, t, q) {
  if (q <= 0) return;
  const [readAt, b, c, d, different, compared] = ids44(s, [
    "read-at",
    "b",
    "c",
    "d",
    "different",
    "compared"
  ]), lead = q * arrive(t, readAt);
  tierRails(OWN.left, OWN.right, OWN.rows[0] - 35, OWN.step, OWN.rows, { alpha: lead });
  line(OWN.left - 20, OWN.step, OWN.right + 20, OWN.step, {
    color: P.ink,
    width: WEIGHT,
    alpha: lead
  });
  nameText(L("成员本人的职级", "The member’s own grade"), (OWN.left + OWN.right) / 2, 742, {
    alpha: lead,
    size: NOTE
  });
  const bb = q * arrive(t, b);
  nameText(
    L("本职级预期的表现", ["The performance", "the grade expects"]),
    OWN.right + 34,
    OWN.rows[2],
    { align: "left", alpha: bb, size: NOTE }
  );
  const pass2 = q * arrive(t, c), passY = (OWN.rows[3] + OWN.rows[4]) / 2;
  line(OWN.left - 16, passY, OWN.right + 16, passY, { color: P.ink, width: WEIGHT, alpha: pass2 });
  nameText(L("及格线", "The passing line"), OWN.right + 34, passY - 14, {
    align: "left",
    alpha: pass2,
    size: NOTE
  });
  nameText(L("低于及格线", "Falls below it"), OWN.right + 34, OWN.rows[4] + 10, {
    align: "left",
    alpha: q * arrive(t, d),
    size: NOTE,
    color: P.unknown
  });
  const o = q * arrive(t, different);
  tierRails(OTHER.left, OTHER.right, OTHER.rows[0] - 35, OTHER.step, OTHER.rows, { alpha: lead });
  line(OTHER.left - 20, OTHER.step, OTHER.right + 20, OTHER.step, {
    color: P.ink,
    width: WEIGHT,
    alpha: lead
  });
  nameText(
    L("不同职级的评定等级", "Tiers at different grades"),
    (OTHER.left + OTHER.right) / 2,
    662,
    { alpha: o, size: NOTE }
  );
  const k = q * arrive(t, compared), from = OWN.right + 34 + measure(L("本职级预期的表现", "the grade expects"), NOTE) + 14;
  link(from, OWN.rows[2], OTHER.left - 14, OTHER.rows[2], {
    width: WEIGHT,
    alpha: k,
    draw: { t, at: compared },
    route: "hvh",
    mid: 1160
  });
  cross(1160, 460, 26, { alpha: q * later(t, compared, 0.3), width: WEIGHT });
  nameText(L("相比较", "Compared"), 1186, 460, { align: "left", alpha: k, size: NOTE });
}
var COND_X2 = L([1008, 628, 1388], [1003, 486, 1518]);
var D_TILE = { x: COND_X2[0], y: 690 };
function dStage(s, t, q) {
  if (q <= 0) return;
  const [any, whatever, isD, requirement, , improvement, unmet, crossed] = ids44(s, [
    "any",
    "whatever",
    "is-d",
    "requirement",
    "unaccepted",
    "improvement",
    "unmet",
    "crossed"
  ]);
  const c1 = q * arrive(t, requirement), c2 = q * arrive(t, improvement), c3 = q * arrive(t, crossed);
  neededRing(COND_X2[0], 330, { alpha: c1 });
  path(
    [
      [COND_X2[1] - 34, 316],
      [COND_X2[1] - 34, 344],
      [COND_X2[1] - 34, 330],
      [COND_X2[1] + 34, 330],
      [COND_X2[1] + 34, 316],
      [COND_X2[1] + 34, 344]
    ],
    { color: P.ink, width: WEIGHT, alpha: c2 }
  );
  dot(COND_X2[1] + 34, 300, 8, { color: P.unknown, alpha: q * arrive(t, unmet) });
  line(COND_X2[2], 296, COND_X2[2], 364, { color: P.ink, width: WEIGHT, alpha: c3 });
  line(COND_X2[2] - 22, 318, COND_X2[2] + 22, 318, {
    color: P.unknown,
    width: WEIGHT,
    alpha: q * arrive(t, crossed)
  });
  line(COND_X2[2] - 22, 342, COND_X2[2] + 22, 342, {
    color: P.unknown,
    width: WEIGHT,
    alpha: q * (en ? arrive(t, saidAt(s, "crossed", "twice")) : later(t, crossed, 0.3))
  });
  const col = L(330, 360);
  builtNote(
    t,
    s,
    [
      [
        "requirement",
        L(["任务涉及的本职级要求"], ["A requirement ", "the period’s ", "assignments touched"])
      ],
      [
        "unaccepted",
        L(
          ["至少有一项", "没有被验收并使用的结果"],
          ["has no result ", "that was accepted and used"]
        )
      ]
    ],
    COND_X2[0],
    384,
    // In Chinese 400 px (was 330), where the setter keeps the wrapping rule in two lines, 「任务涉及的本职级要求至少有一项」
    // over 「没有被验收并使用的结果」, without the exception (the labels sheet, row 8; films session, 12:30 on 27 November).
    // Each part joins on its own words, the breaks unchanged: joined whole on the line's first words, 「至少有一项」 stood
    // 1.80 s before its word, before its clause (the Chinese reading of the 85ea26e9 preview, finding 2).
    { centred: true, wholeLines: false, width: L(400, 550), set: "conditions" }
  );
  if (en)
    builtNote(
      t,
      s,
      [
        ["improvement", ["An agreed improvement ", "period ended"]],
        ["unmet", ["with a requirement ", "it named still not met"]]
      ],
      COND_X2[1],
      384,
      {
        centred: true,
        wholeLines: false,
        width: col,
        set: "conditions"
      }
    );
  else {
    nameText("约定的改进期结束时", COND_X2[1], 384, {
      alpha: q * arrive(t, improvement),
      size: NOTE,
      valign: "top",
      set: "conditions"
    });
    nameText("仍有它列明的要求未达到", COND_X2[1], 416, {
      alpha: q * arrive(t, unmet),
      size: NOTE,
      valign: "top",
      set: "conditions"
    });
  }
  if (en)
    builtNote(
      t,
      s,
      [["crossed", ["Crossed the same ", "non-negotiable ", "boundary twice ", "or more"]]],
      COND_X2[2],
      384,
      {
        centred: true,
        wholeLines: false,
        width: 380,
        set: "conditions"
      }
    );
  else
    nameText(["两次或更多次", "越过同一条底线"], COND_X2[2], 384, {
      alpha: q * arrive(t, crossed),
      size: NOTE,
      valign: "top",
      set: "conditions"
    });
  const anyAt = L(any, Math.min(early(s, "any"), ahead(s, "any", 1))), w = q * arrive(t, anyAt);
  [requirement, unmet, crossed].forEach((id, i) => {
    const from = Math.max(id, anyAt);
    link(COND_X2[i], L(516, 520), COND_X2[i], 600, {
      width: WEIGHT,
      alpha: q * arrive(t, from),
      draw: { t, at: from },
      end: false
    });
  });
  line(Math.min(...COND_X2), 600, Math.max(...COND_X2), 600, {
    color: P.line,
    width: WEIGHT,
    alpha: w
  });
  link(D_TILE.x, 600, D_TILE.x, D_TILE.y - 42, {
    width: WEIGHT,
    alpha: w,
    draw: { t, at: anyAt },
    end: false
  });
  if (en)
    nameText("Any of three conditions holds", D_TILE.x, D_TILE.y + 52, {
      alpha: w,
      size: NOTE,
      valign: "top"
    });
  else nameText("任一情形成立", D_TILE.x - 60, 626, { align: "right", alpha: w, size: NOTE });
  const dd = q * arrive(t, L(isD, early(s, "is-d", { start: true })));
  box2(D_TILE.x - 50, D_TILE.y - 38, 100, 76, {
    fill: P.row,
    stroke: P.unknown,
    width: WEIGHT,
    alpha: dd,
    radius: 8
  });
  nameText("D", D_TILE.x, D_TILE.y, { alpha: dd });
  const o = q * arrive(t, whatever);
  pileMark(D_TILE.x + L(10, 70), 228, 48, 36, 3, { alpha: o * 0.62, color: P.evidence });
  nameText(L("其他记录", "The other records"), D_TILE.x + L(-6, 54), 240, {
    align: "right",
    alpha: o,
    size: NOTE,
    color: P.muted
  });
}
var KIND2 = { left: L(741, 700), right: L(921, 880), rows: [330, 400, 470, 540, 610] };
function kindStage(s, t, q) {
  if (q <= 0) return;
  const [adjacent, kind, amount, aboveD, question] = ids44(s, [
    "adjacent",
    "kind",
    "amount",
    "above-d",
    "question"
  ]), lead = q * arrive(t, adjacent), bx = KIND2.right + 42, edge = bx + 74;
  tierRails(KIND2.left, KIND2.right, KIND2.rows[0] - 35, KIND2.rows[4] + 35, KIND2.rows, {
    alpha: lead
  });
  nameText(L("相邻的评定等级之间", "Adjacent tiers"), (KIND2.left + KIND2.right) / 2, 702, {
    alpha: lead,
    size: NOTE
  });
  nameText(L("区别在性质", "Differ in kind"), L(edge, 1180), 330, {
    align: L("left", "center"),
    alpha: q * arrive(t, L(early(s, "kind"), kind))
  });
  refusedName(L("数量", "Amount"), L(edge, 1180), L(630, 590), {
    align: L("left", "center"),
    alpha: q * arrive(t, L(amount, ahead(s, "amount", 0.8))),
    size: NOTE
  });
  const above = q * arrive(t, aboveD), qs = q * arrive(t, question), rail = bx + L(48, 48);
  KIND2.rows.slice(0, 4).forEach((y, i) => questionBox(bx, y, { alpha: q * later(t, question, 0.12 * i) }));
  line(rail, KIND2.rows[0] - 20, rail, KIND2.rows[3] + 20, {
    color: P.ink,
    width: WEIGHT,
    alpha: above
  });
  line(rail - 14, KIND2.rows[0] - 20, rail, KIND2.rows[0] - 20, {
    color: P.ink,
    width: WEIGHT,
    alpha: above
  });
  line(rail - 14, KIND2.rows[3] + 20, rail, KIND2.rows[3] + 20, {
    color: P.ink,
    width: WEIGHT,
    alpha: above
  });
  if (en) {
    nameText("Above D", bx + 74, KIND2.rows[3], {
      align: "left",
      alpha: above,
      size: NOTE,
      color: P.muted
    });
    nameText(
      "Each tier answers one yes-or-no question",
      bx + 74,
      (KIND2.rows[1] + KIND2.rows[2]) / 2,
      {
        align: "left",
        width: 260,
        alpha: qs,
        size: NOTE
      }
    );
  } else {
    const mid = (KIND2.rows[1] + KIND2.rows[2]) / 2, em = labelSize(NOTE), step = em * LEADING, answer = ["对应一个问题，", "答案只有是或否"];
    nameText("D 之上，每个评定等级", edge, mid - step, { align: "left", alpha: above, size: NOTE });
    growName(t, answer, partTimes(s, "question", answer), edge, mid - em / 2, {
      alpha: q,
      size: NOTE,
      valign: "top",
      align: "left",
      build: true,
      width: Math.max(...answer.map((v) => measure(v, NOTE))) + 2
    });
  }
}
var SLOT_X = L([800, 966, 1132, 1298], [775, 965, 1155, 1345]);
var ROW2 = { c: L(484, 474), b: L(672, 634) };
var ASK_X = L(640, 570);
function withinStage(s, t, q) {
  if (q <= 0) return;
  const [within5, forC, everyReq, forB, eachReq, ownJudgment] = ids44(s, [
    "within",
    "for-c",
    "every-req",
    "for-b",
    "each-req",
    "own-judgment"
  ]), lead = q * arrive(t, within5);
  nameText(L("在本职级之内", "Within the member’s grade"), 1060, ROW2.c - L(104, 95), {
    alpha: lead
  });
  const gy = ROW2.c - L(74, 49);
  line(860, gy, 1260, gy, { color: P.ink, width: WEIGHT, alpha: lead });
  const cFirst = en ? saidAt(s, "every-req", "every") : early(s, "every-req", { start: true }), er = q * arrive(t, en ? everyReq : cFirst), eq = q * arrive(t, eachReq);
  for (const [y, a] of [
    [ROW2.c, er],
    [ROW2.b, eq]
  ])
    SLOT_X.forEach(
      (x) => box2(x - 26, y - 26, 52, 52, { stroke: P.ink, width: WEIGHT, alpha: a, radius: 4 })
    );
  const c = q * arrive(t, forC), b = q * arrive(t, forB);
  nameText("C", ASK_X, ROW2.c, { alpha: c });
  questionBox(ASK_X + 52, ROW2.c, { alpha: c });
  nameText("B", ASK_X, ROW2.b, { alpha: b });
  questionBox(ASK_X + 52, ROW2.b, { alpha: b });
  SLOT_X.forEach((x, i) => {
    check(x, ROW2.c + 2, 30, { alpha: q * later(t, everyReq, 0.2 * i), width: WEIGHT });
    check(x, ROW2.b + 2, 30, { alpha: q * later(t, eachReq, 0.2 * i), width: WEIGHT });
    personMark(x + 62, ROW2.b - 6, { alpha: q * later(t, ownJudgment, 0.15 * i), size: 0.55 });
  });
  const cName = L(
    ["每项要求是否都有", "被验收并使用的结果"],
    ["Every requirement", "has a result that was accepted and used"]
  );
  growName(
    t,
    cName,
    [cFirst, Math.max(cFirst, partTimes(s, "every-req", cName)[1] - L(1.5, 0))],
    1060,
    ROW2.c + 58,
    {
      alpha: q,
      size: NOTE,
      valign: "top",
      align: "center",
      build: true,
      width: Math.max(...cName.map((v) => measure(v, NOTE))) + 2
    }
  );
  nameText(
    L("关键判断出自本人", ["The key judgment", "is the member’s own"]),
    L(704, SLOT_X[0] - 116),
    ROW2.b + L(46, 60),
    {
      align: "right",
      alpha: q * arrive(t, ownJudgment),
      size: NOTE,
      valign: "top"
    }
  );
}

// picture/film/scenes/f27/c.js
var ids45 = (s, names) => names.map((v) => at(s, v));
function letterTile(v, x, y, alpha, { edge = P.line } = {}) {
  if (alpha <= 0) return;
  box2(x - 32, y - 30, 64, 60, { fill: P.row, stroke: edge, width: WEIGHT, alpha, radius: 8 });
  nameText(v, x, y, { alpha });
}
var NEXT = { y: 380, from: 480, to: 1440 };
var OWN_Y2 = 690;
var A_X = L(730, 760);
var S_X = L(1250, 1220);
function nextStage2(s, t, q) {
  if (q <= 0) return;
  const [
    aAndS,
    nextGrade,
    requiresB,
    forA,
    sameItem,
    twoPieces,
    forS,
    responsibility,
    delegated,
    fullCycle
  ] = ids45(s, [
    "a-and-s",
    "next-grade",
    "requires-b",
    "for-a",
    "same-item",
    "two-pieces",
    "for-s",
    "responsibility",
    "delegated",
    "full-cycle"
  ]), lead = q * arrive(t, aAndS);
  line(NEXT.from, OWN_Y2, NEXT.to, OWN_Y2, { color: P.ink, width: WEIGHT, alpha: lead });
  nameText(L("本职级", "The member’s grade"), 960, OWN_Y2 + 52, { alpha: lead, size: NOTE });
  const n = q * arrive(t, nextGrade);
  line(NEXT.from, NEXT.y, NEXT.to, NEXT.y, {
    color: P.ink,
    width: WEIGHT,
    alpha: Math.max(n, lead * 0.62)
  });
  nameText(L("上一职级", "The next grade"), 960, NEXT.y - 40, { alpha: n, size: NOTE });
  letterTile("A", A_X, 270, lead);
  letterTile("S", S_X, 270, lead);
  beats(t, A_X, 270, 46, [forA], { alpha: lead });
  beats(t, S_X, 270, 46, [forS], { alpha: lead });
  nameText(L("首席看决策负责人写明的标准", "The chief grade"), 960, NEXT.y - 84, {
    alpha: q * arrive(t, cue(s, "首席", "the chief grade")),
    size: NOTE,
    color: P.muted
  });
  const b = q * arrive(t, requiresB);
  letterTile("B", 980, OWN_Y2 - 44, b);
  check(1030, OWN_Y2 - 70, 26, { alpha: b, draw: { t, at: requiresB }, width: WEIGHT });
  const item = q * arrive(t, sameItem);
  box2(A_X - 13, NEXT.y - 13, 26, 26, {
    fill: P.ground,
    stroke: P.ink,
    width: WEIGHT,
    alpha: item,
    radius: 2
  });
  nameText(L("同一项能力", "The same item of capability"), A_X, NEXT.y + 48, {
    alpha: item,
    size: NOTE
  });
  const two = q * arrive(t, twoPieces);
  link(A_X, NEXT.y + 76, A_X, 500, {
    width: WEIGHT,
    alpha: Math.min(two, item),
    draw: { t, at: Math.max(twoPieces, sameItem) },
    end: false
  });
  [A_X - 26, A_X + 26].forEach((x) => documentMark(x - 26, 504, 52, 64, { alpha: two, rows: 2 }));
  nameText(L("至少两件不同的工作", ["At least two different", "pieces of work"]), A_X, 604, {
    alpha: two,
    size: NOTE,
    valign: "top"
  });
  const r = q * arrive(t, responsibility), d = q * arrive(t, delegated), c = q * arrive(t, fullCycle);
  gearMark(S_X, NEXT.y, 18, { alpha: r });
  nameText(L("一项责任", "A responsibility"), S_X, NEXT.y + 48, { alpha: r, size: NOTE });
  link(S_X, NEXT.y + 76, S_X, 512, {
    color: P.authority,
    width: WEIGHT,
    alpha: Math.min(d, r),
    draw: { t, at: Math.max(delegated, responsibility) }
  });
  nameText(L("委托给本人", "Delegated"), S_X + 26, 470, {
    align: "left",
    alpha: d,
    size: NOTE,
    color: P.authority
  });
  gearMark(S_X, 548, 20, { alpha: d, turn: turning(t, delegated) });
  cycleRing(S_X, 548, 40, { alpha: c });
  nameText(L("一个完整周期", "Carried it for a full cycle"), S_X, 604, {
    alpha: c,
    size: NOTE,
    valign: "top"
  });
  nameText(
    L("未到高级时带领团队，不计在内", ["Other than leading", "a team below senior"]),
    L(S_X, S_X + 70),
    L(636, 548),
    {
      align: L("center", "left"),
      valign: L("top", "middle"),
      alpha: q * arrive(t, at(s, "except")),
      size: NOTE,
      color: P.muted
    }
  );
}
var TH = {
  a: L(565, 590),
  s: L(1290, 1280),
  top: L(307, 305),
  tile: L(293, 291),
  ga: L(860, 855),
  gs: L(1165, 1185)
};
function thresholdStage(s, t, q) {
  if (q <= 0) return;
  const [aMust, three, twoWorks, sMust, delegationRecord, cycleRecord, value] = ids45(s, [
    "a-must",
    "three-evidence",
    "two-works",
    "s-must",
    "delegation-record",
    "cycle-record",
    "value"
  ]), lead = q * arrive(t, aMust);
  letterTile("A", TH.a, TH.tile, lead);
  force("must", TH.a - 48, TH.tile, 44, lead);
  line(440, 835, 1480, 835, { color: P.ink, width: WEIGHT, alpha: lead });
  nameText(L("本职级", "The member’s grade"), 1480, 810, {
    align: "right",
    alpha: lead,
    size: NOTE
  });
  letterTile("S", TH.s, TH.tile, q * arrive(t, sMust - 0.15));
  force("must", TH.s - 48, TH.tile, 44, q * arrive(t, sMust - 0.15));
  beats(t, TH.a, TH.tile, 46, [aMust], { alpha: lead });
  beats(t, TH.s, TH.tile, 46, [sMust], { alpha: q * arrive(t, sMust - 0.15) });
  const evidence = en ? three : saidAt(s, "three-evidence", "独立的证据"), e = q * arrive(t, evidence);
  link(TH.a + 36, TH.tile, TH.ga, TH.top + 50, {
    width: WEIGHT,
    alpha: e,
    draw: { t, at: evidence },
    route: "hv",
    end: false
  });
  [TH.ga - 40, TH.ga, TH.ga + 40].forEach(
    (x) => recordMark(x - 24, TH.top + 56, 48, 60, { alpha: e, rows: 1 })
  );
  if (en)
    nameText(["At least three independent", "pieces of evidence"], TH.ga, TH.top + 134, {
      alpha: e,
      size: NOTE,
      valign: "top"
    });
  else {
    const [first, own, second] = [at(s, "three-evidence"), evidence, at(s, "two-works")].map(
      (v2) => arriveAt(v2) + 0.15
    );
    growName(
      t,
      ["至少三件", "独立的证据，", "来自至少两件不同的工作"],
      [first, own, second],
      TH.ga,
      TH.top + 132,
      {
        size: NOTE,
        width: 280,
        build: true,
        align: "center"
      }
    );
  }
  const w = q * arrive(t, twoWorks);
  link(TH.ga, TH.top + L(236, 204), TH.ga, TH.top + L(254, 236), {
    width: WEIGHT,
    alpha: w,
    draw: { t, at: twoWorks },
    end: false
  });
  documentMark(TH.ga - 44, TH.top + L(260, 242), 44, 52, { alpha: w, rows: 2 });
  documentMark(TH.ga, TH.top + L(260, 242), 44, 52, { alpha: w, rows: 2 });
  if (en)
    nameText("From at least two different pieces of work", TH.ga + 44, TH.top + 308, {
      align: "right",
      alpha: w,
      size: NOTE,
      valign: "top"
    });
  const dr = q * arrive(t, delegationRecord), cr = q * arrive(t, cycleRecord);
  const dd = L(-20, -17), dc = L(72, 17), sy = TH.top + L(210, 206);
  recordMark(TH.gs - 130 + dd, TH.top + 56, 100, 120, { alpha: dr, rows: 3 });
  nameText(L("委托记录", ["Delegation", "record"]), TH.gs - 80 + dd, sy, {
    alpha: dr,
    size: NOTE,
    valign: "top"
  });
  recordMark(TH.gs + 30 + dc, TH.top + 56, 100, 120, { alpha: cr, rows: 3 });
  cycleRing(TH.gs + 80 + dc, TH.top + 116, 74, { alpha: cr });
  nameText(
    L("这项责任一个完整周期的记录", ["Full-cycle record", "of the responsibility"]),
    TH.gs + L(100, 80) + dc,
    sy,
    { alpha: cr, size: NOTE, valign: "top" }
  );
  const v = q * arrive(t, value), VX = L(1015, 1090), VY = TH.top + L(380, 368);
  personMark(VX - 30, VY, { alpha: v });
  recordMark(VX + 6, VY - 34, 52, 66, { alpha: v, rows: 2 });
  if (en)
    link(VX - 30, VY - 38, TH.ga + 56, TH.top + 280, {
      width: WEIGHT,
      alpha: v,
      draw: { t, at: value },
      route: "vh"
    });
  else
    link(VX - 60, VY, TH.ga + 56, TH.top + 282, {
      width: WEIGHT,
      alpha: v,
      draw: { t, at: value },
      route: "hv"
    });
  link(VX + 68, VY, TH.gs + 80 + dc, TH.top + L(300, 330), {
    width: WEIGHT,
    alpha: v,
    draw: { t, at: value },
    route: "hv"
  });
  nameText(
    L("使用者记下的价值", ["The users of the result", "must record its value"]),
    VX,
    VY + 50,
    { alpha: v, size: NOTE, valign: "top" }
  );
}
var STEP2 = {
  head: 306,
  scale: [620, 1300, 700],
  scaleName: 740,
  rows: [420, 560],
  tile: 720,
  w: 200,
  h: 70,
  way: [800, 916]
};
function stepStage(s, t, q) {
  if (q <= 0) return;
  const [nextStep, fromBas, nextAdds, fromCd, goal] = ids45(s, [
    "next-step",
    "from-bas",
    "next-adds",
    "from-cd",
    "goal"
  ]);
  const lead = q * arrive(t, nextStep);
  const [x0, x1, y] = STEP2.scale;
  line(x0, y, x1, y, { color: P.ink, width: WEIGHT, alpha: lead });
  for (let k = 0; k < 5; k++) {
    const x = x0 + k * (x1 - x0) / 4;
    line(x, y - 16, x, y + 16, { color: P.ink, width: WEIGHT, alpha: lead });
  }
  nameText(L("评定等级", "Tiers"), 960, STEP2.scaleName, { alpha: lead, size: NOTE });
  nameText(
    L("每个评定等级，也指向下一步", "Each tier also points to a next step"),
    960,
    STEP2.head,
    {
      alpha: lead,
      size: NOTE,
      color: P.muted
    }
  );
  const walking = loopPhase(flowingSince(t, nextStep), x1 - x0);
  if (walking !== null)
    flowDot(x0 + walking * (x1 - x0), y, 6, walking, { color: P.evidence, alpha: lead });
  [
    {
      at: fromBas,
      to: nextAdds,
      y: STEP2.rows[0],
      say: L("B、A 或 S", "B, A or S"),
      note: L("上一职级多出的能力和责任", "What the next grade adds")
    },
    {
      at: fromCd,
      to: goal,
      y: STEP2.rows[1],
      say: L("C 或 D", "C or D"),
      note: L("目标、辅导和改进期", "A goal, coaching, an improvement period")
    }
  ].forEach((row2) => {
    const a = q * arrive(t, row2.at), b = q * arrive(t, row2.to);
    box2(STEP2.tile - STEP2.w / 2, row2.y - STEP2.h / 2, STEP2.w, STEP2.h, {
      fill: P.row,
      alpha: a,
      radius: 8
    });
    box2(STEP2.tile - STEP2.w / 2, row2.y - STEP2.h / 2, STEP2.w, STEP2.h, {
      stroke: P.line,
      width: WEIGHT,
      alpha: a,
      radius: 8
    });
    nameText(row2.say, STEP2.tile, row2.y, { alpha: a });
    link(STEP2.way[0], row2.y, STEP2.way[1], row2.y, {
      width: WEIGHT,
      alpha: b,
      flowing: flowingSince(t, row2.to) + 0.4,
      end: false
    });
    nameText(row2.note, en ? 940 : x1, row2.y, {
      align: en ? "left" : "right",
      alpha: b,
      size: NOTE
    });
  });
}
var GIVE = {
  rail: 360,
  name: 288,
  line: [620, 1300],
  way: 470,
  person: 590,
  names: [656, 656],
  incoming: 700,
  reason: [758, 812]
};
function delegateStage2(s, t, q) {
  if (q <= 0) return;
  const [okDelegated, unable, hangs, noReliance] = ids45(s, [
    "delegated-ok",
    "unable",
    "hangs",
    "no-reliance"
  ]);
  const r = q * arrive(t, okDelegated);
  line(GIVE.line[0], GIVE.rail, GIVE.line[1], GIVE.rail, {
    color: P.line,
    width: WEIGHT,
    alpha: r
  });
  gearMark(960, GIVE.rail, 26, { alpha: r, turn: turning(t, okDelegated) });
  nameText(L("委托", "Delegation"), 960, GIVE.name, { alpha: r, size: NOTE });
  const ok = r * (1 - ramp(t, arriveAt(unable), 0.35)), bad = q * later(t, unable, 0.35);
  personMark(960, GIVE.person, { alpha: ok, size: 1.05 });
  nameText(L("已经表现出意愿和能力", "Has shown willingness and ability"), 960, GIVE.names[0], {
    alpha: ok,
    size: NOTE,
    valign: "top"
  });
  link(960, GIVE.rail + 8, 960, GIVE.way, {
    color: P.authority,
    width: WEIGHT,
    alpha: ok,
    flowing: flowingSince(t, okDelegated) + 0.4,
    end: false
  });
  personMark(960, GIVE.person, { alpha: bad, size: 1.05 });
  nameText(L("无力承担的成员", "A member who cannot carry it"), 960, GIVE.incoming, {
    alpha: bad,
    size: NOTE,
    valign: "top"
  });
  dashed(960, GIVE.rail + 8, 960, GIVE.way, { color: P.unknown, width: WEIGHT, alpha: bad });
  nameText(L("这份责任就会悬空", "it hangs in the air"), 960, GIVE.reason[0], {
    alpha: q * arrive(t, hangs),
    size: NOTE,
    color: P.unknown
  });
  nameText(L("依靠它的人便无所依靠", "those who rely on it have nothing"), 960, GIVE.reason[1], {
    alpha: q * arrive(t, noReliance),
    size: NOTE,
    color: P.unknown
  });
}
function sameStage(s, t, q) {
  if (q <= 0) return;
  const [same, sameTier, quota, forced] = ids45(s, ["same", "same-tier", "quota", "forced"]), lead = q * arrive(t, same);
  nameText(L("同样的职级和同样的证据", "The same grade and the same evidence"), 960, 320, {
    alpha: lead
  });
  const ROWS6 = [410, 534], SPINE3 = 1046;
  for (const y of ROWS6) {
    line(840, y + 36, 940, y + 36, { color: P.ink, width: WEIGHT, alpha: lead });
    recordMark(940, y - 44, 72, 90, { alpha: lead, rows: 3 });
  }
  const tierAt = sameTier, sc = q * arrive(t, tierAt), st = q * arrive(t, sameTier), reading = 636 + 2 * ((726 - 636) / 4);
  link(1020, ROWS6[0], SPINE3, ROWS6[1], {
    width: WEIGHT,
    alpha: sc,
    draw: { t, at: tierAt },
    route: "hv",
    end: false
  });
  link(1020, ROWS6[1], SPINE3, ROWS6[1], {
    width: WEIGHT,
    alpha: sc,
    draw: { t, at: tierAt },
    end: false
  });
  link(SPINE3, ROWS6[1], 986, reading, {
    width: WEIGHT,
    alpha: sc,
    draw: { t, at: tierAt + 0.2 },
    route: "vh"
  });
  scaleMark(960, 636, 726, 5, { alpha: sc, lit: 2 });
  const must = L("必须得出同样的评定等级", "Must lead to the same tier");
  force("must", 960 - measure(must, NOTE) / 2 - 24, 766, 30, st);
  nameText(must, 960, 766, { alpha: st, size: NOTE });
  const qa = q * arrive(t, quota), fd = q * arrive(t, forced);
  box2(560, 500, 240, 36, { stroke: P.ink, width: WEIGHT, alpha: qa, radius: 2 });
  for (const x of [584, 632, 728, 776])
    line(x, 500, x, 536, { color: P.ink, width: WEIGHT, alpha: qa });
  refusedName(L("设比例", "Quota"), 680, 582, { alpha: qa, size: NOTE });
  const bell = [];
  for (let k = 0; k <= 40; k++) {
    const u = k / 40;
    bell.push([1120 + 240 * u, 540 - 70 * Math.exp(-(((u - 0.5) / 0.17) ** 2) / 2)]);
  }
  path(bell, { color: P.ink, alpha: fd, width: WEIGHT });
  line(1120, 540, 1360, 540, { color: P.line, width: WEIGHT, alpha: fd });
  refusedName(L("强制分布", "Forced distribution"), 1240, 582, { alpha: fd, size: NOTE });
}

// picture/film/scenes/f27/scene.js
scenes["27"] = function(s, t) {
  const cut = (...v) => Math.min(...v.map((id) => at(s, id)));
  const cuts = [
    kindsCut(s),
    cut("self"),
    cut("left-by", "delegation"),
    cut("read-at"),
    cut("any", "whatever", "is-d"),
    cut("adjacent"),
    // 27.8 cuts in on 「能否到 C」 / "for C", the words that name its first mark; 27.7's picture holds over
    // 「在本职级之内」 / "Within the member's grade" (the second pass: a cut on the words naming the stage's first mark).
    cut("for-c"),
    cut("a-and-s"),
    cut("a-must"),
    // In Chinese 27.12's stage cuts in on 「同样的证据」, the second of its first two marks' words, so the stage does
    // not open thin for two seconds; 27.11's picture holds over 「同样的职级」 (the second pass: a cut may move to
    // another word of its thought).
    en ? cut("same") : saidAt(s, "same", "同样的证据"),
    // 27.13 cuts in on 「每个评定等级，也指向下一步」, the words that name its ladder; it holds to 27.14's clause.
    cut("next-step"),
    // 27.14 cuts in on 「只能委托给」, the words that name its gear and its first member; 27.13's picture holds to it.
    cut("delegated-ok")
  ];
  const stages = [
    evidenceStage,
    kindsStage,
    leadsStage2,
    shelfStage,
    tiersStage,
    dStage,
    kindStage,
    withinStage,
    nextStage2,
    thresholdStage,
    sameStage,
    stepStage,
    delegateStage2
  ];
  stages.forEach((stage, i) => {
    const q = (i ? stageIn(t, cuts[i - 1]) : 1) * (i < cuts.length ? stageOut(t, cuts[i]) : 1);
    stage(s, t, q);
  });
};

// picture/film/scenes/f28/stage.js
var ids46 = (s, names) => names.map((v) => at(s, v));

// picture/film/scenes/f28/judge.js
function judgeStage(s, t, q) {
  if (q <= 0) return;
  const [separately, original, summaries, reconcile, average, half] = ids46(s, [
    "separately",
    "original",
    "summaries",
    "reconcile",
    "average",
    "half"
  ]), lead = q * arrive(t, separately);
  const writing = en ? saidAt(s, "separately", "in writing") : saidAt(s, "original", "书面评定"), wr = q * arrive(t, writing), rise = en ? RISE * (1 - glide(t, arriveAt(writing) - glideTime(RISE) / 2, RISE)) : 0;
  for (const x of ASSESS_X) {
    personMark(x, 360 + rise, { alpha: lead });
    nameText(L("两人各自", "Each judges separately"), x, 300 + rise, { alpha: lead, size: NOTE });
    nameText(L("书面评定", "In writing"), x, 574, { alpha: wr, size: NOTE });
    documentMark(x - 36, 450, 72, 96, { alpha: wr, rows: 3 });
  }
  const o = q * arrive(t, original);
  recordMark(910, 430, 100, 130, { alpha: o, rows: 4 });
  nameText(L("原始记录", "The original records"), 960, 628, { alpha: o, size: NOTE });
  link(902, 496, ASSESS_X[0] + 44, 496, { width: WEIGHT, alpha: o, draw: { t, at: original } });
  link(1018, 496, ASSESS_X[1] - 44, 496, { width: WEIGHT, alpha: o, draw: { t, at: original } });
  refusedName(L("摘要", "Summaries"), 960, 360, { alpha: q * arrive(t, summaries), size: NOTE });
  const r = q * arrive(t, reconcile);
  link(ASSESS_X[0], 628, ASSESS_X[1], 628, {
    width: WEIGHT,
    alpha: r,
    draw: { t, at: reconcile },
    route: "vhv",
    mid: 670,
    end: false
  });
  nameText(L("按证据协调", "Reconcile on evidence"), 960, 706, { alpha: r, size: NOTE });
  refusedName(L("取平均", "Average"), 620, 770, { alpha: q * arrive(t, average), size: NOTE });
  refusedName(L("介于两个评定等级之间的结果", "Half tiers"), 1260, 770, {
    alpha: q * arrive(t, half),
    size: NOTE
  });
}
var ASSESS_X = [620, 1300];
var RISE = 120;

// picture/film/scenes/f28/private.js
function privateStage(s, t, q) {
  if (q <= 0) return;
  const [onlySee, withName, agentFile, auto, cite, ...tags] = ids46(s, [
    "only-see",
    "with-name",
    "agent-file",
    "auto",
    "cite",
    "period",
    "scope",
    "record"
  ]), opening2 = onlySee, lead = q * arrive(t, opening2);
  scaleMark(960, 501, 601, 5, { alpha: lead, lit: 2 });
  [
    [L("本人", "The member"), P.ink],
    [L("评定人", "The assessors"), P.ink],
    [L("决策负责人", "The decision owner"), P.authority]
  ].forEach(([v, color], i) => {
    const a = q * (i || en ? later(t, onlySee, 0.25 * i) : arrive(t, opening2)), x = SEE_X[i];
    personMark(x, 377, { alpha: a, color });
    nameText(v, x, 431, { alpha: a, size: NOTE });
    link(x, 459, 960, 493, {
      width: WEIGHT,
      alpha: a,
      draw: { t, at: i || en ? onlySee + 0.25 * i : opening2 },
      route: "vhv",
      mid: 476,
      end: false
    });
  });
  const c = q * arrive(t, cite);
  force("must", 1016, 515, 26, c);
  nameText(L("引用时，必须连同", "Must be cited with"), 1036, 515, {
    align: "left",
    alpha: c,
    size: NOTE
  });
  [L("时期", "Its period"), L("范围", "Scope"), L("记录", "Record")].forEach((v, i) => {
    const a = q * arrive(t, tags[i]);
    line(990, 553 + i * 30, 1022, 553 + i * 30, { color: P.line, width: WEIGHT, alpha: a });
    nameText(v, 1036, 553 + i * 30, { align: "left", alpha: a, size: NOTE, set: "tags" });
  });
  const n = q * arrive(t, withName), f = q * arrive(t, agentFile), g = q * arrive(t, auto);
  const leftRefusal = 700, middleRefusal = L(960, 1015), rightRefusal = L(1250, 1300);
  box2(leftRefusal - 55, 655, 110, 60, { stroke: P.ink, width: WEIGHT, alpha: n, radius: 4 });
  line(leftRefusal - 37, 675, leftRefusal + 37, 675, { color: P.ink, width: WEIGHT, alpha: n });
  line(leftRefusal - 37, 695, leftRefusal + 11, 695, { color: P.ink, width: WEIGHT, alpha: n });
  refusedName(L("连同姓名公布", "Published with a name"), leftRefusal, 755, {
    alpha: n,
    size: NOTE
  });
  documentMark(L(1220, 1270), L(636, 614), 52, 64, { alpha: f, rows: 2 });
  agentMark(L(1290, 1340), L(676, 654), { alpha: f, size: 0.55 });
  refusedName(
    L("放进智能体读取的文件", ["Placed in a file", "an Agent reads"]),
    rightRefusal,
    L(755, 739),
    { alpha: f, size: NOTE }
  );
  gearMark(middleRefusal, 685, 24, { alpha: g, turn: turning(t, auto) });
  refusedName(L("自动计算", "Computed automatically"), middleRefusal, 755, {
    alpha: g,
    size: NOTE
  });
}
var SEE_X = [700, 960, 1220];

// picture/film/scenes/f28/promote.js
function promoteStage(s, t, q) {
  if (q <= 0) return;
  ctx.save();
  ctx.translate(0, L(-14, -30));
  const [consecutive, sOrA, actual, carrying, promoted] = ids46(s, [
    "consecutive",
    "s-or-a",
    "actual",
    "carrying",
    "promoted"
  ]);
  const lineAt = consecutive, c0 = q * arrive(t, lineAt), c = q * arrive(t, consecutive), mid = (PERIODS[1] + PERIODS[3]) / 2;
  line(PERIODS[0] - 20, 500, 1310, 500, { color: P.line, width: WEIGHT, alpha: c0 });
  for (const x of PERIODS) line(x, 484, x, 516, { color: P.ink, width: WEIGHT, alpha: c0 });
  line(PERIODS[1] + 10, 540, PERIODS[3] - 10, 540, { color: P.ink, width: WEIGHT, alpha: c });
  nameText(L("连续至少两个时期", "In at least two consecutive periods"), mid, 574, {
    alpha: c,
    size: NOTE
  });
  const sa = q * arrive(t, sOrA), tier = q * arrive(t, saidAt(s, "s-or-a", L("S 或 A", "S or A")));
  for (const x of [(PERIODS[1] + PERIODS[2]) / 2, (PERIODS[2] + PERIODS[3]) / 2]) {
    box2(x - 70, 412, 140, 62, {
      fill: P.row,
      stroke: P.line,
      width: WEIGHT,
      alpha: L(tier, sa),
      radius: 8
    });
    nameText(L("S 或 A", "S or A"), x, 443, { alpha: tier, set: "periods" });
  }
  nameText(L("在本职级评定为 S 或 A", "Reaching S or A at their grade"), mid, 376, {
    alpha: sa,
    size: NOTE
  });
  const r = q * arrive(t, carrying), a = q * arrive(t, actual), pr = q * arrive(t, promoted), dx = L(40, 0);
  line(800 + dx, 742, 1e3 + dx, 742, { color: P.ink, width: WEIGHT, alpha: r });
  gearMark(900 + dx, 702, 22, { alpha: r, turn: turning(t, carrying) });
  const ofAt = en ? s.words.find((w) => w.text === "of" && w.start >= carrying)?.start ?? carrying + 1.5 : carrying;
  builtLabel(
    t,
    L("承担上一职级的一项责任", ["Carrying a responsibility", "of the next grade"]),
    en ? [carrying, ofAt] : [carrying],
    776 + dx,
    702,
    { align: "right", alpha: q, size: NOTE }
  );
  nameText(L("在实际工作中", "In actual work"), 776 + dx, L(652, 636), {
    align: "right",
    alpha: a,
    size: NOTE,
    color: P.muted
  });
  nameText(
    L("未到高级时带领团队，不计在内", ["Other than leading", "a team below senior"]),
    L(1035, 776) + dx,
    L(702, 770),
    {
      align: L("left", "right"),
      alpha: q * arrive(t, at(s, "except")),
      size: NOTE,
      color: P.muted
    }
  );
  line(1020 + dx, 652, 1220 + dx, 652, { color: P.ink, width: WEIGHT, alpha: pr });
  nameText(L("晋升", "May be promoted"), 1120 + dx, 624, { alpha: pr });
  link(1010 + dx, 742, 1010 + dx, 652, {
    color: P.authority,
    width: WEIGHT,
    alpha: pr,
    draw: { t, at: promoted }
  });
  ctx.restore();
}
var PERIODS = [630, 810, 990, 1170];

// picture/film/scenes/f28/scene.js
var PUB = { line: 640, start: 1200, page: 760 };
function publishStage(s, t, q) {
  if (q <= 0) return;
  const [beforePeriod, publish2, ...items] = ids46(s, [
    "before-period",
    "publish",
    "length",
    "requirements",
    "definitions",
    "evidence-rules",
    "procedure"
  ]), lead = q * arrive(t, beforePeriod);
  line(420, PUB.line, 1500, PUB.line, { color: P.line, width: WEIGHT, alpha: lead });
  periodTicks(PUB.start, 1480, PUB.line, { alpha: lead });
  nameText(L("每个时期开始之前", "Before a period starts"), 900, PUB.line + 46, {
    alpha: lead,
    size: NOTE
  });
  const p = q * arrive(t, publish2);
  documentMark(PUB.page - 60, 300, 120, 170, { alpha: p, rows: 5 });
  link(PUB.page, 478, PUB.page, PUB.line - 6, {
    width: WEIGHT,
    alpha: p,
    draw: { t, at: publish2 },
    end: false
  });
  line(PUB.page, PUB.line - 16, PUB.page, PUB.line + 16, { color: P.ink, width: WEIGHT, alpha: p });
  force("must", PUB.page + 24, 560, 36, p);
  nameText(L("必须先公布", "Must be published"), PUB.page + 44, 560, {
    align: "left",
    alpha: p,
    size: NOTE
  });
  [
    L("时期的长短", "Its length"),
    L("各职级的要求", "Each grade’s requirements"),
    L("评定等级的定义", "The tier definitions"),
    L("证据规则", "The evidence rules"),
    L("评定程序", "The procedure")
  ].forEach(
    (v, i) => nameText(v, PUB.page + 100, 310 + i * 40, {
      align: "left",
      alpha: q * arrive(t, items[i]),
      size: NOTE,
      set: "published"
    })
  );
}
var ASSESS_X2 = [620, 1300];
function chooseStage2(s, t, q) {
  if (q <= 0) return;
  const [owner, two, notMember] = ids46(s, ["owner", "two-assessors", "not-member"]), lead = q * arrive(t, owner);
  personMark(960, 320, { color: P.authority, alpha: lead });
  nameText(L("决策负责人", "The decision owner"), 960, 382, { alpha: lead });
  const a = q * arrive(t, two);
  for (const x of ASSESS_X2) {
    link(960, 414, x, 528, {
      color: P.authority,
      width: WEIGHT,
      alpha: a,
      draw: { t, at: two },
      route: "vhv",
      mid: 446
    });
    personMark(x, 590, { alpha: a });
    nameText(L("了解这项工作的评定人", "Assessors who know the work"), x, 668, {
      alpha: a,
      size: NOTE
    });
  }
  const m = q * arrive(t, notMember);
  personMark(960, 600, { alpha: m });
  nameText(L("成员本人", "The member"), 960, 668, { alpha: m, size: NOTE });
}
var ROW3 = { y: 604, h: 96, pad: 48, gap: 48, mid: L(982, 990) };
var TELL = {
  // English names both people wider, so the owner stands 78 px further right and the member 62 px further left there: the
  // opening state's lit weight then keeps its centre within the gate's 12 % while the tier is still to come
  // (mass off_centre_mass 1518.75-1521.00 -232.6 px, 2 px past the limit).
  owner: L(502, 580),
  member: L(1462, 1400),
  row: 444,
  names: 372,
  way: 486
};
function confirmStage(s, t, q) {
  if (q <= 0) return;
  const [confirms] = ids46(s, ["confirms", "told", "together"]), at2 = (id, word) => saidAt(s, id, word);
  link(TELL.owner, TELL.way, TELL.member, TELL.way, {
    color: P.authority,
    width: WEIGHT,
    alpha: q,
    end: false
  });
  const o = q * arrive(t, confirms), m = q * arrive(t, at2("told", L("本人", "member")));
  personMark(TELL.owner, TELL.row, { color: P.authority, alpha: o });
  nameText(L("决策负责人", "The decision owner"), TELL.owner, TELL.names, { alpha: o });
  const place2 = q * PLACE;
  personMark(TELL.member, TELL.row, { alpha: Math.max(m, place2) });
  nameText(L("本人", "The member"), TELL.member, TELL.names, { alpha: m });
  const cards = [
    [L("所依据的记录", "The records it rests on"), at2("told", L("记录", "records"))],
    [L("评定等级", "The tier"), at2("confirms", L("评定等级", "the tier"))],
    [L("下一步", "The next step"), at2("together", L("下一步", "next step"))]
  ], widths = cards.map(([name]) => measure(name, NOTE) + 2 * ROW3.pad), total = widths.reduce((sum, w) => sum + w, 0) + ROW3.gap * (cards.length - 1);
  cards.reduce(
    (x, [name, when], i) => {
      tile(name, x + widths[i] / 2, ROW3.y, widths[i], q * arrive(t, when), {
        edge: P.line,
        h: ROW3.h,
        set: "confirm"
      });
      return x + widths[i] + ROW3.gap;
    },
    ROW3.mid - total / 2
  );
}
function scoreStage(s, t, q) {
  if (q <= 0) return;
  const [anomaly, equated] = ids46(s, ["anomaly", "equated"]);
  const Y = 560, AX = 760, a = q * arrive(t, anomaly), e = q * arrive(t, equated), mt = q * arrive(t, en ? saidAt(s, "anomaly", "metric") : clauseStart(anomaly)), m = q * arrive(t, saidAt(s, "anomaly", L("必须", "must"))), c = q * arrive(t, saidAt(s, "anomaly", L("案例", "cases"))), gAt = saidAt(s, "anomaly", L("机制", "mechanisms")), g = q * arrive(t, gAt);
  line(510, Y, 1410, Y, { color: P.line, width: WEIGHT, alpha: en ? a : mt });
  for (const x of [510, 1410])
    line(x, Y - 10, x, Y + 10, { color: P.line, width: WEIGHT, alpha: en ? a : mt });
  nameText(L("指标", "A metric"), 1410, Y + 36, { align: "right", alpha: mt, size: NOTE });
  line(AX, Y - 4, AX, Y - 106, { color: P.unknown, width: WEIGHT, alpha: a });
  dot(AX, Y - 120, 14, { color: P.unknown, alpha: a });
  nameText(L("异常", "An anomaly"), AX, Y - 180, { alpha: a, size: NOTE });
  const iy = Y - 120, page = 1e3, gear = 1150, mid = (page - 22 + gear + 26) / 2, must = L("必须借助案例和机制调查", "Must be investigated");
  link(AX + 18, iy, page - 30, iy, {
    width: WEIGHT,
    alpha: m,
    draw: { t, at: saidAt(s, "anomaly", L("必须", "must")) }
  });
  force("must", mid - measure(must, NOTE) / 2 - 24, iy - 60, 30, m);
  nameText(must, mid, iy - 60, { alpha: m, size: NOTE });
  documentMark(page - 22, iy - 28, 44, 56, { alpha: c, rows: 3 });
  gearMark(gear, iy, 26, {
    alpha: g,
    turn: turning(t, gAt, { from: Math.PI / 8, by: Math.PI / 4 })
  });
  link(page + 30, iy, gear - 41, iy, { width: WEIGHT, alpha: g, draw: { t, at: gAt } });
  if (en)
    [
      ["Cases", page, c],
      ["Mechanisms", gear, g]
    ].forEach(
      ([v, x, w]) => nameText(v, x, iy + 60, { alpha: w, size: NOTE, set: "investigation" })
    );
  link(AX, Y + 8, AX, Y + 100, { width: WEIGHT, alpha: e, draw: { t, at: equated } });
  refusedName(
    L("直接等同于个人表现", "Equated directly with individual performance"),
    AX,
    Y + 130,
    { alpha: e, size: NOTE }
  );
}
var STEP_X3 = [...Array(8)].map((_, k) => 470 + k * 140);
function seniorStage(s, t, q) {
  if (q <= 0) return;
  const [senior, expert] = ids46(s, ["senior", "expert"]), lead = q * arrive(t, Math.min(senior, expert));
  const lit = [4, 6], named = [q * arrive(t, senior), q * arrive(t, expert)];
  gradeSteps(STEP_X3, 640, 30, 80, {
    shown: STEP_X3.map(() => lead),
    colors: STEP_X3.map(() => P.ink)
  });
  lit.forEach((k, i) => {
    nameText(L(["高级", "专家"][i], ["Senior", "Expert"][i]), STEP_X3[k], 680, {
      alpha: named[i],
      set: "steps"
    });
    recordMark(STEP_X3[k] - 24, 640 - k * 30 - 160, 48, 60, {
      alpha: named[i],
      rows: 2
    });
  });
  nameText(L("另有证据要求", "Requires further evidence"), 960, 276, {
    alpha: named[0],
    color: P.evidence
  });
}
var HELD = {
  name: 296,
  pages: [888, 336, 72, 112],
  bar: 500,
  // In English the bar starts 40 px further right, so the first example's wide name does not hold the box 94 px left
  // for 1.7 s before the second comes (off_centre_builds, the stretch's audit of 9 December).
  cols: L([680, 1240], [720, 1240]),
  hang: 536,
  names: 652
};
function heldStage(s, t, q) {
  if (q <= 0) return;
  const [further, adopted, holds] = ids46(s, ["further", "adopted", "holds"]), a = q * arrive(t, further);
  nameText(L("交给别人后依然可用的工作", "Work that holds in others' hands"), 960, HELD.name, {
    alpha: a
  });
  const [px, py, pw, ph] = HELD.pages;
  [px, px + pw].forEach((x) => documentMark(x, py, pw, ph, { alpha: a, rows: 3 }));
  link(960, py + ph + 4, 960, HELD.bar, {
    width: WEIGHT,
    alpha: a,
    draw: { t, at: further },
    end: false
  });
  line(HELD.cols[0], HELD.bar, HELD.cols[1], HELD.bar, { color: P.line, width: WEIGHT, alpha: a });
  const [left, right] = HELD.cols, m = q * arrive(t, adopted), h = q * arrive(t, holds);
  link(left, HELD.bar, left, HELD.hang, {
    width: WEIGHT,
    alpha: m,
    draw: { t, at: adopted },
    end: false
  });
  documentMark(left - 66, 556, 48, 64, { alpha: m, rows: 2 });
  personMark(left + 30, 594, { alpha: m });
  link(right, HELD.bar, right, HELD.hang, {
    width: WEIGHT,
    alpha: h,
    draw: { t, at: holds },
    end: false
  });
  recordMark(right - 62, 548, 52, 80, { alpha: h, rows: 3 });
  box2(right + 10, 548, 52, 80, {
    stroke: P.unknown,
    width: WEIGHT,
    alpha: h,
    radius: 6,
    dash: [10, 8]
  });
  [
    [L("别人已经采用的方法", "A method another person adopted"), left, m],
    [
      L("本人不在时仍然有效的标准", ["A standard that holds", "without the member there"]),
      right,
      h
    ]
  ].forEach(
    ([v, x, alpha]) => nameText(v, x, HELD.names, { alpha, size: NOTE, valign: "top", set: "held" })
  );
}
var KEEP2 = {
  person: [812, 620],
  record: [962, 520, 116, 150],
  none: [1202, 300, 116, 220],
  name: 702,
  absent: 596
};
var KEEP_DX = en ? 0 : -100;
function keepStage2(s, t, q) {
  if (q <= 0) return;
  const [keeps, noProof] = ids46(s, ["keeps", "no-proof"]), a = q * arrive(t, keeps);
  personMark(KEEP2.person[0], KEEP2.person[1], { alpha: a });
  const [rx, ry, rw, rh] = KEEP2.record;
  recordMark(rx, ry, rw, rh, { alpha: a, rows: 2 });
  nameText(
    L("不与人分享所知的人", "A member who keeps what they know"),
    KEEP2.person[0],
    KEEP2.name,
    {
      alpha: a,
      size: NOTE,
      valign: "top"
    }
  );
  const b = q * arrive(t, noProof), [nx, ny, nw, nh] = KEEP2.none;
  box2(nx + KEEP_DX, ny, nw, nh, {
    stroke: P.unknown,
    width: WEIGHT,
    alpha: b,
    radius: 6,
    dash: [10, 8]
  });
  const absent = en ? "Cannot show this evidence" : ["无法提供", "这样的证据"];
  nameText(absent, nx + nw / 2 + KEEP_DX, KEEP2.absent, {
    alpha: b,
    size: NOTE,
    valign: "top"
  });
}
var COL_X2 = [770, 1150];
var ROW_TOP4 = [392, 628];
var PAGE3 = { w: 90, h: 128 };
var TRUNK2 = { x: 960, bar: 368, low: ROW_TOP4[1] + PAGE3.h / 2 };
var at42 = (i) => [COL_X2[i % 2], ROW_TOP4[Math.floor(i / 2)]];
var ROWS5 = [5, 8, 5, 0];
function pagesStage2(s, t, q) {
  if (q <= 0) return;
  const [steps, ...lists] = ids46(s, ["steps", "grade-reqs", "five-tiers", "hiring"]), [guidelines] = ids46(s, ["in-guidelines"]), open = Math.min(steps, guidelines), p = q * arrive(t, open);
  tile(L("职级、评定等级与成长", "Grades, Tiers, and Growth"), 960, 300, 384, p, {
    edge: P.authority,
    h: 72,
    set: "pages"
  });
  link(TRUNK2.x, 338, TRUNK2.x, TRUNK2.bar, {
    width: WEIGHT,
    alpha: p,
    draw: { t, at: open },
    end: false
  });
  line(COL_X2[0], TRUNK2.bar, COL_X2[1], TRUNK2.bar, { color: P.line, width: WEIGHT, alpha: p });
  line(TRUNK2.x, TRUNK2.bar, TRUNK2.x, TRUNK2.low, { color: P.line, width: WEIGHT, alpha: p });
  const names = L(
    [["评定的步骤"], ["各职级的要求"], ["五个评定等级的定义"], ["招聘的标准"]],
    [
      ["The steps of assessment"],
      ["Each grade’s requirements"],
      ["The five tiers"],
      ["The hiring bar"]
    ]
  );
  [steps, ...lists].forEach((when, i) => {
    const a = q * arrive(t, when), [cx, y] = at42(i), x = cx - PAGE3.w / 2;
    if (i < 2)
      line(cx, TRUNK2.bar, cx, y - 4, { color: P.line, width: WEIGHT, alpha: Math.min(a, p) });
    else
      line(TRUNK2.x, TRUNK2.low, i % 2 ? x - 4 : x + PAGE3.w + 4, TRUNK2.low, {
        color: P.line,
        width: WEIGHT,
        alpha: Math.min(a, p)
      });
    documentMark(x, y, PAGE3.w, PAGE3.h, { alpha: a, rows: ROWS5[i] ? 0 : 3 });
    for (let k = 0; k < ROWS5[i]; k++) {
      const ry = y + 26 + k * 82 / ROWS5[i];
      line(x + 16, ry, x + (k % 2 ? 54 : 72), ry, { color: P.ink, width: WEIGHT, alpha: a });
    }
    const whole = names[i].join(L("", " ")), step = labelSize(NOTE) * 1.3;
    names[i].forEach(
      (v, k) => text(v, cx, y + PAGE3.h + 36 + k * step, NOTE, {
        align: "center",
        alpha: a,
        whole,
        set: "lists"
      })
    );
    beats(t, cx, y + PAGE3.h / 2, 70, [Math.max(guidelines, arriveAt(when) + 0.4)], { alpha: a });
  });
}
scenes["28"] = function(s, t) {
  const cut = (...v) => Math.min(...v.map((id) => at(s, id)));
  const confirmCut = cut("confirms"), seeCut = cut("only-see");
  const anomalyCut = en ? cut("anomaly") : Math.min(cut("anomaly"), clauseStart(at(s, "anomaly")) + 0.22);
  const cuts = [
    cut("owner"),
    cut("separately"),
    confirmCut,
    seeCut,
    anomalyCut,
    cut("consecutive", "promoted", "s-or-a"),
    cut("senior"),
    // 28.8 is two states, each cut on the clause that names its first mark: the group with its two examples, and the
    // member who keeps what they know.
    cut("further"),
    cut("keeps"),
    // The pages' stage cuts in on the first words that point to them (pagesStage): in English "The grades page".
    cut("steps", "in-guidelines")
  ];
  const stages = [
    publishStage,
    chooseStage2,
    judgeStage,
    confirmStage,
    privateStage,
    scoreStage,
    promoteStage,
    seniorStage,
    heldStage,
    keepStage2,
    pagesStage2
  ];
  stages.forEach(
    (stage, i) => stage(s, t, (i ? stageIn(t, cuts[i - 1]) : 1) * (i < cuts.length ? stageOut(t, cuts[i]) : 1))
  );
};

// picture/film/scenes/f29/scene.js
function acceptedCard(x, y, w, h, alpha, { band = true } = {}) {
  backtestCard(x, y, w, h, { alpha, name: 0, dashed: 1, rise: h - 80 });
  check(x + w - 46, y + 44, 34, { color: P.authority, alpha, width: WEIGHT });
  if (!band) return;
  const by = y + h + 22, a = x + w * 0.354, b = x + w * 0.585;
  line(x, by, a - 10, by, { color: P.evidence, width: WEIGHT * 2, alpha });
  line(a, by, b, by, { color: P.unknown, width: WEIGHT * 2, alpha });
  line(b + 10, by, x + w, by, { color: P.evidence, width: WEIGHT * 2, alpha });
}
var CARD7 = { x: 760, y: 340, w: 400, h: 280 };
var SYSTEM_X2 = 640;
function outcomesStage(s, t, q) {
  if (q <= 0) return;
  const [back, should, resolve, test, system] = ats(s, [
    "back",
    "should",
    "resolve",
    "test",
    "system"
  ]), lead = q * Math.max(opens(t, s), arrive(t, back));
  illustrative(lead);
  acceptedCard(CARD7.x, CARD7.y, CARD7.w, CARD7.h, lead);
  extensionTag(CARD7.x + CARD7.w, CARD7.y - 46, lead);
  nameText(L("这份回测", "The backtest"), 960, 690, { alpha: lead });
  const r = q * arrive(t, resolve), j = q * arrive(t, test), m = q * arrive(t, system);
  check(520, 470, 44, { color: P.authority, alpha: r, draw: { t, at: resolve }, width: WEIGHT });
  const resolveName = L("解决问题", "Resolve the problem");
  force("should", 520 - measure(resolveName, NOTE) / 2 - 24, 537, 30, q * arrive(t, should));
  nameText(resolveName, 520, 524, { alpha: r, size: NOTE, valign: "top" });
  balanceMark(1400, 456, { alpha: j });
  line(1350, 500, 1390, 500, { color: P.evidence, width: WEIGHT, alpha: j });
  line(1394, 500, 1416, 500, { color: P.unknown, width: WEIGHT, alpha: j });
  line(1420, 500, 1450, 500, { color: P.evidence, width: WEIGHT, alpha: j });
  nameText(L("检验判断及其限度", "The judgment and its limits"), 1400, 524, {
    alpha: j,
    size: NOTE,
    valign: "top"
  });
  const gx = SYSTEM_X2;
  line(gx - 50, 790, gx + 90, 790, { color: P.line, width: WEIGHT, alpha: m });
  gearMark(gx, 760, 20, { alpha: m, turn: turning(t, system) });
  line(gx + 60, 736, gx + 60, 786, { color: P.unknown, width: WEIGHT, alpha: m });
  box2(gx + 60, 736, 30, 20, { fill: P.unknown, alpha: m, radius: 2 });
  nameText(
    L(
      "让工作体系下次更能发现或应对同类情况",
      "Leave the system better able to recognize or handle the next occurrence"
    ),
    gx + 120,
    766,
    {
      align: "left",
      alpha: m,
      size: NOTE
    }
  );
}
function reasonStage(s, t, q) {
  if (q <= 0) return;
  const [reason, minimum, revise, old, tools, sunk, outrank, newFacts] = ats(s, [
    "reason",
    "minimum",
    "revise",
    "old",
    "tools",
    "sunk",
    "outrank",
    "new-facts"
  ]), lead = q * arrive(t, reason);
  const Y = 570;
  factMark(560, Y, { alpha: lead });
  link(598, Y, 1300, Y, { width: WEIGHT, alpha: lead, draw: { t, at: reason } });
  balanceMark(1360, Y, { alpha: lead });
  const why = L("依据证据推理", "Start from evidence"), ww = measure(why);
  force("should", 960 - ww / 2 - 24, Y - 40, 30, lead);
  nameText(why, 960, Y - 40, { alpha: lead });
  const st = q * arrive(t, minimum), rv = q * arrive(t, revise), kept2 = 1 - 0.38 * arrive(t, revise);
  for (const [x, y] of [
    [960, 350],
    [910, 420],
    [1010, 420]
  ])
    dot(x, y, 10, { color: P.ink, alpha: st });
  line(960, 360, 912, 410, { color: P.ink, width: WEIGHT, alpha: st });
  line(960, 360, 1008, 410, { color: P.ink, width: WEIGHT, alpha: st * kept2 });
  const need = L(
    ["作出可靠决定", "所需的最少结构"],
    "The minimum structure a sound decision needs"
  ), needW = L(Infinity, 300), nw = Math.max(...wrapName(need, needW, NOTE).map((v) => measure(v, NOTE)));
  force("must", 870 - nw - 22, 386, 52, st);
  nameText(need, 870, 386, { align: "right", alpha: st, size: NOTE, width: needW });
  const fx = L(1110, 1100);
  factMark(fx, 360, { alpha: rv });
  line(fx - 34, 372, 1020, 414, { color: P.ink, width: WEIGHT, alpha: rv });
  nameText(L("证据变了", "When the evidence changes"), fx + 50, 360, {
    align: "left",
    alpha: rv,
    size: NOTE
  });
  nameText(L("修正", "Revised"), 1050, 450, {
    align: "left",
    alpha: rv,
    size: NOTE,
    color: P.muted
  });
  [
    [L("旧的做法", "Old approaches"), old],
    [L("工具", "Tools"), tools],
    [L("沉没成本", "Sunk costs"), sunk]
    // In English 200 px wide at their 230 px pitch, so they stand 26 px apart, not 6 (the English reading of the 0.35.0
    // preview, item 11).
  ].forEach(
    ([v, when], i) => tile(v, L(660, 640) + i * L(210, 230), 695, L(190, 200), q * arrive(t, when), {
      h: 50,
      size: NOTE,
      color: P.muted,
      set: "old"
    })
  );
  const o = q * arrive(t, outrank), f = q * arrive(t, newFacts);
  link(L(1189, 1204), 695, L(1330, 1350), 695, {
    width: WEIGHT,
    alpha: o,
    draw: { t, at: outrank }
  });
  cross(L(1258, 1282), 695, 26, { alpha: q * later(t, outrank, 0.3), width: WEIGHT });
  factMark(L(1370, 1390), 695, { alpha: f });
  nameText(L("压过新的事实", "Outrank new facts"), L(1258, 1282), 755, { alpha: f, size: NOTE });
}
function readStage(s, t, q) {
  if (q <= 0) return;
  const [rules, reading, watching, proves] = ats(s, ["rules", "reading", "watching", "proves"]), lead = q * arrive(t, rules);
  documentMark(700, 290, 72, 92, { alpha: lead, rows: 3 });
  nameText(L("规则", "Rules"), 736, 412, { alpha: lead });
  link(790, 336, 1150, 336, { width: WEIGHT, alpha: lead, draw: { t, at: rules } });
  balanceMark(1210, 340, { alpha: lead });
  nameText(L("判断", "Judgment"), 1210, 412, { alpha: lead });
  const r = q * arrive(t, reading), mapX = L(523, 515);
  for (let i = 0; i < 8; i++) {
    const x = mapX + i % 4 * 62, y = 520 + Math.floor(i / 4) * 44;
    box2(x, y, 52, 34, { fill: P.row, stroke: P.ink, width: WEIGHT, alpha: r, radius: 4 });
  }
  nameText(L("读过指南", "The guidelines"), mapX + 122, 640, { alpha: r, size: NOTE });
  const w = q * arrive(t, watching);
  filmMark(1360, 560, { alpha: w });
  nameText(L("看过这部影片", "Watching this film"), 1360, 640, { alpha: w, size: NOTE });
  const p = q * arrive(t, proves);
  link(mapX + 225, 560, 940, 700, {
    width: WEIGHT,
    alpha: p,
    draw: { t, at: proves },
    route: "hv"
  });
  link(1320, 560, 980, 700, { width: WEIGHT, alpha: p, draw: { t, at: proves }, route: "hv" });
  cross(960, 720, 26, { alpha: q * later(t, proves, 0.3), width: WEIGHT });
  nameText(L("证明已经采用", "Adoption"), 960, 770, { alpha: p });
}
function workStage2(s, t, q) {
  if (q <= 0) return;
  const [adoption, realWork] = ats(s, ["adoption", "real-work"]), lead = q * arrive(t, adoption), w = q * arrive(t, realWork);
  illustrative(lead);
  nameText(L("采用", "Adoption"), 980, 290, { alpha: lead });
  personMark(680, 500, { alpha: lead });
  acceptedCard(800, 380, 400, 230, lead, { band: false });
  link(980, 380, 980, 324, { width: WEIGHT, alpha: lead, draw: { t, at: adoption } });
  extensionTag(1240, 344, lead);
  nameText(L("真实的工作", "Real work"), 980, 690, { alpha: w });
  beats(t, 1e3, 495, 150, [realWork], { alpha: w });
}
scenes["29"] = function(s, t) {
  const [reason, rules, adoption] = ats(s, ["reason", "rules", "adoption"]);
  outcomesStage(s, t, stageOut(t, reason));
  reasonStage(s, t, stageIn(t, reason) * stageOut(t, rules));
  readStage(s, t, stageIn(t, rules) * stageOut(t, adoption));
  workStage2(s, t, stageIn(t, adoption));
};

// picture/film/scenes/pending/scene.js
for (const s of film.segments)
  if (!scenes[s.id])
    scenes[s.id] = function(segment) {
      nameText(segment.title, 960, 490, { color: P.muted, width: 1200 });
      line(840, 560, 1080, 560, { color: P.line, width: 4 });
    };

// picture/film/playback.js
function drawScene(s, t, fade, words = fade) {
  const scene = scenes[s.id];
  if (!scene) throw Error(`Unimplemented scene ${s.id}`);
  layout.scene = s.id;
  setDrawing({ sceneFade: fade, wordFade: words });
  window.__sceneId = s.id;
  ctx.save();
  push(s, t);
  scene(s, t);
  ctx.restore();
  layout.scene = null;
  setDrawing({ sceneFade: 1, wordFade: 1 });
  window.__sceneId = null;
}
function drawOutside(s, t, fade, words = fade) {
  const outside = scenes[s.id]?.outside;
  if (!outside) return;
  setDrawing({ sceneFade: fade, wordFade: words });
  try {
    outside(s, t);
  } finally {
    setDrawing({ sceneFade: 1, wordFade: 1 });
  }
}
function drawAt(t) {
  setDrawing({ layout: { texts: [], draws: [], crosses: [], scene: null, time: t } });
  ctx.setTransform(resolution, 0, 0, resolution, 0, 0);
  ctx.globalAlpha = 1;
  ctx.fillStyle = P.ground;
  ctx.fillRect(0, 0, SCREEN.w, SCREEN.h);
  const creditStart = film.duration - film.credits_duration;
  if (t >= creditStart) {
    credits(t);
    publish(t);
    return;
  }
  const { s, next, shown: v, keep } = onScreen(t);
  drawOutside(v, t, keep);
  drawScene(v, t, keep);
  refusals(layout);
  chapterCard(next && opensChapter(next) && t >= next.start - 0.15 ? next : s, t);
  runningHead(s, t);
  caption(t);
  publish(t);
}
function publish(t) {
  window.__filmLayout = { time: t, texts: layout.texts, draws: layout.draws };
}
window.renderFrame = (t) => drawAt(t + (film.render_offset || 0));
window.renderCover = () => {
  setDrawing({ layout: { texts: [] } });
  ctx.setTransform(resolution, 0, 0, resolution, 0, 0);
  ctx.fillStyle = P.ground;
  ctx.fillRect(0, 0, SCREEN.w, SCREEN.h);
  titleSignature(1);
};
window.__filmScenes = scenes;
window.renderFrame(0);
