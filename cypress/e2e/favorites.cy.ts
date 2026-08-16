describe("Favorites flow", () => {
  it("adds a card to favorites and shows it in the Favorites section", () => {
    cy.visit("/");
    cy.get("article").should("have.length.greaterThan", 0);

    cy.get("article").first().find('[aria-label="Add to favorites"]').click();

    cy.contains("button", "Favorites").click();
    cy.get("article").should("have.length.greaterThan", 0);
    cy.get('[aria-label="Remove from favorites"]').should("have.length.greaterThan", 0);
  });

  it("shows an empty state when there are no favorites", () => {
    cy.visit("/");
    cy.contains("button", "Favorites").click();
    cy.contains("No favorites yet").should("be.visible");
  });
});
