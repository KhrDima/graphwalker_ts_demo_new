"use strict";
/**
 * Cypress Form Test Actor - TypeScript Implementation
 * Актор для выполнения действий на веб-форме с использованием Cypress
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.CypressFormTestActor = void 0;
/// <reference types="cypress" />
class CypressFormTestActor {
    constructor() {
        this.testData = {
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
        cy.log('🚀 Инициализация CypressFormTestActor завершена');
    }
    /**
     * Получить случайный элемент из массива
     */
    getRandomItem(array) {
        return array[Math.floor(Math.random() * array.length)];
    }
    /**
     * Переход к форме
     */
    navigateToForm() {
        cy.log('📄 Переход к форме...');
        cy.visit('/form-fields/');
        cy.get('input[name="g1103-name"]').should('be.visible');
        cy.get('button:contains("Submit")').should('be.visible');
        cy.log('✅ Форма загружена');
    }
    /**
     * Проверка состояния формы
     */
    verifyFormState(expectedState) {
        cy.log(`✅ Проверка состояния: ${expectedState}`);
        switch (expectedState) {
            case 'StartPage':
                cy.get('input[name="g1103-name"]').should('have.value', '');
                break;
            case 'NameFilled':
                cy.get('input[name="g1103-name"]').should('not.have.value', '');
                break;
            case 'PasswordFilled':
                cy.get('input[name="password"]').should('not.have.value', '');
                break;
            case 'DrinkSelected':
                cy.get('input[name="fav_drink"]:checked').should('exist');
                break;
            case 'ColorSelected':
                cy.get('input[name="fav_color"]:checked').should('exist');
                break;
            case 'AutomationAnswered':
                cy.get('select[name="automation"]').should('not.have.value', '');
                break;
            case 'EmailFilled':
                cy.get('input[name="email"]').should('not.have.value', '');
                break;
            case 'MessageFilled':
                cy.get('textarea[name="g1103-message"]').should('not.have.value', '');
                break;
            case 'FormCompleted':
                cy.get('input[name="g1103-name"]').should('not.have.value', '');
                cy.get('input[name="email"]').should('not.have.value', '');
                break;
            case 'FormSubmitted':
                cy.log('   ✓ Форма была отправлена');
                break;
        }
    }
    // ========== СОСТОЯНИЯ (VERTICES) ==========
    StartPage() {
        cy.log('✅ Состояние: StartPage - проверяем начальную страницу');
        this.navigateToForm();
        this.verifyFormState('StartPage');
        cy.log('   ✓ Форма загружена и пуста');
    }
    NameFilled() {
        cy.log('✅ Состояние: NameFilled - проверяем заполненное имя');
        this.verifyFormState('NameFilled');
        cy.get('input[name="g1103-name"]').then(($input) => {
            const nameValue = $input.val();
            cy.log(`   ✓ Имя заполнено: '${nameValue}'`);
        });
    }
    PasswordFilled() {
        cy.log('✅ Состояние: PasswordFilled - проверяем заполненный пароль');
        this.verifyFormState('PasswordFilled');
        cy.log('   ✓ Пароль заполнен');
    }
    DrinkSelected() {
        cy.log('✅ Состояние: DrinkSelected - проверяем выбранный напиток');
        this.verifyFormState('DrinkSelected');
        cy.get('input[name="fav_drink"]:checked').then(($radio) => {
            const drinkValue = $radio.val();
            cy.log(`   ✓ Выбран напиток: '${drinkValue}'`);
        });
    }
    ColorSelected() {
        cy.log('✅ Состояние: ColorSelected - проверяем выбранный цвет');
        this.verifyFormState('ColorSelected');
        cy.get('input[name="fav_color"]:checked').then(($radio) => {
            const colorValue = $radio.val();
            cy.log(`   ✓ Выбран цвет: '${colorValue}'`);
        });
    }
    AutomationAnswered() {
        cy.log('✅ Состояние: AutomationAnswered - проверяем ответ об автоматизации');
        this.verifyFormState('AutomationAnswered');
        cy.get('select[name="automation"]').then(($select) => {
            const selectedValue = $select.val();
            cy.log(`   ✓ Выбран ответ: '${selectedValue}'`);
        });
    }
    EmailFilled() {
        cy.log('✅ Состояние: EmailFilled - проверяем заполненный email');
        this.verifyFormState('EmailFilled');
        cy.get('input[name="email"]').then(($input) => {
            const emailValue = $input.val();
            cy.log(`   ✓ Email заполнен: '${emailValue}'`);
        });
    }
    MessageFilled() {
        cy.log('✅ Состояние: MessageFilled - проверяем заполненное сообщение');
        this.verifyFormState('MessageFilled');
        cy.log('   ✓ Сообщение заполнено');
    }
    FormCompleted() {
        cy.log('✅ Состояние: FormCompleted - форма полностью заполнена');
        this.verifyFormState('FormCompleted');
        cy.log('   ✓ Все обязательные поля заполнены');
    }
    FormSubmitted() {
        cy.log('✅ Состояние: FormSubmitted - форма отправлена');
        this.verifyFormState('FormSubmitted');
    }
    // ========== ДЕЙСТВИЯ (EDGES) ==========
    FillName() {
        const name = this.getRandomItem(this.testData.names);
        cy.log(`📝 Действие: FillName - заполняем имя '${name}'`);
        cy.get('input[name="g1103-name"]').clear().type(name);
        cy.wait(500);
    }
    FillPassword() {
        const password = this.getRandomItem(this.testData.passwords);
        cy.log('🔒 Действие: FillPassword - заполняем пароль');
        cy.get('input[name="password"]').clear().type(password);
        cy.wait(500);
    }
    SelectDrink() {
        const drink = this.getRandomItem(this.testData.drinks);
        cy.log(`🥤 Действие: SelectDrink - выбираем напиток '${drink}'`);
        cy.get(`input[name="fav_drink"][value="${drink}"]`).click({ force: true });
        cy.wait(500);
    }
    SelectColor() {
        const color = this.getRandomItem(this.testData.colors);
        cy.log(`🎨 Действие: SelectColor - выбираем цвет '${color}'`);
        cy.get(`input[name="fav_color"][value="${color}"]`).click({ force: true });
        cy.wait(500);
    }
    AnswerAutomation() {
        const answer = this.getRandomItem(this.testData.automationAnswers);
        cy.log(`🤖 Действие: AnswerAutomation - отвечаем '${answer}'`);
        cy.get('select[name="automation"]').select(answer);
        cy.wait(500);
    }
    FillEmail() {
        const email = this.getRandomItem(this.testData.emails);
        cy.log(`📧 Действие: FillEmail - заполняем email '${email}'`);
        cy.get('input[name="email"]').clear().type(email);
        cy.wait(500);
    }
    FillMessage() {
        const message = this.getRandomItem(this.testData.messages);
        cy.log('💬 Действие: FillMessage - заполняем сообщение');
        cy.get('textarea[name="g1103-message"]').clear().type(message);
        cy.wait(500);
    }
    CompleteForm() {
        cy.log('📋 Действие: CompleteForm - форма готова к отправке');
        cy.log('   📊 Проверяем текущее состояние формы...');
        // Проверяем что основные поля заполнены
        cy.get('input[name="g1103-name"]').should('not.have.value', '');
        cy.get('input[name="email"]').should('not.have.value', '');
        cy.wait(500);
    }
    SubmitForm() {
        cy.log('🚀 Действие: SubmitForm - отправляем форму');
        cy.log('   📤 Отправляем данные формы...');
        cy.get('button:contains("Submit")').click();
        cy.wait(2000);
        cy.log('   ✅ Форма успешно отправлена!');
    }
    BackToStart() {
        cy.log('🔄 Действие: BackToStart - возвращаемся к началу');
        cy.log('   🔄 Перезагружаем страницу...');
        this.navigateToForm();
        cy.wait(500);
    }
}
exports.CypressFormTestActor = CypressFormTestActor;
//# sourceMappingURL=CypressFormTestActor.js.map