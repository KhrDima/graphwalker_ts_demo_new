/// <reference types="cypress" />

/**
 * Кастомные команды Cypress для GraphWalker тестов
 */

/**
 * Логирование шага GraphWalker
 */
Cypress.Commands.add('logGraphWalkerStep', (stepNumber: number, action: string, transition: string) => {
  cy.log(`🔢 Шаг ${stepNumber}: ${action}`);
  cy.log(`🔄 Переход: ${transition}`);
  cy.task('log', `Step ${stepNumber}: ${action} (${transition})`);
});

/**
 * Проверка покрытия модели
 */
Cypress.Commands.add('checkCoverage', (current: number, total: number) => {
  const coverage = ((current / total) * 100).toFixed(1);
  cy.log(`📈 Покрытие: ${coverage}% (${current}/${total})`);
  cy.task('log', `Coverage: ${coverage}% (${current}/${total})`);
});

/**
 * Заполнение случайных данных
 */
Cypress.Commands.add('fillRandomData', (fieldName: string, data: string[]) => {
  const randomItem = data[Math.floor(Math.random() * data.length)];
  cy.get(`[name="${fieldName}"]`).clear().type(randomItem);
  cy.log(`📝 Заполнено поле ${fieldName}: ${randomItem}`);
  return cy.wrap(randomItem);
});

// Дополнительные команды для работы с формой

/**
 * Ожидание загрузки формы
 */
Cypress.Commands.add('waitForFormLoad', () => {
  cy.get('input[name="name"]').should('be.visible');
  cy.get('button:contains("Submit")').should('be.visible');
  cy.log('✅ Форма загружена');
});

/**
 * Проверка состояния формы
 */
Cypress.Commands.add('verifyFormState', (expectedState: string) => {
  cy.log(`✅ Проверка состояния: ${expectedState}`);
  
  switch (expectedState) {
    case 'StartPage':
      cy.get('input[name="name"]').should('have.value', '');
      break;
    case 'NameFilled':
      cy.get('input[name="name"]').should('not.have.value', '');
      break;
    case 'PasswordFilled':
      cy.get('input[name="password"]').should('not.have.value', '');
      break;
    case 'DrinkSelected':
      cy.get('input[name="drink"]:checked').should('exist');
      break;
    case 'ColorSelected':
      cy.get('input[name="color"]:checked').should('exist');
      break;
    case 'AutomationAnswered':
      cy.get('select[name="automation"]').should('not.have.value', '');
      break;
    case 'EmailFilled':
      cy.get('input[name="email"]').should('not.have.value', '');
      break;
    case 'MessageFilled':
      cy.get('textarea[name="message"]').should('not.have.value', '');
      break;
    case 'FormCompleted':
      cy.get('input[name="name"]').should('not.have.value', '');
      cy.get('input[name="email"]').should('not.have.value', '');
      break;
    case 'FormSubmitted':
      cy.log('   ✓ Форма была отправлена');
      break;
  }
});

declare global {
  namespace Cypress {
    interface Chainable {
      waitForFormLoad(): Chainable<void>;
      verifyFormState(expectedState: string): Chainable<void>;
    }
  }
}

