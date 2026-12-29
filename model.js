// Integer milliseconds on an ideal clock. An exact deadline check is allowed.
function pollTimeline(ready, timeout, interval) {
  if (
    ![ready, timeout, interval].every((n) => Number.isSafeInteger(n) && n >= 0) ||
    interval < 1 ||
    Math.floor(timeout / interval) > 1000
  )
    throw new RangeError("Choose nonnegative times, a positive interval and at most 1,001 checks.");
  const checks = [];
  for (let time = 0; time <= timeout; time += interval) {
    checks.push(time);
    if (time >= ready) return { checks, detected: time, lag: time - ready };
  }
  return { checks, detected: null, lag: null };
}

if (typeof module !== "undefined") module.exports = { pollTimeline };
