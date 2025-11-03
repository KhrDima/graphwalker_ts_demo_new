/// <reference types="cypress" />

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
      
      /**
       * Ожидание загрузки формы
       */
      waitForFormLoad(): Chainable<void>;
      
      /**
       * Проверка состояния формы
       */
      verifyFormState(expectedState: string): Chainable<void>;
    }
  }
}

