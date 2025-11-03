import { defineConfig, devices } from '@playwright/test';

/**
 * Конфигурация Playwright для GraphWalker тестов
 */
export default defineConfig({
  testDir: './tests',
  /* Запускать тесты в файлах параллельно */
  fullyParallel: true,
  /* Не разрешать тесты в CI если они были изменены локально */
  forbidOnly: !!process.env.CI,
  /* Повторить только при сбоях в CI */
  retries: process.env.CI ? 2 : 0,
  /* Отключить параллельность в CI */
  workers: process.env.CI ? 1 : undefined,
  /* Репортер для вывода результатов */
  reporter: 'html',
  /* Общие настройки для всех проектов */
  use: {
    /* Базовый URL для использования в действиях типа `await page.goto('/')` */
    // baseURL: 'http://127.0.0.1:3000',

    /* Собирать трейс при повторе неудачных тестов */
    trace: 'on-first-retry',
    
    /* Скриншоты при неудачах */
    screenshot: 'only-on-failure',
    
    /* Видео при неудачах */
    video: 'retain-on-failure',
  },

  /* Конфигурация для разных проектов */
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

    /* Тестирование на мобильных устройствах */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Тестирование в Microsoft Edge */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Запустить локальный dev сервер перед началом тестов */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://127.0.0.1:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});

