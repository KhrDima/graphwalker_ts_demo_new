/**
 * Mock Form Test Actor - TypeScript Implementation
 * Мок-актор для демонстрации GraphWalker без реального браузера
 */
export interface TestData {
    names: string[];
    passwords: string[];
    drinks: string[];
    colors: string[];
    automationAnswers: string[];
    emails: string[];
    messages: string[];
}
export declare class MockFormTestActor {
    private formData;
    private readonly testData;
    constructor();
    /**
     * Сброс данных формы
     */
    private resetForm;
    /**
     * Получить случайный элемент из массива
     */
    private getRandomItem;
    /**
     * Имитация задержки
     */
    private delay;
    StartPage(): Promise<void>;
    NameFilled(): Promise<void>;
    PasswordFilled(): Promise<void>;
    DrinkSelected(): Promise<void>;
    ColorSelected(): Promise<void>;
    AutomationAnswered(): Promise<void>;
    EmailFilled(): Promise<void>;
    MessageFilled(): Promise<void>;
    FormCompleted(): Promise<void>;
    FormSubmitted(): Promise<void>;
    FillName(): Promise<void>;
    FillPassword(): Promise<void>;
    SelectDrink(): Promise<void>;
    SelectColor(): Promise<void>;
    AnswerAutomation(): Promise<void>;
    FillEmail(): Promise<void>;
    FillMessage(): Promise<void>;
    CompleteForm(): Promise<void>;
    SubmitForm(): Promise<void>;
    BackToStart(): Promise<void>;
}
//# sourceMappingURL=MockFormTestActor.d.ts.map