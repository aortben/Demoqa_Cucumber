import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

Given("que navego a la página principal de DemoQA", () => {
  cy.visit("https://demoqa.com/");
});

When("navego a la sección {string} y selecciono {string}", (seccion, subseccion) => {
  cy.contains("h5", seccion).click({ force: true });
  cy.get(".text").contains(subseccion).click({ force: true });
});

When("navego a la sección {string}", (seccion) => {
  cy.contains("h5", seccion).click({ force: true });
});

When("hago un clic dinámico en el botón {string}", (nombreBoton) => {
  cy.contains("button", /^Click Me$/).click();
});

Then("verifico que aparece el mensaje de clic dinámico", () => {
  cy.get("#dynamicClickMessage")
    .should("be.visible")
    .and("have.text", "You have done a dynamic click");
});

When("relleno el formulario de texto con datos válidos", () => {
  cy.get("#userName").type("Álvaro Ortega");
  cy.get("#userEmail").type("alvaro@correo.com");
  cy.get("#currentAddress").type("Calle Falsa 123");
  cy.get("#permanentAddress").type("Calle Falsa 123");
});

When("pulso el botón de enviar", () => {
  cy.get("#submit").click({ force: true });
});

Then("el sistema muestra los datos introducidos en el panel inferior", () => {
  cy.get("#output").should("be.visible");
  cy.get("#name").should("contain.text", "Álvaro Ortega");
  cy.get("#email").should("contain.text", "alvaro@correo.com");
});

When("introduzco un email con formato inválido", () => {
  cy.get("#userEmail").type("correo-no-valido");
});

Then("el campo email muestra un error visual y no se genera el panel de salida", () => {
  cy.get("#userEmail").should("have.class", "field-error");
  cy.get("#name").should("not.exist"); 
});

When("busco al usuario {string} en la tabla", (nombre) => {
  cy.get("#searchBox").type(nombre);
  cy.get("tbody tr").first().should("contain.text", nombre);
});

When("edito su registro cambiando el email a {string}", (nuevoEmail) => {
  cy.get("span[title='Edit']").click({ force: true });
  cy.get("#registration-form-modal").should("be.visible");
  cy.get("#userEmail").clear().type(nuevoEmail);
  cy.get("#submit").click();
});

Then("verifico que el nuevo email aparece en la primera fila de la tabla", () => {
  cy.get("tbody tr").first().should("contain.text", "wiwi@correo.com");
});

When("busco y selecciono el libro {string}", (tituloLibro) => {
  cy.contains("a", tituloLibro).click({ force: true });
});

Then("verifico que el título, autor, editorial y enlace son correctos", () => {
  cy.get("#title-wrapper").should("contain.text", "Speaking JavaScript");
  cy.get("#author-wrapper").should("contain.text", "Axel Rauschmayer");
  cy.get("#publisher-wrapper").should("contain.text", "O'Reilly Media");
  cy.get("#website-wrapper").should("contain.text", "http://speakingjs.com/");
});

When("relleno el Practice Form con los campos obligatorios", () => {
  cy.get("#firstName").type("Álvaro");
  cy.get("#lastName").type("Ortega");
  cy.get("label[for='gender-radio-1']").click({ force: true }); 
  cy.get("#userNumber").type("1234567890");
});

Then("aparece el modal confirmando el envío exitoso", () => {
  cy.get("#example-modal-sizes-title-lg")
    .should("be.visible")
    .and("contain.text", "Thanks for submitting the form");
});

When("pulso el botón de enviar sin rellenar nada", () => {
  cy.get("#submit").click({ force: true });
});

Then("el sistema bloquea el envío y activa las validaciones visuales", () => {
  cy.get("#example-modal-sizes-title-lg").should("not.exist");
  cy.get("#userForm").should("have.class", "was-validated");
});

When("navego directamente a la URL {string}", (url) => {
  cy.visit(url);
});

When("paso el ratón sobre el botón de tooltip", () => {
  cy.get("#toolTipButton").trigger("mouseover");
});

Then("el tooltip flotante se hace visible con el texto correcto", () => {
  cy.get(".tooltip-inner")
    .should("be.visible")
    .and("contain.text", "You hovered over the Button");
});

When("hago clic en la pestaña {string}", (nombrePestana) => {
  cy.get("#demo-tab-origin").click({ force: true });
});

Then("el panel de contenido muestra el texto correspondiente a la pestaña", () => {
  cy.get("#demo-tabpane-origin")
    .should("be.visible")
    .and("contain.text", "Finibus Bonorum et Malorum");
});