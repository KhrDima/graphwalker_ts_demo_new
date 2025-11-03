"use strict";
/**
 * Mock Form Test Actor - TypeScript Implementation
 * Мок-актор для демонстрации GraphWalker без реального браузера
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.MockFormTestActor = void 0;
class MockFormTestActor {
    constructor() {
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
        console.log('🚀 Инициализация MockFormTestActor завершена');
        this.resetForm();
    }
    /**
     * Сброс данных формы
     */
    resetForm() {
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
     * Получить случайный элемент из массива
     */
    getRandomItem(array) {
        return array[Math.floor(Math.random() * array.length)];
    }
    /**
     * Имитация задержки
     */
    async delay(ms = 500) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
    // ========== СОСТОЯНИЯ (VERTICES) ==========
    async StartPage() {
        console.log('✅ Состояние: StartPage - проверяем начальную страницу');
        this.resetForm();
        console.log('   ✓ Форма очищена и готова к заполнению');
    }
    async NameFilled() {
        console.log('✅ Состояние: NameFilled - проверяем заполненное имя');
        if (this.formData.name === '') {
            throw new Error('Name field should be filled');
        }
        console.log(`   ✓ Имя заполнено: '${this.formData.name}'`);
    }
    async PasswordFilled() {
        console.log('✅ Состояние: PasswordFilled - проверяем заполненный пароль');
        if (this.formData.password === '') {
            throw new Error('Password field should be filled');
        }
        console.log('   ✓ Пароль заполнен');
    }
    async DrinkSelected() {
        console.log('✅ Состояние: DrinkSelected - проверяем выбранный напиток');
        if (this.formData.drink === '') {
            throw new Error('Drink should be selected');
        }
        console.log(`   ✓ Выбран напиток: '${this.formData.drink}'`);
    }
    async ColorSelected() {
        console.log('✅ Состояние: ColorSelected - проверяем выбранный цвет');
        if (this.formData.color === '') {
            throw new Error('Color should be selected');
        }
        console.log(`   ✓ Выбран цвет: '${this.formData.color}'`);
    }
    async AutomationAnswered() {
        console.log('✅ Состояние: AutomationAnswered - проверяем ответ об автоматизации');
        if (this.formData.automation === '') {
            throw new Error('Automation question should be answered');
        }
        console.log(`   ✓ Выбран ответ: '${this.formData.automation}'`);
    }
    async EmailFilled() {
        console.log('✅ Состояние: EmailFilled - проверяем заполненный email');
        if (this.formData.email === '') {
            throw new Error('Email field should be filled');
        }
        console.log(`   ✓ Email заполнен: '${this.formData.email}'`);
    }
    async MessageFilled() {
        console.log('✅ Состояние: MessageFilled - проверяем заполненное сообщение');
        if (this.formData.message === '') {
            throw new Error('Message field should be filled');
        }
        console.log('   ✓ Сообщение заполнено');
    }
    async FormCompleted() {
        console.log('✅ Состояние: FormCompleted - форма полностью заполнена');
        // Проверяем все обязательные поля
        if (this.formData.name === '' || this.formData.email === '') {
            throw new Error('Required fields should be filled');
        }
        console.log('   ✓ Все обязательные поля заполнены');
    }
    async FormSubmitted() {
        console.log('✅ Состояние: FormSubmitted - форма отправлена');
        console.log('   ✓ Получено подтверждение отправки');
    }
    // ========== ДЕЙСТВИЯ (EDGES) ==========
    async FillName() {
        const name = this.getRandomItem(this.testData.names);
        console.log(`📝 Действие: FillName - заполняем имя '${name}'`);
        this.formData.name = name;
        await this.delay();
    }
    async FillPassword() {
        const password = this.getRandomItem(this.testData.passwords);
        console.log('🔒 Действие: FillPassword - заполняем пароль');
        this.formData.password = password;
        await this.delay();
    }
    async SelectDrink() {
        const drink = this.getRandomItem(this.testData.drinks);
        console.log(`🥤 Действие: SelectDrink - выбираем напиток '${drink}'`);
        this.formData.drink = drink;
        await this.delay();
    }
    async SelectColor() {
        const color = this.getRandomItem(this.testData.colors);
        console.log(`🎨 Действие: SelectColor - выбираем цвет '${color}'`);
        this.formData.color = color;
        await this.delay();
    }
    async AnswerAutomation() {
        const answer = this.getRandomItem(this.testData.automationAnswers);
        console.log(`🤖 Действие: AnswerAutomation - отвечаем '${answer}'`);
        this.formData.automation = answer;
        await this.delay();
    }
    async FillEmail() {
        const email = this.getRandomItem(this.testData.emails);
        console.log(`📧 Действие: FillEmail - заполняем email '${email}'`);
        this.formData.email = email;
        await this.delay();
    }
    async FillMessage() {
        const message = this.getRandomItem(this.testData.messages);
        console.log('💬 Действие: FillMessage - заполняем сообщение');
        this.formData.message = message;
        await this.delay();
    }
    async CompleteForm() {
        console.log('📋 Действие: CompleteForm - форма готова к отправке');
        console.log('   📊 Текущее состояние формы:');
        for (const [field, value] of Object.entries(this.formData)) {
            const status = value ? '✓' : '✗';
            console.log(`      ${status} ${field}: ${value}`);
        }
        await this.delay();
    }
    async SubmitForm() {
        console.log('🚀 Действие: SubmitForm - отправляем форму');
        console.log('   📤 Отправляем данные формы...');
        await this.delay(1000); // Имитация отправки
        console.log('   ✅ Форма успешно отправлена!');
    }
    async BackToStart() {
        console.log('🔄 Действие: BackToStart - возвращаемся к началу');
        console.log('   🔄 Перезагружаем страницу...');
        await this.delay();
    }
}
exports.MockFormTestActor = MockFormTestActor;
//# sourceMappingURL=MockFormTestActor.js.map