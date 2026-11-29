import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface GlobalState {
  isDarkMode: boolean;
  isSidebarCollapsed: boolean;
  lastActiveProjectTab: string;
}

const initialState: GlobalState = {
  isDarkMode: false,
  isSidebarCollapsed: false,
  lastActiveProjectTab: "Board",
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
};

const globalSlice = createSlice({
  name: "global",
  initialState,
  reducers,
});

export const { toggleDarkMode, toggleSidebarCollapsed, setActiveProjectTab } =
  globalSlice.actions;

export default globalSlice.reducer;
