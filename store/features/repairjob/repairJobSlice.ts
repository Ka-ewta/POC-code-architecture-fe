import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { applyEvent } from "@/domain/repairjob/rules";
import type { RepairJob, RepairJobEvent } from "@/domain/repairjob/types";

interface RepairJobState {
  items: RepairJob[];
}

const initialState: RepairJobState = { items: [] };

const repairJobSlice = createSlice({
  name: "repairJob",
  initialState,
  reducers: {
    // Redux Toolkit reducers are pure functions by construction (Immer
    // handles copy-on-write under the hood) - this is the Immutability
    // principle from the FP theory applied for free by the tooling.
    // Don't fight it by mutating state outside a reducer.
    upserted(state, action: PayloadAction<RepairJob>) {
      const idx = state.items.findIndex((j) => j.id === action.payload.id);
      if (idx >= 0) state.items[idx] = action.payload;
      else state.items.push(action.payload);
    },
    // The reducer only knows HOW to store state; the actual business
    // decision (is this transition legal?) is delegated to the pure
    // domain function applyEvent - keeping the FSM rules in one place.
    eventApplied(state, action: PayloadAction<{ id: string; event: RepairJobEvent }>) {
      const idx = state.items.findIndex((j) => j.id === action.payload.id);
      if (idx < 0) return;
      state.items[idx] = applyEvent(state.items[idx], action.payload.event);
    },
  },
});

export const { upserted, eventApplied } = repairJobSlice.actions;
export default repairJobSlice.reducer;
