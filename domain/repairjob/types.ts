/**
 * Pure Functional Core for the repair-job work order (งานซ่อม/แจ้งรถเสีย/
 * อุบัติเหตุ/นัดหมายบำรุงรักษา), mirroring
 * api/vms-plus-maintain-d-be/domain/repairjob and the existing
 * RepairStatusEnum in app/types/repair-management/repair-type.ts.
 */

export type RepairJobStatus = "scheduled" | "in_progress" | "completed" | "cancelled";

export type RepairJobEvent = "open_repair" | "close_repair" | "cancel";

export type RepairType = "maintenance" | "breakdown" | "accident";

/** Immutable value type - functions in domain/repairjob never mutate a
 * RepairJob in place, they always return a new object (see rules.ts). */
export interface RepairJob {
  id: string;
  masVehicleUid: string;
  repairType: RepairType;
  status: RepairJobStatus;
  serviceCenterName: string;
  repairCost?: number;
}
