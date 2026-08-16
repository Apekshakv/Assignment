import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ContentItem, FetchContentParams } from "@/types";
import { fetchContent } from "@/lib/api";

interface ContentState {
  items: ContentItem[];
  order: string[];
  favoriteIds: string[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
  page: number;
  hasMore: boolean;
  searchQuery: string;
}

const initialState: ContentState = {
  items: [],
  order: [],
  favoriteIds: [],
  status: "idle",
  error: null,
  page: 0,
  hasMore: true,
  searchQuery: "",
};

export const loadContent = createAsyncThunk(
  "content/load",
  async (params: FetchContentParams) => {
    const items = await fetchContent(params);
    return { items, page: params.page };
  }
);

const contentSlice = createSlice({
  name: "content",
  initialState,
  reducers: {
    resetFeed(state) {
      state.items = [];
      state.order = [];
      state.page = 0;
      state.hasMore = true;
      state.status = "idle";
    },
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
    },
    toggleFavorite(state, action: PayloadAction<string>) {
      const id = action.payload;
      if (state.favoriteIds.includes(id)) {
        state.favoriteIds = state.favoriteIds.filter((f) => f !== id);
      } else {
        state.favoriteIds.push(id);
      }
    },
    reorderFeed(state, action: PayloadAction<{ activeId: string; overId: string }>) {
      const { activeId, overId } = action.payload;
      const oldIndex = state.order.indexOf(activeId);
      const newIndex = state.order.indexOf(overId);
      if (oldIndex === -1 || newIndex === -1) return;
      const next = [...state.order];
      next.splice(oldIndex, 1);
      next.splice(newIndex, 0, activeId);
      state.order = next;
    },
    setFavoriteIds(state, action: PayloadAction<string[]>) {
      state.favoriteIds = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadContent.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(loadContent.fulfilled, (state, action) => {
        state.status = "succeeded";
        const existingIds = new Set(state.items.map((i) => i.id));
        const fresh = action.payload.items.filter((i) => !existingIds.has(i.id));
        state.items.push(...fresh);
        state.order.push(...fresh.map((i) => i.id));
        state.page = action.payload.page;
        state.hasMore = fresh.length > 0;
      })
      .addCase(loadContent.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? "Failed to load content";
      });
  },
});

export const { resetFeed, setSearchQuery, toggleFavorite, reorderFeed, setFavoriteIds } = contentSlice.actions;
export default contentSlice.reducer;
