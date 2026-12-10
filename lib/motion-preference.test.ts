import test from "node:test";
import assert from "node:assert/strict";
import {
  getMotionStatusSummary,
  parseStoredMotionMode,
  resolveReducedMotion,
} from "./motion-preference";

test("parseStoredMotionMode defaults cleanly to system for unknown values", () => {
  assert.equal(parseStoredMotionMode("full"), "full");
  assert.equal(parseStoredMotionMode("reduced"), "reduced");
  assert.equal(parseStoredMotionMode("system"), "system");
  assert.equal(parseStoredMotionMode(null), "system");
  assert.equal(parseStoredMotionMode(undefined), "system");
  assert.equal(parseStoredMotionMode("invalid"), "system");
});

test("resolveReducedMotion respects system default while allowing explicit overrides", () => {
  assert.equal(resolveReducedMotion("system", false), false);
  assert.equal(resolveReducedMotion("system", true), true);
  assert.equal(resolveReducedMotion("full", true), false);
  assert.equal(resolveReducedMotion("full", false), false);
  assert.equal(resolveReducedMotion("reduced", false), true);
  assert.equal(resolveReducedMotion("reduced", true), true);
});

test("getMotionStatusSummary reports accurate live mode description", () => {
  assert.match(
    getMotionStatusSummary("system", true),
    /Following Device.*Reduced/i
  );
  assert.match(
    getMotionStatusSummary("system", false),
    /Following Device.*Full Cinematic/i
  );
  assert.equal(getMotionStatusSummary("full", true), "Full Cinematic Motion Active");
  assert.equal(getMotionStatusSummary("reduced", false), "Reduced Motion Active");
});
