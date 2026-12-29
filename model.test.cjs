const test = require("node:test");
const assert = require("node:assert/strict");
const { pollTimeline } = require("./model.js");

test("success on the first poll after readiness", () => {
  assert.deepEqual(pollTimeline(1200, 3000, 500), {
    checks: [0, 500, 1000, 1500],
    detected: 1500,
    lag: 300,
  });
});
test("an exact deadline succeeds and a later check never runs", () => {
  assert.equal(pollTimeline(1000, 1000, 500).detected, 1000);
  assert.equal(pollTimeline(950, 980, 500).detected, null);
  assert.equal(pollTimeline(0, 0, 500).detected, 0);
});
test("rejects zero intervals and unbounded traces", () => {
  for (const args of [
    [1, 5, 0],
    [1, 2000, 1],
    [-1, 100, 10],
  ])
    assert.throws(() => pollTimeline(...args));
});
