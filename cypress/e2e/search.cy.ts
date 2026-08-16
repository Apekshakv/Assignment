describe("Search", () => {
  it("filters the feed after the debounce delay without firing on every keystroke", () => {
    cy.intercept("GET", "/api/content*").as("getContent");
    cy.visit("/");
    cy.wait("@getContent");

    cy.get('input[aria-label="Search content"]').type("quantum");
    cy.wait(500);
    cy.wait("@getContent").its("request.url").should("include", "query=quantum");
  });
});
