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

export class GraphWalkerModel {
  private vertices: Map<string, Vertex> = new Map();
  private edges: Map<string, Edge> = new Map();
  private transitions: Map<string, Transition[]> = new Map();
  private currentState: string;
  private visitedTransitions: Set<string> = new Set();
  private totalTransitions: number = 0;

  constructor(
    vertices: Vertex[],
    edges: Edge[],
    startVertexId: string
  ) {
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
        const transition: Transition = {
          action: edge.name,
          nextState: targetVertex.name
        };
        
        if (!this.transitions.has(sourceStateName)) {
          this.transitions.set(sourceStateName, []);
        }
        this.transitions.get(sourceStateName)!.push(transition);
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
  getNextStep(): { action: string; nextState: string } | null {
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
  executeStep(action: string, nextState: string): string {
    const transitionKey = `${this.currentState}->${action}->${nextState}`;
    this.visitedTransitions.add(transitionKey);
    this.currentState = nextState;
    return transitionKey;
  }

  /**
   * Получить процент покрытия переходов
   */
  getCoverage(): number {
    return (this.visitedTransitions.size / this.totalTransitions) * 100;
  }

  /**
   * Проверить, достигнуто ли полное покрытие
   */
  isComplete(): boolean {
    return this.visitedTransitions.size >= this.totalTransitions;
  }

  /**
   * Получить текущее состояние
   */
  getCurrentState(): string {
    return this.currentState;
  }

  /**
   * Получить посещенные переходы
   */
  getVisitedTransitions(): string[] {
    return Array.from(this.visitedTransitions).sort();
  }

  /**
   * Получить общее количество переходов
   */
  getTotalTransitions(): number {
    return this.totalTransitions;
  }

  /**
   * Сбросить состояние модели
   */
  reset(startVertexId: string): void {
    const startVertex = this.vertices.get(startVertexId);
    if (!startVertex) {
      throw new Error(`Start vertex with id ${startVertexId} not found`);
    }
    
    this.currentState = startVertex.name;
    this.visitedTransitions.clear();
  }
}

/**
 * Планировщик GraphWalker
 */
export class GraphWalkerPlanner {
  private model: GraphWalkerModel;
  private maxSteps: number;

  constructor(model: GraphWalkerModel, maxSteps: number = 100) {
    this.model = model;
    this.maxSteps = maxSteps;
  }

  /**
   * Генератор шагов для выполнения теста
   */
  *generateSteps(): Generator<{ action: string; nextState: string; stepNumber: number }> {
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
  getStats(): {
    coverage: number;
    visitedTransitions: number;
    totalTransitions: number;
    isComplete: boolean;
  } {
    return {
      coverage: this.model.getCoverage(),
      visitedTransitions: this.model.getVisitedTransitions().length,
      totalTransitions: this.model.getTotalTransitions(),
      isComplete: this.model.isComplete()
    };
  }
}

