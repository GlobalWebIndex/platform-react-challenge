describe("Landing page", () => {
  beforeEach(() => {
    cy.intercept("GET", "**/images/search*").as("getCatImages");
    cy.visit("/");
  });

  it("should render the list of cat images", () => {
    cy.wait("@getCatImages");
    cy.get("[data-testid=cat-image-list]").should("exist");
  });

  it("should render the list of 10 cards", () => {
    cy.wait("@getCatImages");
    cy.get("[data-testid=cat-image-list]")
      .find("article")
      .should("have.length", 10);
  });

  it("should render the list of 10 cards and each to have an image", () => {
    cy.wait("@getCatImages");
    cy.get("[data-testid=cat-image-list]")
      .find("img")
      .should("have.length", 10);
  });

  it("should render a button with text 'Load more'", () => {
    cy.wait("@getCatImages");
    cy.get("[data-testid=cat-image-list]" + " button").should("exist");
    cy.get("[data-testid=cat-image-list]" + " button").contains(/load more/i);
  });

  it("should click load more and count 20 items", () => {
    cy.wait("@getCatImages");
    cy.get("[data-testid=cat-image-list]" + " button")
      .contains(/load more/i)
      .click();
    cy.wait("@getCatImages");
    cy.get("[data-testid=cat-image-list]")
      .find("article")
      .should("have.length", 20);
  });
});
