"use strict";
/**
 * Form Test Actor - TypeScript Implementation
 * Актор для выполнения действий на веб-форме с использованием Playwright
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.FormTestActor = void 0;
const playwright_1 = require("playwright");
class FormTestActor {
    constructor() {
        this.browser = null;
        this.page = null;
        this.formData = {};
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
        console.log('🚀 Инициализация FormTestActor завершена');
    }
    /**
     * Инициализация браузера и страницы
     */
    async initialize() {
        this.browser = await playwright_1.chromium.launch({
            headless: true,
            args: ['--no-sandbox', '--disable-dev-shm-usage']
        });
        this.page = await this.browser.newPage();
        await this.page.setViewportSize({ width: 1920, height: 1080 });
        // Сбрасываем данные формы
        this.formData = {
            name: '',
            password: '',
            drink: '',
            color: '',
            automation: '',
            email: '',
            message: ''
        };
    }
    /**
     * Очистка ресурсов
     */
    async cleanup() {
        console.log('🧹 Очистка ресурсов...');
        if (this.page) {
            await this.page.close();
        }
        if (this.browser) {
            await this.browser.close();
        }
    }
    /**
     * Переход к форме
     */
    async navigateToForm() {
        if (!this.page) {
            throw new Error('Page not initialized');
        }
        console.log('📄 Переход к форме...');
        await this.page.goto('https://practice-automation.com/form-fields/');
        await this.page.waitForLoadState('networkidle');
    }
    /**
     * Получить случайный элемент из массива
     */
    getRandomItem(array) {
        return array[Math.floor(Math.random() * array.length)];
    }
    // ========== СОСТОЯНИЯ (VERTICES) ==========
    async StartPage() {
        console.log('✅ Состояние: StartPage - проверяем начальную страницу');
        await this.navigateToForm();
        if (!this.page) {
            throw new Error('Page not initialized');
        }
        // Проверяем, что форма загружена
        await this.page.waitForSelector('input[name="name"]');
        const title = await this.page.title();
        if (!title.includes('Form Fields')) {
            throw new Error('Form page not loaded correctly');
        }
        const nameField = await this.page.locator('input[name="name"]');
        const nameValue = await nameField.inputValue();
        if (nameValue !== '') {
            throw new Error('Form should be empty initially');
        }
        console.log('   ✓ Форма загружена и пуста');
    }
    async NameFilled() {
        console.log('✅ Состояние: NameFilled - проверяем заполненное имя');
        if (!this.page) {
            throw new Error('Page not initialized');
        }
        const nameField = await this.page.locator('input[name="name"]');
        const nameValue = await nameField.inputValue();
        if (nameValue === '') {
            throw new Error('Name field should be filled');
        }
        console.log(`   ✓ Имя заполнено: '${nameValue}'`);
    }
    async PasswordFilled() {
        console.log('✅ Состояние: PasswordFilled - проверяем заполненный пароль');
        if (!this.page) {
            throw new Error('Page not initialized');
        }
        const passwordField = await this.page.locator('input[name="password"]');
        const passwordValue = await passwordField.inputValue();
        if (passwordValue === '') {
            throw new Error('Password field should be filled');
        }
        console.log('   ✓ Пароль заполнен');
    }
    async DrinkSelected() {
        console.log('✅ Состояние: DrinkSelected - проверяем выбранный напиток');
        if (!this.page) {
            throw new Error('Page not initialized');
        }
        const selectedDrink = await this.page.locator('input[name="drink"]:checked');
        const count = await selectedDrink.count();
        if (count === 0) {
            throw new Error('No drink should be selected');
        }
        const drinkValue = await selectedDrink.getAttribute('value');
        console.log(`   ✓ Выбран напиток: '${drinkValue}'`);
    }
    async ColorSelected() {
        console.log('✅ Состояние: ColorSelected - проверяем выбранный цвет');
        if (!this.page) {
            throw new Error('Page not initialized');
        }
        const selectedColor = await this.page.locator('input[name="color"]:checked');
        const count = await selectedColor.count();
        if (count === 0) {
            throw new Error('No color should be selected');
        }
        const colorValue = await selectedColor.getAttribute('value');
        console.log(`   ✓ Выбран цвет: '${colorValue}'`);
    }
    async AutomationAnswered() {
        console.log('✅ Состояние: AutomationAnswered - проверяем ответ об автоматизации');
        if (!this.page) {
            throw new Error('Page not initialized');
        }
        const automationSelect = await this.page.locator('select[name="automation"]');
        const selectedValue = await automationSelect.inputValue();
        if (selectedValue === '') {
            throw new Error('Automation question should be answered');
        }
        console.log(`   ✓ Выбран ответ: '${selectedValue}'`);
    }
    async EmailFilled() {
        console.log('✅ Состояние: EmailFilled - проверяем заполненный email');
        if (!this.page) {
            throw new Error('Page not initialized');
        }
        const emailField = await this.page.locator('input[name="email"]');
        const emailValue = await emailField.inputValue();
        if (emailValue === '') {
            throw new Error('Email field should be filled');
        }
        console.log(`   ✓ Email заполнен: '${emailValue}'`);
    }
    async MessageFilled() {
        console.log('✅ Состояние: MessageFilled - проверяем заполненное сообщение');
        if (!this.page) {
            throw new Error('Page not initialized');
        }
        const messageField = await this.page.locator('textarea[name="message"]');
        const messageValue = await messageField.inputValue();
        if (messageValue === '') {
            throw new Error('Message field should be filled');
        }
        console.log('   ✓ Сообщение заполнено');
    }
    async FormCompleted() {
        console.log('✅ Состояние: FormCompleted - форма полностью заполнена');
        if (!this.page) {
            throw new Error('Page not initialized');
        }
        // Проверяем все обязательные поля
        const nameField = await this.page.locator('input[name="name"]');
        const emailField = await this.page.locator('input[name="email"]');
        const nameValue = await nameField.inputValue();
        const emailValue = await emailField.inputValue();
        if (nameValue === '' || emailValue === '') {
            throw new Error('Required fields should be filled');
        }
        console.log('   ✓ Все обязательные поля заполнены');
    }
    async FormSubmitted() {
        console.log('✅ Состояние: FormSubmitted - форма отправлена');
        console.log('   ✓ Форма была отправлена');
    }
    // ========== ДЕЙСТВИЯ (EDGES) ==========
    async FillName() {
        const name = this.getRandomItem(this.testData.names);
        console.log(`📝 Действие: FillName - заполняем имя '${name}'`);
        if (!this.page) {
            throw new Error('Page not initialized');
        }
        const nameField = await this.page.locator('input[name="name"]');
        await nameField.clear();
        await nameField.fill(name);
        this.formData.name = name;
        await this.page.waitForTimeout(500);
    }
    async FillPassword() {
        const password = this.getRandomItem(this.testData.passwords);
        console.log('🔒 Действие: FillPassword - заполняем пароль');
        if (!this.page) {
            throw new Error('Page not initialized');
        }
        const passwordField = await this.page.locator('input[name="password"]');
        await passwordField.clear();
        await passwordField.fill(password);
        this.formData.password = password;
        await this.page.waitForTimeout(500);
    }
    async SelectDrink() {
        const drink = this.getRandomItem(this.testData.drinks);
        console.log(`🥤 Действие: SelectDrink - выбираем напиток '${drink}'`);
        if (!this.page) {
            throw new Error('Page not initialized');
        }
        const drinkRadio = await this.page.locator(`input[name="drink"][value="${drink}"]`);
        await drinkRadio.click();
        this.formData.drink = drink;
        await this.page.waitForTimeout(500);
    }
    async SelectColor() {
        const color = this.getRandomItem(this.testData.colors);
        console.log(`🎨 Действие: SelectColor - выбираем цвет '${color}'`);
        if (!this.page) {
            throw new Error('Page not initialized');
        }
        const colorRadio = await this.page.locator(`input[name="color"][value="${color}"]`);
        await colorRadio.click();
        this.formData.color = color;
        await this.page.waitForTimeout(500);
    }
    async AnswerAutomation() {
        const answer = this.getRandomItem(this.testData.automationAnswers);
        console.log(`🤖 Действие: AnswerAutomation - отвечаем '${answer}'`);
        if (!this.page) {
            throw new Error('Page not initialized');
        }
        const automationSelect = await this.page.locator('select[name="automation"]');
        await automationSelect.selectOption(answer);
        this.formData.automation = answer;
        await this.page.waitForTimeout(500);
    }
    async FillEmail() {
        const email = this.getRandomItem(this.testData.emails);
        console.log(`📧 Действие: FillEmail - заполняем email '${email}'`);
        if (!this.page) {
            throw new Error('Page not initialized');
        }
        const emailField = await this.page.locator('input[name="email"]');
        await emailField.clear();
        await emailField.fill(email);
        this.formData.email = email;
        await this.page.waitForTimeout(500);
    }
    async FillMessage() {
        const message = this.getRandomItem(this.testData.messages);
        console.log('💬 Действие: FillMessage - заполняем сообщение');
        if (!this.page) {
            throw new Error('Page not initialized');
        }
        const messageField = await this.page.locator('textarea[name="message"]');
        await messageField.clear();
        await messageField.fill(message);
        this.formData.message = message;
        await this.page.waitForTimeout(500);
    }
    async CompleteForm() {
        console.log('📋 Действие: CompleteForm - форма готова к отправке');
        console.log('   📊 Текущее состояние формы:');
        for (const [field, value] of Object.entries(this.formData)) {
            const status = value ? '✓' : '✗';
            console.log(`      ${status} ${field}: ${value}`);
        }
        await this.page?.waitForTimeout(500);
    }
    async SubmitForm() {
        console.log('🚀 Действие: SubmitForm - отправляем форму');
        if (!this.page) {
            throw new Error('Page not initialized');
        }
        const submitButton = await this.page.locator('button:has-text("Submit")');
        await submitButton.click();
        console.log('   📤 Отправляем данные формы...');
        await this.page.waitForTimeout(2000);
        console.log('   ✅ Форма успешно отправлена!');
    }
    async BackToStart() {
        console.log('🔄 Действие: BackToStart - возвращаемся к началу');
        console.log('   🔄 Перезагружаем страницу...');
        await this.navigateToForm();
        await this.page?.waitForTimeout(500);
    }
}
exports.FormTestActor = FormTestActor;
//# sourceMappingURL=FormTestActor.js.map