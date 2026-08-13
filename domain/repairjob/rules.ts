import { transition, type TransitionRule } from "@/domain/workorder/fsm";
import type { RepairJob, RepairJobEvent, RepairJobStatus } from "./types";

/** The repair-job state machine, expressed as data instead of an
 * imperative if/switch chain - kept in sync with
 * api/vms-plus-maintain-d-be/domain/repairjob/types.go's TransitionRules. */
export const TRANSITION_RULES: ReadonlyArray<TransitionRule<RepairJobStatus, RepairJobEvent>> = [
  { from: "scheduled", on: "open_repair", to: "in_progress" },
  { from: "in_progress", on: "close_repair", to: "completed" },
  { from: "scheduled", on: "cancel", to: "cancelled" },
  { from: "in_progress", on: "cancel", to: "cancelled" },
];

/** Pure: returns a NEW RepairJob, never mutates `job`. */
export function applyEvent(job: RepairJob, event: RepairJobEvent): RepairJob {
  const nextStatus = transition(job.status, event, TRANSITION_RULES);
  return { ...job, status: nextStatus };
}

/** Pure guard - returns a Thai error message, or null when closing is allowed. */
export function canClose(job: RepairJob, repairCost: number): string | null {
  if (job.status !== "in_progress") return "ต้องนำรถเข้าซ่อมก่อนจึงจะปิดงานซ่อมได้";
  if (repairCost < 0) return "ค่าซ่อมต้องไม่ติดลบ";
  return null;
}

/** Pure lookup table - used by components/selectors to render the Thai
 * label without duplicating the mapping (kept in sync with consts.go's
 * RepairRecordStatus* strings on the backend). */
export const REPAIR_STATUS_LABEL_TH: Record<RepairJobStatus, string> = {
  scheduled: "นัดหมายแล้ว",
  in_progress: "อยู่ระหว่างซ่อม",
  completed: "เสร็จสิ้น",
  cancelled: "ยกเลิก",
};
