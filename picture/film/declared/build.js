import { at } from "../timing/anchors.js";

/* The builders the declared chapter shares: marks, rows and columns, and the ids of a subtree's leaves. */

export const ids = (s, names) => names.map((v) => at(s, v));
export const word = (id, text, o = {}) => ({ id, kind: "words", text, ...o });
export const phrase = (id, spans, o = {}) => ({ id, kind: "phrase", spans, ...o });
export const row = (id, cells, o = {}) => ({ id, row: cells, ...o });
export const column = (id, cells, o = {}) => ({ id, column: cells, ...o });
export const leaves = (cells) =>
  cells.flatMap((c) => (c.row ? leaves(c.row) : c.column ? leaves(c.column) : [c.id]));
