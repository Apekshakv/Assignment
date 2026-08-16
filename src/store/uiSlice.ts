import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type DashboardSection = "feed" | "trending" | "favorites";

interface UiState {
  darkMode: boolean;
  activeSection: DashboardSection;
  settingsOpen: boolean;
}

const initialState: UiState = {
  darkMode: true,
  activeSection: "feed",
  settingsOpen: false,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    toggleDarkMode(state) {
      state.darkMode = !state.darkMode;
    },
    setDarkMode(state, action: PayloadAction<boolean>) {
      state.darkMode = action.payload;
    },
    setActiveSection(state, action: PayloadAction<DashboardSection>) {
      state.activeSection = action.payload;
    },
    setSettingsOpen(state, action: PayloadAction<boolean>) {
      state.settingsOpen = action.payload;
    },
  },
});

export const { toggleDarkMode, setDarkMode, setActiveSection, setSettingsOpen } = uiSlice.actions;
export default uiSlice.reducer;
