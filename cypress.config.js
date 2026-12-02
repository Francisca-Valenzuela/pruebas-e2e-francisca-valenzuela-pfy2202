import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    // Servidor de desarrollo de Vite (npm run dev). La ruta base de la app
    // (/viajes-Francisca-Valenzuela-pfy2202/) se agrega en el comando cy.abrirApp
    baseUrl: "http://localhost:5173",
    specPattern: "cypress/e2e/**/*.cy.js",
    supportFile: "cypress/support/e2e.js",
    viewportWidth: 1280,
    viewportHeight: 800,
    video: false,
  },
});