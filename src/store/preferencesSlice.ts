import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ContentCategory, ContentSource, UserPreferences } from "@/types";

const initialState: UserPreferences = {
  categories: ["technology", "finance"],
  sources: ["news", "recommendation", "social"],
};

const preferencesSlice = createSlice({
  name: "preferences",
  initialState,
  reducers: {
    toggleCategory(state, action: PayloadAction<ContentCategory>) {
      const category = action.payload;
      if (state.categories.includes(category)) {
        state.categories = state.categories.filter((c) => c !== category);
      } else {
        state.categories.push(category);
      }
    },
    toggleSource(state, action: PayloadAction<ContentSource>) {
      const source = action.payload;
      if (state.sources.includes(source)) {
        state.sources = state.sources.filter((s) => s !== source);
      } else {
        state.sources.push(source);
      }
    },
    setPreferences(state, action: PayloadAction<UserPreferences>) {
      return action.payload;
    },
  },
});

export const { toggleCategory, toggleSource, setPreferences } = preferencesSlice.actions;
export default preferencesSlice.reducer;
