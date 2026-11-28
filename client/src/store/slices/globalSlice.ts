import { createSlice } from "@reduxjs/toolkit";

interface GlobalState {
  isDarkMode: boolean;
  isSidebarCollapsed: boolean;
}

const initialState: GlobalState = {
  isDarkMode: false,
  isSidebarCollapsed: false,
};

const reducers = {
  toggleDarkMode: (state: GlobalState) => {
    state.isDarkMode = !state.isDarkMode;
  },

  toggleSidebarCollapsed: (state: GlobalState) => {
    state.isSidebarCollapsed = !state.isSidebarCollapsed;
  },
};

const globalSlice = createSlice({
  name: "global",
  initialState,
  reducers,
});

export const { toggleDarkMode, toggleSidebarCollapsed } = globalSlice.actions;

export default globalSlice.reducer;
