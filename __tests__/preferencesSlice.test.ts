import reducer, { toggleCategory, toggleSource } from "@/store/preferencesSlice";
import { UserPreferences } from "@/types";

describe("preferencesSlice", () => {
  it("adds a category that is not present", () => {
    const state: UserPreferences = { categories: ["technology"], sources: ["news"] };
    const next = reducer(state, toggleCategory("sports"));
    expect(next.categories).toEqual(["technology", "sports"]);
  });

  it("removes a category that is already present", () => {
    const state: UserPreferences = { categories: ["technology", "sports"], sources: ["news"] };
    const next = reducer(state, toggleCategory("sports"));
    expect(next.categories).toEqual(["technology"]);
  });

  it("toggles a source on and off", () => {
    const state: UserPreferences = { categories: [], sources: ["news"] };
    const added = reducer(state, toggleSource("social"));
    expect(added.sources).toContain("social");

    const removed = reducer(added, toggleSource("social"));
    expect(removed.sources).not.toContain("social");
  });
});
