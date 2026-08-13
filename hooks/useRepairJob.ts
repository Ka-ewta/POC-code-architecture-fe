import { useCallback } from "react";
import { useAppDispatch } from "@/store/hooks";
import { upserted } from "@/store/features/repairjob/repairJobSlice";
import {
  createRepairJob,
  openRepairJob,
  closeRepairJob,
  type CreateRepairJobPayload,
} from "@/services/repairJobService";

/**
 * Composes the Imperative Shell (services/) with the store - this is the
 * "higher-order function" composition boundary from the FP theory:
 * components call this hook and never import services/repairJobService or
 * store/features/repairjob directly.
 */
export function useRepairJob() {
  const dispatch = useAppDispatch();

  const create = useCallback(
    async (payload: CreateRepairJobPayload) => {
      const job = await createRepairJob(payload);
      dispatch(upserted(job));
      return job;
    },
    [dispatch],
  );

  const openRepair = useCallback(
    async (id: string) => {
      const job = await openRepairJob(id);
      dispatch(upserted(job));
      return job;
    },
    [dispatch],
  );

  const closeRepair = useCallback(
    async (id: string, repairCost: number) => {
      const job = await closeRepairJob(id, repairCost);
      dispatch(upserted(job));
      return job;
    },
    [dispatch],
  );

  return { create, openRepair, closeRepair };
}
