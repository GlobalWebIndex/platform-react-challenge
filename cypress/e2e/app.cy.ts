describe("General Tests", () => {
  function getCompName(name: string) {
    return `[data-testid='${name}']`;
  }

  beforeEach(() => {
    cy.visit("/");
  });

  it("should render the app", () => {
    cy.get("#app").should("exist");
  });

  it("should render the with the app name", () => {
    cy.get(getCompName("navbar")).should("exist");
    cy.contains(getCompName("navbar"), /cat lover/i);
  });

  it("should render the logo", () => {
    cy.get(getCompName("navbar") + " img").should("exist");
  });

  it("should render the menu button", () => {
    cy.get(getCompName("navbar") + " button").should("exist");
  });

  it("should render the main header with the text 'Cat Images'", () => {
    cy.get(getCompName("landing-page") + " h2").should("exist");
    cy.contains(getCompName("landing-page") + " h2", /cat images/i);
  });
});
