/**
 * Generic, reusable Finite State Machine shared by every "work order"
 * shaped domain in Maintain-D (repair jobs today; vehicle replacement, fuel
 * top-up, parts inventory later). Mirrors
 * api/vms-plus-maintain-d-be/domain/workorder/fsm.go so the same state
 * machine rules can be reasoned about identically on both sides.
 *
 * Hard rule: nothing in domain/ may import axios, call fetch, touch
 * localStorage/window, or import from services/ or store/. Pure types and
 * pure functions only, so this layer is testable without rendering a
 * component or mocking the network.
 */

export interface TransitionRule<Status extends string, Event extends string> {
  from: Status;
  on: Event;
  to: Status;
}

/**
 * Pure function: given the current status, an incoming event, and the
 * table of rules that define a domain's state machine, returns the next
 * status - or throws if no rule matches.
 */
export function transition<Status extends string, Event extends string>(
  current: Status,
  event: Event,
  rules: ReadonlyArray<TransitionRule<Status, Event>>,
): Status {
  const rule = rules.find((r) => r.from === current && r.on === event);
  if (!rule) {
    throw new Error(`workorder: invalid transition "${event}" on status "${current}"`);
  }
  return rule.to;
}
