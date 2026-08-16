import { screen, waitFor } from "@testing-library/react";
import Feed from "@/components/Feed";
import { UserPreferences } from "@/types";
import { renderWithStore } from "./test-utils";

describe("Feed", () => {
  const preferences: UserPreferences = { categories: ["technology"], sources: ["news"] };

  beforeEach(() => {
    global.fetch = jest.fn();
  });

  it("shows the empty state when a search returns no items", async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: async () => ({ items: [] }),
    });

    renderWithStore(<Feed />, { preferences });

    await waitFor(() => {
      expect(screen.getByText("Nothing here yet")).toBeInTheDocument();
    });
  });

  it("shows an error state when the request fails", async () => {
    (global.fetch as jest.Mock).mockResolvedValue({ ok: false, status: 500 });

    renderWithStore(<Feed />, { preferences });

    await waitFor(() => {
      expect(screen.getByText("Couldn't load your feed")).toBeInTheDocument();
    });
  });
});
