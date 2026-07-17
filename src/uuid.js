import crypto from "node:crypto";

/** @returns {string} RFC 4122 UUID v4 */
export function uuidv4() {
  return crypto.randomUUID();
}

/**
 * @param {number} count
 * @returns {string[]}
 */
export function uuidBatch(count) {
  if (!Number.isInteger(count) || count < 1 || count > 100_000) {
    throw new Error("count must be an integer between 1 and 100000");
  }
  const out = [];
  for (let i = 0; i < count; i++) out.push(uuidv4());
  return out;
}
