import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { AppState } from "../../index";
import { DivId } from "../tree/types";

export type ActiveElementState = DivId | null;

export const activeElementSlice = createSlice<ActiveElementState, {
    setActiveElement: (state: ActiveElementState, action: PayloadAction<DivId>) => ActiveElementState,
    resetActivePath: (state: ActiveElementState) => ActiveElementState
}>({
    name: 'activeElement',
    initialState: null,
    reducers: {
        setActiveElement: (state: ActiveElementState, action: PayloadAction<ActiveElementState>) => {
            return action.payload;
        },
        resetActivePath: () => {
            return null;
        },
    },
});

export const {
    setActiveElement,
    resetActivePath,
} = activeElementSlice.actions;

export const selectActiveElementId = (state: AppState) => state.currentProject.activeElement;
