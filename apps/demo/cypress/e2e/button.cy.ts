describe("Button component", () => {
  it("renders primary button with styles", () => {
    cy.visit("/");

    cy.get(".ui-button--primary")
      .should("be.visible")
      .and("have.css", "background-color");
  });

});
