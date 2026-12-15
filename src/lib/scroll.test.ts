import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { computeScrollTop, isRectVisible } from "./scroll.ts";

describe("placement d'écran", () => {
  it("computeScrollTop place le haut de l'élément sous l'en-tête fixe", () => {
    // Élément à 500 px du haut du viewport, scroll actuel 1000, en-tête 72.
    assert.equal(computeScrollTop(500, 1000, 72), 1428);
    // Jamais négatif.
    assert.equal(computeScrollTop(10, 0, 72), 0);
    assert.equal(computeScrollTop(-50, 30, 72), 0);
  });

  it("isRectVisible tient compte de l'en-tête fixe et du bas d'écran", () => {
    assert.equal(isRectVisible({ top: 100, bottom: 300 }, 800, 72), true);
    // Caché sous l'en-tête fixe.
    assert.equal(isRectVisible({ top: 40, bottom: 300 }, 800, 72), false);
    // En dessous du champ de vision.
    assert.equal(isRectVisible({ top: 700, bottom: 900 }, 800, 72), false);
    // Partiellement visible en bas : pas entièrement visible.
    assert.equal(isRectVisible({ top: 750, bottom: 810 }, 800, 72), false);
  });
});
