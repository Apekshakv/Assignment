import { screen, fireEvent } from "@testing-library/react";
import ContentCard from "@/components/ContentCard";
import { ContentItem } from "@/types";
import { renderWithStore } from "./test-utils";

const item: ContentItem = {
  id: "1",
  source: "news",
  category: "technology",
  title: "Edge inference chips ship early",
  description: "A short field note.",
  author: "A. Meyer",
  imageSeed: "1",
  publishedAt: new Date().toISOString(),
  ctaLabel: "Read More",
  trendingScore: 80,
};

describe("ContentCard", () => {
  it("renders title, category and CTA", () => {
    renderWithStore(<ContentCard item={item} />);
    expect(screen.getByText(item.title)).toBeInTheDocument();
    expect(screen.getByText("technology")).toBeInTheDocument();
    expect(screen.getByText("Read More")).toBeInTheDocument();
  });

  it("toggles favorite state when the star is clicked", () => {
    const { store } = renderWithStore(<ContentCard item={item} />);
    const favoriteButton = screen.getByLabelText("Add to favorites");

    fireEvent.click(favoriteButton);

    expect(store.getState().content.favoriteIds).toContain("1");
    expect(screen.getByLabelText("Remove from favorites")).toBeInTheDocument();
  });
});
