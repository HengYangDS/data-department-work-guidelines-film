/** The layout primitive: boxes, rows, columns and placement, with no screen drawn. */
import test from "node:test";
import assert from "node:assert/strict";

import { SCREEN, box, column, middleOf, place, row } from "../../picture/film/layout.js";

const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} != ${b}`);

test("a row packs its cells at one gap and reports the width its content needs", () => {
  const r = row([box(100, 20), box(50, 40), box(30, 10)], { gap: 12, align: "middle" });
  close(r.w, 100 + 12 + 50 + 12 + 30);
  close(r.h, 40);
  close(r.cells[0].x, 0);
  close(r.cells[1].x, 112);
  close(r.cells[2].x, 174);
  close(r.cells[0].y, 10);
  close(r.cells[1].y, 0);
});

test("a column stacks its cells and aligns them by their centres", () => {
  const c = column([box(80, 10), box(40, 10), box(120, 10)], { gap: 6, align: "center" });
  close(c.w, 120);
  close(c.h, 42);
  close(c.cells[0].x, 20);
  close(c.cells[1].x, 40);
  close(c.cells[2].x, 0);
  close(c.cells[1].y, 16);
});

test("place centres a group on a line and moves every cell with it", () => {
  const r = row([box(100, 20), box(60, 20)], { gap: 20 });
  const p = place(r, { centerX: SCREEN.w / 2, y: 300 });
  close(p.x, 960 - 90);
  close(p.cells[0].x, 870);
  close(p.cells[1].x, 990);
  close(p.y, 300);
  const mid = middleOf(p);
  close(mid.x, 960);
  close(mid.y, 310);
});

test("an empty group takes no space and places at its edge", () => {
  const r = row([], { gap: 10 });
  close(r.w, 0);
  close(r.h, 0);
  const p = place(r, { x: 100, y: 200 });
  close(p.x, 100);
  close(p.y, 200);
});
