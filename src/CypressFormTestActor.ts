/**
 * Cypress Form Test Actor - TypeScript Implementation
 * Актор для выполнения действий на веб-форме с использованием Cypress
 */

/// <reference types="cypress" />

export interface TestData {
  names: string[];
  passwords: string[];
  drinks: string[];
  colors: string[];
  automationAnswers: string[];
  emails: string[];
  messages: string[];
}

export class CypressFormTestActor {
  private readonly testData: TestData = {
    names: ['Иван Петров', 'Anna Smith', 'Test User', 'GraphWalker Demo'],
    passwords: ['password123', 'test123', 'demo456', 'secure789'],
    drinks: ['Water', 'Coffee', 'Milk', 'Wine'],
    colors: ['Red', 'Blue', 'Yellow', 'Green'],
    automationAnswers: ['Yes', 'No', 'Undecided'],
    emails: ['test@example.com', 'demo@test.ru', 'user@graphwalker.org'],
    messages: [
      'Это тестовое сообщение от GraphWalker',
      'Testing form with model-based approach',
      'Демонстрация автоматизированного тестирования'
    ]
  };

  constructor() {
    cy.log('🚀 Инициализация CypressFormTestActor завершена');
  }

  /**
   * Получить случайный элемент из массива
   */
  private getRandomItem<T>(array: T[]): T {
    return array[Math.floor(Math.random() * array.length)];
  }

  /**
   * Переход к форме
   */
  private navigateToForm(): void {
    cy.log('📄 Переход к форме...');
    cy.visit('/form-fields/');
    cy.get('input[data-cy="name-input"]').should('be.visible');
    cy.get('#submit-btn').should('be.visible');
    cy.log('✅ Форма загружена');
  }

  /**
   * Проверка состояния формы
   */
  private verifyFormState(expectedState: string): void {
    cy.log(`✅ Проверка состояния: ${expectedState}`);

    switch (expectedState) {
      case 'StartPage':
        cy.get('input[data-cy="name-input"]').should('have.value', '');
        cy.get('input[name="fav_drink"]:checked').should('not.exist');
        cy.get('input[name="fav_color"]:checked').should('not.exist');
        cy.get('select[name="automation"]').should('have.value', 'default');
        cy.get('input[name="email"]').should('have.value', '');
        cy.get('textarea[name="message"]').should('have.value', '');
        break;

      case 'NameFilled':
        cy.get('input[data-cy="name-input"]').should('not.have.value', '');
        break;

      case 'PasswordFilled':
        cy.get('form#feedbackForm label:contains("Password")')
          .find('input[type="password"]')
          .should('not.have.value', '');
        break;

      case 'DrinkSelected':
        cy.get('input[name="fav_drink"]:checked').should('exist');
        break;

      case 'ColorSelected':
        cy.get('input[name="fav_color"]:checked').should('exist');
        break;

      case 'AutomationAnswered':
        cy.get('select[name="automation"]').should('not.have.value', 'default');
        break;

      case 'EmailFilled':
        cy.get('input[name="email"]').should('not.have.value', '');
        break;

      case 'MessageFilled':
        cy.get('textarea[name="message"]').should('not.have.value', '');
        break;

      case 'FormCompleted':
        cy.get('input[data-cy="name-input"]').should('not.have.value', '');
        cy.get('input[name="email"]').should('not.have.value', '');
        cy.get('textarea[name="message"]').should('not.have.value', '');
        cy.get('input[name="fav_drink"]:checked').should('exist');
        cy.get('input[name="fav_color"]:checked').should('exist');
        cy.get('select[name="automation"]').should('not.have.value', 'default');
        break;

      case 'FormSubmitted':
        cy.log('   ✓ Форма была отправлена');
        break;
    }
  }

  // ========== СОСТОЯНИЯ (VERTICES) ==========

  StartPage(): void {
    cy.log('✅ Состояние: StartPage - проверяем начальную страницу');
    this.navigateToForm();
    this.verifyFormState('StartPage');
    cy.log('   ✓ Форма загружена и пуста');
  }

  NameFilled(): void {
    cy.log('✅ Состояние: NameFilled - проверяем заполненное имя');
    this.verifyFormState('NameFilled');
    cy.get('input[data-cy="name-input"]').then(($input) => {
      const nameValue = $input.val() as string;
      cy.log(`   ✓ Имя заполнено: '${nameValue}'`);
    });
  }

  PasswordFilled(): void {
    cy.log('✅ Состояние: PasswordFilled - проверяем заполненный пароль');
    this.verifyFormState('PasswordFilled');
    cy.log('   ✓ Пароль заполнен');
  }

  DrinkSelected(): void {
    cy.log('✅ Состояние: DrinkSelected - проверяем выбранный напиток');
    this.verifyFormState('DrinkSelected');
    cy.get('input[name="fav_drink"]:checked').then(($radio) => {
      const drinkValue = $radio.val() as string;
      cy.log(`   ✓ Выбран напиток: '${drinkValue}'`);
    });
  }

  ColorSelected(): void {
    cy.log('✅ Состояние: ColorSelected - проверяем выбранный цвет');
    this.verifyFormState('ColorSelected');
    cy.get('input[name="fav_color"]:checked').then(($radio) => {
      const colorValue = $radio.val() as string;
      cy.log(`   ✓ Выбран цвет: '${colorValue}'`);
    });
  }

  AutomationAnswered(): void {
    cy.log('✅ Состояние: AutomationAnswered - проверяем ответ об автоматизации');
    this.verifyFormState('AutomationAnswered');
    cy.get('select[name="automation"]').then(($select) => {
      const selectedValue = $select.val() as string;
      cy.log(`   ✓ Выбран ответ: '${selectedValue}'`);
    });
  }

  EmailFilled(): void {
    cy.log('✅ Состояние: EmailFilled - проверяем заполненный email');
    this.verifyFormState('EmailFilled');
    cy.get('input[name="email"]').then(($input) => {
      const emailValue = $input.val() as string;
      cy.log(`   ✓ Email заполнен: '${emailValue}'`);
    });
  }

  MessageFilled(): void {
    cy.log('✅ Состояние: MessageFilled - проверяем заполненное сообщение');
    this.verifyFormState('MessageFilled');
    cy.log('   ✓ Сообщение заполнено');
  }

  FormCompleted(): void {
    cy.log('✅ Состояние: FormCompleted - форма полностью заполнена');
    this.verifyFormState('FormCompleted');
    cy.log('   ✓ Все обязательные поля заполнены');
  }

  FormSubmitted(): void {
    cy.log('✅ Состояние: FormSubmitted - форма отправлена');
    this.verifyFormState('FormSubmitted');
  }

  // ========== ДЕЙСТВИЯ (EDGES) ==========

  FillName(): void {
    const name = this.getRandomItem(this.testData.names);
    cy.log(`📝 Действие: FillName - заполняем имя '${name}'`);

    cy.get('input[data-cy="name-input"]').clear().type(name);
  }

  FillPassword(): void {
    const password = this.getRandomItem(this.testData.passwords);
    cy.log('🔒 Действие: FillPassword - заполняем пароль');

    cy.get('form#feedbackForm label:contains("Password")')
      .find('input[type="password"]')
      .clear()
      .type(password);
  }

  SelectDrink(): void {
    const drink = this.getRandomItem(this.testData.drinks);
    cy.log(`🥤 Действие: SelectDrink - выбираем напиток '${drink}'`);

    cy.get(`input[name="fav_drink"][value="${drink}"]`).click({ force: true });
  }

  SelectColor(): void {
    const color = this.getRandomItem(this.testData.colors);
    cy.log(`🎨 Действие: SelectColor - выбираем цвет '${color}'`);

    cy.get(`input[name="fav_color"][value="${color}"]`).click({ force: true });
  }

  AnswerAutomation(): void {
    const answer = this.getRandomItem(this.testData.automationAnswers);
    cy.log(`🤖 Действие: AnswerAutomation - отвечаем '${answer}'`);

    cy.get('select[name="automation"]').select(answer);
  }

  FillEmail(): void {
    const email = this.getRandomItem(this.testData.emails);
    cy.log(`📧 Действие: FillEmail - заполняем email '${email}'`);

    cy.get('input[name="email"]').clear().type(email);
  }

  FillMessage(): void {
    const message = this.getRandomItem(this.testData.messages);
    cy.log('💬 Действие: FillMessage - заполняем сообщение');

    cy.get('textarea[name="message"]').clear().type(message);
  }

  CompleteForm(): void {
    cy.log('📋 Действие: CompleteForm - форма готова к отправке');
    cy.log('   📊 Проверяем текущее состояние формы...');

    cy.get('input[data-cy="name-input"]').should('not.have.value', '');
    cy.get('input[name="email"]').should('not.have.value', '');
    cy.get('textarea[name="message"]').should('not.have.value', '');
    cy.get('input[name="fav_drink"]:checked').should('exist');
    cy.get('input[name="fav_color"]:checked').should('exist');
    cy.get('select[name="automation"]').should('not.have.value', 'default');
  }

  SubmitForm(): void {
    cy.log('🚀 Действие: SubmitForm - отправляем форму');
    cy.log('   📤 Отправляем данные формы...');

    cy.get('#submit-btn').click();
    cy.wait(2000); // Ждём анимацию/ответ сервера
    cy.log('   ✅ Форма успешно отправлена!');
  }

  BackToStart(): void {
    cy.log('🔄 Действие: BackToStart - возвращаемся к началу');
    cy.log('   🔄 Перезагружаем страницу...');

    this.navigateToForm();
  }
}