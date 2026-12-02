// cypress/e2e/agencia-viajes.cy.js
// Pruebas E2E de la Agencia de Viajes. La app corre con Vite y sus APIs REST y
// GraphQL son simuladas por MSW (Service Worker en el navegador).

describe("Agencia de Viajes - Pruebas E2E con MSW", () => {
  it("1. La portada muestra el título, la navegación y el pie de página", () => {
    cy.abrirApp("/");

    cy.contains("h1", "Descubre tu próximo destino").should("be.visible");
    cy.get(".navbar-enlaces").contains("a", "Inicio").should("be.visible");
    cy.get(".navbar-enlaces").contains("a", "Destinos").should("be.visible");
    cy.get("footer").should("contain", "Agencia de Viajes");
  });

  it("2. El usuario va a Destinos y ve las 6 tarjetas cargadas desde la API REST", () => {
    cy.abrirApp("/");

    cy.contains("a", "Ver destinos").click();

    cy.location("hash").should("eq", "#/destinos");
    cy.contains("h1", "Destinos").should("be.visible");
    cy.get("article.tarjeta-destino").should("have.length", 6);
    cy.contains("h2", "París").should("be.visible");
    cy.contains("h2", "Tokio").should("be.visible");
    cy.contains("h2", "Río de Janeiro").should("be.visible");
  });

  it("3. El usuario abre el detalle de Cusco y ve su descripción y actividades", () => {
    cy.abrirApp("/destinos");

    cy.contains("article", "Cusco").contains("a", "Ver detalle").click();

    cy.location("hash").should("eq", "#/destinos/3");
    cy.contains("h1", "Cusco").should("be.visible");
    cy.contains("Antigua capital del Imperio Inca").should("be.visible");
    cy.contains("h2", "Actividades populares").should("be.visible");
    cy.contains("li", "Machu Picchu").should("be.visible");
    cy.contains("li", "Valle Sagrado").should("be.visible");
  });

  it("4. El usuario consulta los vuelos de París y ve la disponibilidad (GraphQL)", () => {
    cy.abrirApp("/destinos");

    cy.contains("article", "París").contains("a", "Ver detalle").click();
    cy.get(".subnav").contains("a", "Vuelos").click();

    cy.location("hash").should("eq", "#/destinos/1/vuelos");
    cy.contains("h2", "Vuelos a París").should("be.visible");
    cy.get("article.tarjeta-vuelo").should("have.length", 2);
    cy.contains("article.tarjeta-vuelo", "LATAM").should("contain", "Disponible · 12 asientos");
    cy.contains("article.tarjeta-vuelo", "Air France").should("contain", "Sin disponibilidad");
  });

  it("5. El usuario pasa de Vuelos a Hoteles de Tokio y vuelve a Vuelos", () => {
    cy.abrirApp("/destinos/2/vuelos");

    cy.contains("h2", "Vuelos a Tokio").should("be.visible");
    cy.contains("article.tarjeta-vuelo", "ANA").should("be.visible");

    cy.contains("a", "Siguiente: ver hoteles").click();
    cy.location("hash").should("eq", "#/destinos/2/hoteles");
    cy.contains("h2", "Hoteles en Tokio").should("be.visible");
    cy.get("article.tarjeta-hotel").should("have.length", 2);
    cy.contains("article.tarjeta-hotel", "Shinjuku Grand").should("contain", "Disponible · 8 habitaciones");
    cy.contains("article.tarjeta-hotel", "Sakura Capsule Inn").should("contain", "Sin disponibilidad");

    cy.contains("a", "Volver a vuelos").click();
    cy.location("hash").should("eq", "#/destinos/2/vuelos");
    cy.contains("h2", "Vuelos a Tokio").should("be.visible");
  });

  it("6. Un destino inexistente muestra el error de la API y permite volver a Destinos", () => {
    cy.abrirApp("/destinos/99");

    cy.get("[role=alert]").should("contain", "El destino solicitado no existe");

    cy.contains("a", "Volver a destinos").click();
    cy.location("hash").should("eq", "#/destinos");
    cy.contains("h1", "Destinos").should("be.visible");
    cy.get("article.tarjeta-destino").should("have.length", 6);
  });

  it("7. Una ruta desconocida muestra la página 404 y permite volver al inicio", () => {
    cy.abrirApp("/ruta-inexistente");

    cy.contains("h1", "Página no encontrada").should("be.visible");

    cy.contains("a", "Volver al inicio").click();
    cy.location("hash").should("eq", "#/");
    cy.contains("h1", "Descubre tu próximo destino").should("be.visible");
  });
});