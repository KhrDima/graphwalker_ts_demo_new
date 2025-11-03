/**
 * Cypress Form Test Actor - TypeScript Implementation
 * Актор для выполнения действий на веб-форме с использованием Cypress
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
export declare class CypressFormTestActor {
    private readonly testData;
    constructor();
    /**
     * Получить случайный элемент из массива
     */
    private getRandomItem;
    /**
     * Переход к форме
     */
    private navigateToForm;
    /**
     * Проверка состояния формы
     */
    private verifyFormState;
    StartPage(): void;
    NameFilled(): void;
    PasswordFilled(): void;
    DrinkSelected(): void;
    ColorSelected(): void;
    AutomationAnswered(): void;
    EmailFilled(): void;
    MessageFilled(): void;
    FormCompleted(): void;
    FormSubmitted(): void;
    FillName(): void;
    FillPassword(): void;
    SelectDrink(): void;
    SelectColor(): void;
    AnswerAutomation(): void;
    FillEmail(): void;
    FillMessage(): void;
    CompleteForm(): void;
    SubmitForm(): void;
    BackToStart(): void;
}
//# sourceMappingURL=CypressFormTestActor.d.ts.map