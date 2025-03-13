describe("Landing page", () => {
  beforeEach(() => {
    cy.intercept("GET", "**/images/search*").as("getCatImages");
    cy.visit("/");
  });

  it("should render the list of cat images", () => {
    cy.wait("@getCatImages");
    cy.get("[data-testid=cat-image-list]").should("exist");
  });
});
