/**
 * Form Test Actor - TypeScript Implementation
 * Актор для выполнения действий на веб-форме с использованием Playwright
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
export declare class FormTestActor {
    private browser;
    private page;
    private formData;
    private readonly testData;
    constructor();
    /**
     * Инициализация браузера и страницы
     */
    initialize(): Promise<void>;
    /**
     * Очистка ресурсов
     */
    cleanup(): Promise<void>;
    /**
     * Переход к форме
     */
    private navigateToForm;
    /**
     * Получить случайный элемент из массива
     */
    private getRandomItem;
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
//# sourceMappingURL=FormTestActor.d.ts.map