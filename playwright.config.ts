import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  
  // Carpeta donde están los tests
  testDir: './tests',

  // Corre todos los tests en paralelo
  fullyParallel: true,

  // Si un test falla en CI, no reintenta
  forbidOnly: !!process.env.CI,

  // Número de reintentos en caso de fallo
  retries: process.env.CI ? 2 : 0,

  // Número de workers paralelos
  workers: process.env.CI ? 1 : undefined,

  // Reporte HTML visual
  reporter: 'html',

  use: {
    // URL base de nuestro ejemplo
    baseURL: 'https://the-internet.herokuapp.com',

    // Guarda trazas cuando el test falla
    trace: 'on-first-retry',
  },

  // Los 3 navegadores de la presentación
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});