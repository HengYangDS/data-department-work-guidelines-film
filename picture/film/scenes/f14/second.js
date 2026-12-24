/* Scene 14, sentences 4 and 5: a material change of scope or risk taken back to the authorized decision owner, the
 * change and the decision that resolves it written into the existing work record; and the five questions to answer
 * before acting on the delivery page. Each sentence is one shot; sub-shots cut on a word of the sentence, and names
 * stay in a window of three with one role colour. */

import {
  WEIGHT,
  boundaryFrame,
  documentMark,
  force,
  gearMark,
  later,
  personMark,
  tile,
} from "../../case/objects.js";
import { link } from "../../drawing/links.js";
import { line } from "filmkit/drawing/strokes.js";
import { nameText } from "../../naming/names.js";
import { NOTE } from "filmkit/naming/names.js";
import { P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { at } from "../../timing/anchors.js";
import { shot } from "../../timing/shots.js";
import { alpha, ats, inkRecord, widest } from "./parts.js";

export function secondShots(s, t, edge) {
  // S3 — a material change of scope or risk returns to the authorized decision owner; the change and the decision that
  // resolves it are written into the existing work record.
  {
    const DX = L(0, 12),
      SCOPE = { x: 960 + DX, y: 590 },
      OWNER = { x: L(1180, 1250), y: 344 },
      RECORD = { left: L(700, 660), top: 290, w: 96, h: 120 },
      [scope, changes, back, owner, theChange, resolves, record] = ats(s, [
        "scope-risk",
        "changes",
        "return",
        "decision-owner",
        "the-change",
        "resolves",
        "record",
      ]),
      ownerName = L("经授权的决策负责人", "The authorized decision owner"),
      decision = L("解决它的决定", "The decision that resolves it"),
      nameRight = OWNER.x - 40,
      rx = RECORD.left + RECORD.w / 2,
      draw = (g, keys) => {
        const has = (k) => keys.includes(k);
        if (has("scope")) {
          const a = g * alpha(t, scope),
            grow = later(t, changes, 0.15, 0.9),
            hw = 120 + 40 * grow,
            hh = 70 + 22 * grow;
          boundaryFrame(SCOPE.x - hw, SCOPE.y - hh, SCOPE.x + hw, SCOPE.y + hh, { alpha: a });
          gearMark(SCOPE.x, SCOPE.y, 24, { alpha: a });
          nameText(L("范围或风险", "Scope or risk"), SCOPE.x, SCOPE.y - 122, { alpha: a });
        }
        if (has("changes"))
          nameText(L("实质改变", "Materially changes"), SCOPE.x, SCOPE.y + 126, {
            alpha: g * alpha(t, changes),
            color: P.muted,
          });
        if (has("owner")) {
          const o = g * alpha(t, owner),
            w = g * alpha(t, Math.min(back, owner));
          if (has("scope"))
            link(SCOPE.x + 164, SCOPE.y - 30, OWNER.x, OWNER.y + 34, {
              route: "hv",
              color: P.authority,
              width: WEIGHT,
              alpha: w,
              draw: { t, at: Math.min(back, owner) },
            });
          personMark(OWNER.x, OWNER.y, { color: P.authority, alpha: o });
          force("must", nameRight - widest(ownerName, NOTE) - 24, OWNER.y, 32, o);
          nameText(ownerName, nameRight, OWNER.y, { align: "right", alpha: o, size: NOTE });
        }
        if (has("theChange"))
          nameText(L("改变", "The change"), rx - 14, SCOPE.y - 60, {
            align: "right",
            alpha: g * alpha(t, theChange),
            size: NOTE,
          });
        if (has("decision"))
          nameText(decision, nameRight, OWNER.y + 60, {
            align: "right",
            alpha: g * alpha(t, resolves),
            size: NOTE,
          });
        if (has("record")) {
          const rec = g * alpha(t, record);
          link(SCOPE.x - 164, SCOPE.y, rx, RECORD.top + RECORD.h + 8, {
            route: "hv",
            width: WEIGHT,
            alpha: rec,
            draw: { t, at: record },
          });
          link(nameRight - widest(decision, NOTE) - 12, OWNER.y + 60, RECORD.left + RECORD.w + 8, OWNER.y + 60, {
            width: WEIGHT,
            alpha: rec,
            draw: { t, at: record },
            color: P.authority,
          });
          inkRecord(RECORD.left, RECORD.top, RECORD.w, RECORD.h, { alpha: rec });
          nameText(L("现有的工作记录", ["The existing", "work record"]), rx, RECORD.top - L(28, 48), {
            alpha: rec,
          });
        }
      },
      shots = en
        ? [
            [edge(3), changes, ["scope"]],
            [changes, owner, ["scope", "changes"]],
            [owner, theChange, ["scope", "changes", "owner"]],
            [theChange, resolves, ["scope", "owner", "theChange"]],
            [resolves, record, ["owner", "theChange", "decision"]],
            [record, edge(4), ["decision", "record"]],
          ]
        : [
            [edge(3), changes, ["scope"]],
            [changes, owner, ["scope", "changes"]],
            [owner, theChange, ["scope", "changes", "owner"]],
            [theChange, resolves, ["scope", "owner", "theChange"]],
            [resolves, record, ["owner", "theChange", "decision"]],
            [record, edge(4), ["theChange", "decision", "record"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }

  // S4 — the five questions to answer before acting, on the delivery page: the page with its five rows, its name and
  // the page's gold tile.
  {
    const five = at(s, "five"),
      tileAt = en ? five : at(s, "page"),
      draw = (g, keys) => {
        const has = (k) => keys.includes(k);
        if (has("doc")) {
          documentMark(870, 392, 180, 236, { alpha: g * alpha(t, five), rows: 0 });
          for (let k = 0; k < 5; k++) {
            const ry = 392 + 66 + k * 34;
            line(898, ry, 898 + (k % 2 ? 80 : 112), ry, {
              color: P.ink,
              width: WEIGHT,
              alpha: g * later(t, five, 0.1 + 0.15 * k),
            });
          }
          nameText(L("动手前要回答的五个问题", "Five questions before acting"), 960, 664, {
            alpha: g * alpha(t, five),
          });
        }
        if (has("tile")) {
          const p = g * alpha(t, tileAt);
          tile(L("执行与交付", "Execution and Delivery"), 960, 300, 384, p, {
            edge: P.authority,
            h: 96,
            set: "pages",
          });
          link(960, 348, 960, 394, { width: WEIGHT, alpha: p, draw: { t, at: tileAt }, end: false });
        }
      },
      shots = en
        ? [
            [edge(4), five, ["doc", "tile"]],
            [five, null, ["doc", "tile"]],
          ]
        : [
            [edge(4), tileAt, ["doc"]],
            [tileAt, null, ["doc", "tile"]],
          ];
    shots.forEach(([from, to, keys]) => {
      const g = shot(t, from, to);
      if (g > 0) draw(g, keys);
    });
  }
}
