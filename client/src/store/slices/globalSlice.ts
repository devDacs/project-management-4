import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface GlobalState {
  isDarkMode: boolean;
  isSidebarCollapsed: boolean;
  lastActiveProjectTab: string;
  lastActivePriorityTab: string;
}

const initialState: GlobalState = {
  isDarkMode: false,
  isSidebarCollapsed: false,
  lastActiveProjectTab: "Board",
  lastActivePriorityTab: "List",
};

const reducers = {
  toggleDarkMode: (state: GlobalState) => {
    state.isDarkMode = !state.isDarkMode;
  },

  toggleSidebarCollapsed: (state: GlobalState) => {
    state.isSidebarCollapsed = !state.isSidebarCollapsed;
  },

  setActiveProjectTab: (
    state: GlobalState,
    { payload }: PayloadAction<string>,
  ) => {
    state.lastActiveProjectTab = payload;
  },

  setActivePriorityTab: (
    state: GlobalState,
    { payload }: PayloadAction<string>,
  ) => {
    state.lastActivePriorityTab = payload;
  },
};

const globalSlice = createSlice({
  name: "global",
  initialState,
  reducers,
});

export const {
  toggleDarkMode,
  toggleSidebarCollapsed,
  setActiveProjectTab,
  setActivePriorityTab,
} = globalSlice.actions;

export default globalSlice.reducer;
