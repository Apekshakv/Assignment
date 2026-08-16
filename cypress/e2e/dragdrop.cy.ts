describe("Drag and drop reordering", () => {
  it("reorders feed cards when a card is dragged past another", () => {
    cy.visit("/");
    cy.get("article").should("have.length.greaterThan", 1);

    cy.get("article").first().invoke("text").as("firstCardText");
    cy.get("article").eq(1).invoke("text").as("secondCardText");

    cy.get("article").eq(1).find('[aria-label="Drag to reorder"]').trigger("pointerdown", { button: 0 });
    cy.get("article").first().trigger("pointermove").trigger("pointerup");

    cy.get("@firstCardText").then((firstText) => {
      cy.get("article").eq(1).should(($el) => {
        expect($el.text()).to.eq(firstText);
      });
    });
  });
});
