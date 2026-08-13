import axiosInstance from "@/utils/axiosInstance";
import type { RepairJob, RepairType } from "@/domain/repairjob/types";

/**
 * Imperative Shell: the only file allowed to make HTTP calls for the
 * repair-job domain. Components/hooks call these functions; they never
 * import axiosInstance directly for repair-job data.
 *
 * The wire shape (snake_case) matches
 * api/vms-plus-maintain-d-be/domain/repairjob/types.go's RepairJob JSON
 * tags; mapToRepairJob() below is the single place that adapts it to the
 * camelCase RepairJob used by domain/repairjob and the store.
 */
interface RepairJobWire {
  id: string;
  mas_vehicle_uid: string;
  repair_type: RepairType;
  status: RepairJob["status"];
  service_center_name: string;
  repair_cost: number;
}

function mapToRepairJob(wire: RepairJobWire): RepairJob {
  return {
    id: wire.id,
    masVehicleUid: wire.mas_vehicle_uid,
    repairType: wire.repair_type,
    status: wire.status,
    serviceCenterName: wire.service_center_name,
    repairCost: wire.repair_cost,
  };
}

export interface CreateRepairJobPayload {
  mas_vehicle_uid: string;
  repair_type: RepairType;
  service_center_name: string;
}

export async function createRepairJob(payload: CreateRepairJobPayload): Promise<RepairJob> {
  const { data } = await axiosInstance.post<RepairJobWire>("/repair-jobs", payload);
  return mapToRepairJob(data);
}

export async function openRepairJob(id: string): Promise<RepairJob> {
  const { data } = await axiosInstance.post<RepairJobWire>(`/repair-jobs/${id}/open`);
  return mapToRepairJob(data);
}

export async function closeRepairJob(id: string, repairCost: number): Promise<RepairJob> {
  const { data } = await axiosInstance.post<RepairJobWire>(`/repair-jobs/${id}/close`, {
    repair_cost: repairCost,
  });
  return mapToRepairJob(data);
}
