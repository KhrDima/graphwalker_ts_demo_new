"use strict";
/**
 * Form Model Definition
 * Определение модели GraphWalker для тестирования веб-формы
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.createFormModel = createFormModel;
exports.exportModelToJson = exportModelToJson;
/**
 * Создание модели формы для GraphWalker
 */
function createFormModel() {
    // Определяем вершины (состояния)
    const vertices = [
        { id: 'v_StartPage', name: 'StartPage' },
        { id: 'v_NameFilled', name: 'NameFilled' },
        { id: 'v_PasswordFilled', name: 'PasswordFilled' },
        { id: 'v_DrinkSelected', name: 'DrinkSelected' },
        { id: 'v_ColorSelected', name: 'ColorSelected' },
        { id: 'v_AutomationAnswered', name: 'AutomationAnswered' },
        { id: 'v_EmailFilled', name: 'EmailFilled' },
        { id: 'v_MessageFilled', name: 'MessageFilled' },
        { id: 'v_FormCompleted', name: 'FormCompleted' },
        { id: 'v_FormSubmitted', name: 'FormSubmitted' }
    ];
    // Определяем ребра (переходы)
    const edges = [
        {
            id: 'e_FillName',
            name: 'FillName',
            sourceVertexId: 'v_StartPage',
            targetVertexId: 'v_NameFilled'
        },
        {
            id: 'e_FillPassword',
            name: 'FillPassword',
            sourceVertexId: 'v_NameFilled',
            targetVertexId: 'v_PasswordFilled'
        },
        {
            id: 'e_SelectDrink',
            name: 'SelectDrink',
            sourceVertexId: 'v_PasswordFilled',
            targetVertexId: 'v_DrinkSelected'
        },
        {
            id: 'e_SelectColor',
            name: 'SelectColor',
            sourceVertexId: 'v_DrinkSelected',
            targetVertexId: 'v_ColorSelected'
        },
        {
            id: 'e_AnswerAutomation',
            name: 'AnswerAutomation',
            sourceVertexId: 'v_ColorSelected',
            targetVertexId: 'v_AutomationAnswered'
        },
        {
            id: 'e_FillEmail',
            name: 'FillEmail',
            sourceVertexId: 'v_AutomationAnswered',
            targetVertexId: 'v_EmailFilled'
        },
        {
            id: 'e_FillMessage',
            name: 'FillMessage',
            sourceVertexId: 'v_EmailFilled',
            targetVertexId: 'v_MessageFilled'
        },
        {
            id: 'e_CompleteForm',
            name: 'CompleteForm',
            sourceVertexId: 'v_MessageFilled',
            targetVertexId: 'v_FormCompleted'
        },
        {
            id: 'e_SubmitForm',
            name: 'SubmitForm',
            sourceVertexId: 'v_FormCompleted',
            targetVertexId: 'v_FormSubmitted'
        },
        {
            id: 'e_BackToStart',
            name: 'BackToStart',
            sourceVertexId: 'v_FormSubmitted',
            targetVertexId: 'v_StartPage'
        }
    ];
    return {
        vertices,
        edges,
        startVertexId: 'v_StartPage'
    };
}
/**
 * Экспорт модели в JSON формате (совместимость с оригинальным GraphWalker)
 */
function exportModelToJson() {
    const { vertices, edges } = createFormModel();
    return {
        models: [
            {
                name: 'FormTestModel',
                id: 'form_model',
                generator: 'random(edge_coverage(100))',
                startElementId: 'v_StartPage',
                vertices: vertices.map(v => ({
                    id: v.id,
                    name: v.name
                })),
                edges: edges.map(e => ({
                    id: e.id,
                    name: e.name,
                    sourceVertexId: e.sourceVertexId,
                    targetVertexId: e.targetVertexId
                }))
            }
        ]
    };
}
//# sourceMappingURL=FormModel.js.map