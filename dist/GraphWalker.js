"use strict";
/**
 * GraphWalker TypeScript Implementation
 * Модельно-ориентированное тестирование на TypeScript
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.GraphWalkerPlanner = exports.GraphWalkerModel = void 0;
class GraphWalkerModel {
    constructor(vertices, edges, startVertexId) {
        this.vertices = new Map();
        this.edges = new Map();
        this.transitions = new Map();
        this.visitedTransitions = new Set();
        this.totalTransitions = 0;
        // Инициализируем вершины
        vertices.forEach(vertex => {
            this.vertices.set(vertex.id, vertex);
        });
        // Инициализируем ребра и переходы
        edges.forEach(edge => {
            this.edges.set(edge.id, edge);
            const sourceVertex = this.vertices.get(edge.sourceVertexId);
            const targetVertex = this.vertices.get(edge.targetVertexId);
            if (sourceVertex && targetVertex) {
                const sourceStateName = sourceVertex.name;
                const transition = {
                    action: edge.name,
                    nextState: targetVertex.name
                };
                if (!this.transitions.has(sourceStateName)) {
                    this.transitions.set(sourceStateName, []);
                }
                this.transitions.get(sourceStateName).push(transition);
            }
        });
        // Подсчитываем общее количество переходов
        this.totalTransitions = edges.length;
        // Устанавливаем начальное состояние
        const startVertex = this.vertices.get(startVertexId);
        if (!startVertex) {
            throw new Error(`Start vertex with id ${startVertexId} not found`);
        }
        this.currentState = startVertex.name;
    }
    /**
     * Получить следующий шаг на основе текущего состояния
     */
    getNextStep() {
        const availableTransitions = this.transitions.get(this.currentState);
        if (!availableTransitions || availableTransitions.length === 0) {
            return null;
        }
        // Выбираем случайный переход
        const randomIndex = Math.floor(Math.random() * availableTransitions.length);
        return availableTransitions[randomIndex];
    }
    /**
     * Выполнить шаг и обновить состояние
     */
    executeStep(action, nextState) {
        const transitionKey = `${this.currentState}->${action}->${nextState}`;
        this.visitedTransitions.add(transitionKey);
        this.currentState = nextState;
        return transitionKey;
    }
    /**
     * Получить процент покрытия переходов
     */
    getCoverage() {
        return (this.visitedTransitions.size / this.totalTransitions) * 100;
    }
    /**
     * Проверить, достигнуто ли полное покрытие
     */
    isComplete() {
        return this.visitedTransitions.size >= this.totalTransitions;
    }
    /**
     * Получить текущее состояние
     */
    getCurrentState() {
        return this.currentState;
    }
    /**
     * Получить посещенные переходы
     */
    getVisitedTransitions() {
        return Array.from(this.visitedTransitions).sort();
    }
    /**
     * Получить общее количество переходов
     */
    getTotalTransitions() {
        return this.totalTransitions;
    }
    /**
     * Сбросить состояние модели
     */
    reset(startVertexId) {
        const startVertex = this.vertices.get(startVertexId);
        if (!startVertex) {
            throw new Error(`Start vertex with id ${startVertexId} not found`);
        }
        this.currentState = startVertex.name;
        this.visitedTransitions.clear();
    }
}
exports.GraphWalkerModel = GraphWalkerModel;
/**
 * Планировщик GraphWalker
 */
class GraphWalkerPlanner {
    constructor(model, maxSteps = 100) {
        this.model = model;
        this.maxSteps = maxSteps;
    }
    /**
     * Генератор шагов для выполнения теста
     */
    *generateSteps() {
        let stepCount = 0;
        while (!this.model.isComplete() && stepCount < this.maxSteps) {
            const nextStep = this.model.getNextStep();
            if (!nextStep) {
                console.warn(`No available transitions from state ${this.model.getCurrentState()}`);
                break;
            }
            stepCount++;
            yield {
                ...nextStep,
                stepNumber: stepCount
            };
            // Выполняем шаг в модели
            this.model.executeStep(nextStep.action, nextStep.nextState);
        }
    }
    /**
     * Получить статистику выполнения
     */
    getStats() {
        return {
            coverage: this.model.getCoverage(),
            visitedTransitions: this.model.getVisitedTransitions().length,
            totalTransitions: this.model.getTotalTransitions(),
            isComplete: this.model.isComplete()
        };
    }
}
exports.GraphWalkerPlanner = GraphWalkerPlanner;
//# sourceMappingURL=GraphWalker.js.map