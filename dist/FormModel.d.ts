/**
 * Form Model Definition
 * Определение модели GraphWalker для тестирования веб-формы
 */
import { Vertex, Edge } from './GraphWalker';
/**
 * Создание модели формы для GraphWalker
 */
export declare function createFormModel(): {
    vertices: Vertex[];
    edges: Edge[];
    startVertexId: string;
};
/**
 * Экспорт модели в JSON формате (совместимость с оригинальным GraphWalker)
 */
export declare function exportModelToJson(): object;
//# sourceMappingURL=FormModel.d.ts.map