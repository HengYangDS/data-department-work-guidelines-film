/** The layout primitive: boxes, rows, columns and placement, with no screen drawn. */
import test from "node:test";
import assert from "node:assert/strict";

import { SCREEN, attach, box, boxAt, column, place, row } from "../../picture/film/layout.js";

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

test("a row on a pitch keeps its cells' centres that far apart and its middle cell on its centre", () => {
  const r = place(row([box(92, 58), box(80, 58), box(58, 58)], { pitch: 540 }), {
    centerX: SCREEN.w / 2,
  });
  const centres = r.cells.map((c) => c.x + c.w / 2);
  close(r.w, 92 + 2 * 540);
  close(centres[1] - centres[0], 540);
  close(centres[2] - centres[1], 540);
  close(centres[1], SCREEN.w / 2);
  close(r.x, centres[0] - 92 / 2);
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
  close(p.x + p.w / 2, 960);
});

test("an empty group takes no space and places at its edge", () => {
  const r = row([], { gap: 10 });
  close(r.w, 0);
  close(r.h, 0);
  const p = place(r, { x: 100, y: 200 });
  close(p.x, 100);
  close(p.y, 200);
});

test("attach stands a cell one gap from a placed box, centred along that side", () => {
  const mark = boxAt(100, 200, 40, 20),
    name = box(60, 10);
  const above = attach(mark, name, { side: "above", gap: 22 });
  close(above.x, 90);
  close(above.y, 200 - 22 - 10);
  const below = attach(mark, name, { side: "below", gap: 22 });
  close(below.y, 242);
  const right = attach(mark, name, { side: "right", gap: 12 });
  close(right.x, 152);
  close(right.y, 205);
  const left = attach(mark, name, { side: "left", gap: 12 });
  close(left.x, 28);
  // A point anchors as a box with no size: the cell centres on it.
  const onPoint = attach(boxAt(500, 300), name, { side: "above", gap: 5 });
  close(onPoint.x, 470);
  close(onPoint.y, 285);
  close(onPoint.w, 60);
});

test("attach aligns a cell to the start or end of the side it stands on", () => {
  const chart = boxAt(300, 430, 780, 300),
    title = box(116, 29);
  const corner = attach(chart, title, { side: "above", gap: 22, align: "start" });
  close(corner.x, 300);
  close(corner.y, 430 - 22 - 29);
  close(attach(chart, title, { side: "above", gap: 22, align: "end" }).x, 300 + 780 - 116);
  close(attach(chart, title, { side: "right", gap: 10, align: "end" }).y, 430 + 300 - 29);
});

test("a row aligned by its bottoms stands every cell on the row's foot", () => {
  const r = row([box(40, 100), box(30, 136), box(20, 3)], { gap: 10, align: "bottom" });
  close(r.h, 136);
  close(r.cells[0].y, 36);
  close(r.cells[1].y, 0);
  close(r.cells[2].y, 133);
});

test("place centres a group on a horizontal line", () => {
  const p = place(column([box(80, 40), box(60, 20)], { gap: 10 }), { x: 100, centerY: 510 });
  close(p.y, 510 - 70 / 2);
  close(p.cells[0].y, 475);
  close(p.cells[1].y, 525);
  close(p.x, 100);
});

test("place moves a nested group's cells with it, at every depth", () => {
  const inner = column([box(40, 30), box(60, 10)], { gap: 5, align: "center" }),
    p = place(row([box(20, 20), inner], { gap: 12 }), { x: 100, y: 200 }),
    [, cell] = p.cells,
    [mark, name] = cell.cells;
  close(cell.x, 132);
  close(mark.x, 132 + 10);
  close(mark.y, 200);
  close(name.x, 132);
  close(name.y, 200 + 35);
  const deep = place(row([row([inner])]), { x: 7, y: 9 });
  close(deep.cells[0].cells[0].cells[1].y, 9 + 35);
});

test("a column aligns its cells by their lefts or their rights", () => {
  const cells = [box(80, 10), box(40, 10)],
    left = column(cells, { align: "left" }),
    right = column(cells, { align: "right" });
  close(left.cells[1].x, 0);
  close(right.cells[0].x, 0);
  close(right.cells[1].x, 40);
});

test("an empty column takes no space", () => {
  const c = column([], { gap: 10 });
  close(c.w, 0);
  close(c.h, 0);
  close(column([], { gap: [] }).h, 0);
});

test("a column takes one gap for each pair of neighbours, top to bottom", () => {
  const c = column([box(80, 29), box(1000, 56), box(480, 500), box(60, 29)], { gap: [30, 28, 30] });
  close(c.cells[1].y, 29 + 30);
  close(c.cells[2].y, 29 + 30 + 56 + 28);
  close(c.cells[3].y, 29 + 30 + 56 + 28 + 500 + 30);
  close(c.h, 29 + 30 + 56 + 28 + 500 + 30 + 29);
});

test("attach on the left or the right aligns to the start of that side", () => {
  const mark = boxAt(100, 200, 40, 60),
    name = box(30, 10);
  const right = attach(mark, name, { side: "right", gap: 8, align: "start" });
  close(right.x, 148);
  close(right.y, 200);
  const left = attach(mark, name, { side: "left", gap: 8, align: "start" });
  close(left.x, 62);
  close(left.y, 200);
});

test("the primitive refuses what it cannot lay out", () => {
  const mark = boxAt(0, 0, 10, 10),
    cell = box(4, 4);
  assert.throws(() => attach(mark, cell, { side: "over" }), /side/);
  assert.throws(() => attach(mark, cell, { align: "middle" }), /align/);
  assert.throws(() => row([cell], { align: "center" }), /align/);
  assert.throws(() => column([cell], { align: "middle" }), /align/);
  assert.throws(() => row([box(100, 4), box(40, 4)], { pitch: 90 }), /pitch/);
  assert.throws(() => row([box(100, 4), box(40, 4)], { pitch: 120, gap: 10 }), /pitch/);
  assert.throws(() => column([cell, cell, cell], { gap: [4] }), /gap/);
});
