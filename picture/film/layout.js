/* Layout: a group of marks placed from their measured boxes and one declared relation.

 * A mark states its own box — a name its measured width and line height, a card its content's size, a chart its
 * data's span — and a group says how its marks stand to each other: in a row, in a column, at one gap. `place` puts
 * the group on the screen by an edge or a centre. No mark's x or y is typed where it is drawn: a scene places groups
 * and draws each mark at the box the group gave it (T-13, the owner's 「全局性地，禁止手动坐标」, 2026-12-04 14:04:04).
 * A relation it cannot lay out — an unknown side or alignment, a pitch narrower than its widest cell or given a gap
 * too, a list of gaps that does not fit its cells — is refused with an error, never guessed.
 */

/** The frame every group is placed on, and the size the film draws at. */
export const SCREEN = Object.freeze({ w: 1920, h: 1080 });

/** A mark's measured box. */
export const box = (w, h) => ({ w, h });

const refuse = (what, value, known) => {
  if (!known.includes(value))
    throw Error(`layout: ${what} ${JSON.stringify(value)} is not one of ${known.join(", ")}`);
};

/** A row: the cells side by side, one gap between neighbours, aligned by their tops, middles or bottoms. With `pitch`
 * the cells' centres stand that far apart instead, so cells of different widths keep one rhythm and the middle one of
 * an odd row stands on the row's centre; the row's box then holds the widest cell at either end. A pitch takes no gap,
 * and is never narrower than the widest cell. */
export function row(cells, { gap = 0, pitch = null, align = "top" } = {}) {
  refuse("row align", align, ["top", "middle", "bottom"]);
  const h = Math.max(0, ...cells.map((c) => c.h)),
    widest = Math.max(0, ...cells.map((c) => c.w));
  if (pitch !== null && (gap || pitch < widest))
    throw Error(`layout: a row's pitch ${pitch} takes no gap and holds its widest cell, ${widest}`);
  let x = 0;
  const placed = cells.map((c, i) => {
    const y = align === "middle" ? (h - c.h) / 2 : align === "bottom" ? h - c.h : 0;
    const cell = { ...c, x: pitch === null ? x : widest / 2 + i * pitch - c.w / 2, y };
    x += c.w + gap;
    return cell;
  });
  const w = pitch === null ? x - gap : widest + (cells.length - 1) * pitch;
  return { w: Math.max(0, w), h, cells: placed };
}

/** A column: the cells stacked, aligned by their lefts, centres or rights. `gap` is one gap between every two
 * neighbours, or a list of one gap for each pair of neighbours, top to bottom. */
export function column(cells, { gap = 0, align = "left" } = {}) {
  refuse("column align", align, ["left", "center", "right"]);
  const gaps = Array.isArray(gap) ? gap : cells.slice(1).map(() => gap);
  if (gaps.length !== Math.max(0, cells.length - 1))
    throw Error(
      `layout: a column of ${cells.length} cells takes ${cells.length - 1} gaps, not ${gaps.length}`,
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

/* A placed cell and every cell nested in it, moved by (dx, dy): a nested group's cells stand relative to it until it
 * is placed. */
const moved = (cell, dx, dy) => {
  const x = cell.x + dx,
    y = cell.y + dy;
  return cell.cells
    ? { ...cell, x, y, cells: cell.cells.map((c) => moved(c, x, y)) }
    : { ...cell, x, y };
};

/** The group on the screen: at an edge, or centred on a line; every cell moves with it, nested cells too. */
export function place(group, { x = null, y = null, centerX = null, centerY = null } = {}) {
  const at = centerX === null ? (x ?? 0) : centerX - group.w / 2;
  const down = centerY === null ? (y ?? 0) : centerY - group.h / 2;
  return { ...group, x: at, y: down, cells: group.cells.map((c) => moved(c, at, down)) };
}

/** The height a stage's box is centred on: the engine's vertical gate reads a still stage within 50 px of it. */
export const STAGE_MIDDLE = 510;

/** A box already standing on the screen: a point on a curve, a tick on an axis, a span of a chart. */
export const boxAt = (x, y, w = 0, h = 0) => ({ x, y, w, h });

/** A cell attached to a placed box: on one side of it at one gap, and along that side at its start, centre or end (a
 * name to its mark, a chart's title over its top-left corner, an open place above a point of a chart). */
export function attach(anchor, cell, { side = "below", gap = 0, align = "center" } = {}) {
  refuse("attach side", side, ["above", "below", "left", "right"]);
  refuse("attach align", align, ["start", "center", "end"]);
  const along = (from, room, size) =>
    align === "start" ? from : align === "end" ? from + room - size : from + (room - size) / 2;
  if (side === "above" || side === "below")
    return {
      ...cell,
      x: along(anchor.x, anchor.w, cell.w),
      y: side === "above" ? anchor.y - gap - cell.h : anchor.y + anchor.h + gap,
    };
  return {
    ...cell,
    x: side === "left" ? anchor.x - gap - cell.w : anchor.x + anchor.w + gap,
    y: along(anchor.y, anchor.h, cell.h),
  };
}
