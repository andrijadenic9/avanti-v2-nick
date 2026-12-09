/**
 * Programmatic "jumps" (sub-nav pills) vs. the wheel gesture still in flight.
 *
 * Lenis lets any wheel event retarget the current scroll. Without a guard, a
 * pill clicked mid-scroll was cancelled by the very next wheel notch or
 * trackpad-momentum event, and the page stopped halfway. So while a jump runs,
 * and until that same wheel stream pauses, wheel input is swallowed (wired up
 * through Lenis' `virtualScroll` option in `SmoothScroll`). The navbar also
 * holds its tucked state during a jump, so the bar under the cursor stays put
 * for the next click.
 */

/** A pause this long ends the wheel gesture that was running at click time. */
const GESTURE_GAP_MS = 140;
/** After landing, never hold the wheel for longer than this. */
const MAX_HOLD_AFTER_MS = 700;

let jumping = false;
let jumpId = 0;
let holdUntil = 0;
let lastWheelAt = 0;

export function startScrollJump() {
  jumpId++;
  jumping = true;
}

/**
 * Released two frames later, after the jump's last scroll event has reached
 * the navbar (an instant, reduced-motion jump would otherwise still tuck it).
 */
export function endScrollJump() {
  const id = jumpId;
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      if (id !== jumpId || !jumping) return; // a newer jump is running
      jumping = false;
      holdUntil = performance.now() + MAX_HOLD_AFTER_MS;
    }),
  );
}

export function isScrollJumping() {
  return jumping;
}

/**
 * Call once per wheel event. Returns true when the event belongs to the
 * gesture a jump interrupted and must be ignored.
 */
export function shouldSwallowWheel(): boolean {
  const now = performance.now();
  const gap = now - lastWheelAt;
  lastWheelAt = now;
  if (jumping) return true;
  if (now < holdUntil && gap < GESTURE_GAP_MS) return true;
  holdUntil = 0;
  return false;
}
