// ***********************************************************
// This example support/e2e.ts is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// Import commands.js using ES2015 syntax:
import './commands';

// Alternatively you can use CommonJS syntax:
// require('./commands')

// Глобальные настройки для GraphWalker тестов
declare global {
  namespace Cypress {
    interface Chainable {
      /**
       * Логирование шага GraphWalker
       */
      logGraphWalkerStep(stepNumber: number, action: string, transition: string): Chainable<void>;
      
      /**
       * Проверка покрытия модели
       */
      checkCoverage(current: number, total: number): Chainable<void>;
      
      /**
       * Заполнение случайных данных
       */
      fillRandomData(fieldName: string, data: string[]): Chainable<void>;
    }
  }
}

// Настройки для лучшего отображения в Cypress
Cypress.on('uncaught:exception', (err, runnable) => {
  // Игнорируем некоторые ошибки сайта, которые не влияют на тесты
  if (err.message.includes('ResizeObserver loop limit exceeded')) {
    return false;
  }
  return true;
});

// Настройка логирования для GraphWalker
beforeEach(() => {
  cy.log('🎯 GraphWalker Test Step');
});

