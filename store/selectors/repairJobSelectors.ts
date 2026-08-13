import type { RootState } from "@/store";
import { REPAIR_STATUS_LABEL_TH } from "@/domain/repairjob/rules";

export const selectRepairJobs = (state: RootState) => state.repairJob.items;

export const selectRepairJobById = (id: string) => (state: RootState) =>
  state.repairJob.items.find((j) => j.id === id);

/** Pure derived computation - no fetch, no side effect. Safe to wrap with
 * reselect's createSelector later if memoization becomes worthwhile. */
export const selectRepairJobStatusLabel = (id: string) => (state: RootState) => {
  const job = selectRepairJobById(id)(state);
  return job ? REPAIR_STATUS_LABEL_TH[job.status] : undefined;
};
