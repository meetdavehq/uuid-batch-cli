import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { uuidBatch, uuidv4 } from "../src/uuid.js";

const RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

describe("uuidv4", () => {
  it("matches v4 shape", () => {
    assert.match(uuidv4(), RE);
  });
  it("batch unique", () => {
    const batch = uuidBatch(50);
    assert.equal(new Set(batch).size, 50);
  });
});
