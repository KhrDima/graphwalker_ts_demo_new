/**
 * GraphWalker TypeScript Implementation
 * Модельно-ориентированное тестирование на TypeScript
 */
export interface Vertex {
    id: string;
    name: string;
}
export interface Edge {
    id: string;
    name: string;
    sourceVertexId: string;
    targetVertexId: string;
}
export interface Transition {
    action: string;
    nextState: string;
}
export interface ModelDefinition {
    states: string[];
    transitions: Record<string, Transition[]>;
}
export declare class GraphWalkerModel {
    private vertices;
    private edges;
    private transitions;
    private currentState;
    private visitedTransitions;
    private totalTransitions;
    constructor(vertices: Vertex[], edges: Edge[], startVertexId: string);
    /**
     * Получить следующий шаг на основе текущего состояния
     */
    getNextStep(): {
        action: string;
        nextState: string;
    } | null;
    /**
     * Выполнить шаг и обновить состояние
     */
    executeStep(action: string, nextState: string): string;
    /**
     * Получить процент покрытия переходов
     */
    getCoverage(): number;
    /**
     * Проверить, достигнуто ли полное покрытие
     */
    isComplete(): boolean;
    /**
     * Получить текущее состояние
     */
    getCurrentState(): string;
    /**
     * Получить посещенные переходы
     */
    getVisitedTransitions(): string[];
    /**
     * Получить общее количество переходов
     */
    getTotalTransitions(): number;
    /**
     * Сбросить состояние модели
     */
    reset(startVertexId: string): void;
}
/**
 * Планировщик GraphWalker
 */
export declare class GraphWalkerPlanner {
    private model;
    private maxSteps;
    constructor(model: GraphWalkerModel, maxSteps?: number);
    /**
     * Генератор шагов для выполнения теста
     */
    generateSteps(): Generator<{
        action: string;
        nextState: string;
        stepNumber: number;
    }>;
    /**
     * Получить статистику выполнения
     */
    getStats(): {
        coverage: number;
        visitedTransitions: number;
        totalTransitions: number;
        isComplete: boolean;
    };
}
//# sourceMappingURL=GraphWalker.d.ts.map