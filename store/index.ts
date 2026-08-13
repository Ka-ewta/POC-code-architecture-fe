import { configureStore } from "@reduxjs/toolkit";
import repairJobReducer from "./features/repairjob/repairJobSlice";

/**
 * Root store. Add each new domain's slice here as it's built (fuel,
 * vehicletransfer, partsinventory, ...) following the same pattern as
 * repairJob below - one feature folder under store/features/, combined
 * here.
 */
export const store = configureStore({
  reducer: {
    repairJob: repairJobReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
