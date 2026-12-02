// cypress/support/commands.js

// Misma ruta base que "base" en vite.config.js
const RUTA_BASE = "/viajes-Francisca-Valenzuela-pfy2202/";

// Abre la app en una ruta del HashRouter. Ej.: cy.abrirApp("/destinos/3")
Cypress.Commands.add("abrirApp", (ruta = "/") => {
  cy.visit(`${RUTA_BASE}#${ruta}`);
});