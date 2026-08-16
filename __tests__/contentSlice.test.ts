import reducer, { toggleFavorite, reorderFeed, loadContent, resetFeed } from "@/store/contentSlice";
import { ContentItem } from "@/types";

function makeItem(id: string, overrides: Partial<ContentItem> = {}): ContentItem {
  return {
    id,
    source: "news",
    category: "technology",
    title: `Item ${id}`,
    description: "desc",
    author: "author",
    imageSeed: id,
    publishedAt: new Date().toISOString(),
    ctaLabel: "Read More",
    trendingScore: 50,
    ...overrides,
  };
}

const baseState = {
  items: [makeItem("a"), makeItem("b"), makeItem("c")],
  order: ["a", "b", "c"],
  favoriteIds: [] as string[],
  status: "succeeded" as const,
  error: null,
  page: 1,
  hasMore: true,
  searchQuery: "",
};

describe("contentSlice", () => {
  it("toggles favorite ids", () => {
    const added = reducer(baseState, toggleFavorite("b"));
    expect(added.favoriteIds).toEqual(["b"]);

    const removed = reducer(added, toggleFavorite("b"));
    expect(removed.favoriteIds).toEqual([]);
  });

  it("reorders the feed when dragging one card over another", () => {
    const next = reducer(baseState, reorderFeed({ activeId: "a", overId: "c" }));
    expect(next.order).toEqual(["b", "c", "a"]);
  });

  it("ignores reorder when either id is missing", () => {
    const next = reducer(baseState, reorderFeed({ activeId: "a", overId: "missing" }));
    expect(next.order).toEqual(baseState.order);
  });

  it("resets pagination state", () => {
    const next = reducer(baseState, resetFeed());
    expect(next.items).toEqual([]);
    expect(next.order).toEqual([]);
    expect(next.page).toBe(0);
    expect(next.hasMore).toBe(true);
  });

  it("deduplicates items already present when a page finishes loading", () => {
    const state = { ...baseState, items: [makeItem("a")], order: ["a"] };
    const action = { type: loadContent.fulfilled.type, payload: { items: [makeItem("a"), makeItem("d")], page: 2 } };
    const next = reducer(state, action);
    expect(next.order).toEqual(["a", "d"]);
    expect(next.items.map((i) => i.id)).toEqual(["a", "d"]);
  });

  it("marks hasMore false when a page returns no new items", () => {
    const action = { type: loadContent.fulfilled.type, payload: { items: [], page: 3 } };
    const next = reducer(baseState, action);
    expect(next.hasMore).toBe(false);
  });

  it("sets an error state when loading fails", () => {
    const action = { type: loadContent.rejected.type, error: { message: "network down" } };
    const next = reducer(baseState, action);
    expect(next.status).toBe("failed");
    expect(next.error).toBe("network down");
  });
});
