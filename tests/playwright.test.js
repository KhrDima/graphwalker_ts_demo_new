"use strict";
/**
 * GraphWalker Playwright Test - TypeScript Implementation
 * Полноценный тест с реальным браузером
 */
Object.defineProperty(exports, "__esModule", { value: true });
const test_1 = require("@playwright/test");
const GraphWalker_1 = require("../src/GraphWalker");
const FormTestActor_1 = require("../src/FormTestActor");
const FormModel_1 = require("../src/FormModel");
test_1.test.describe('GraphWalker Form Testing', () => {
    (0, test_1.test)('should complete form testing with 100% coverage', async () => {
        console.log('='.repeat(60));
        console.log('🎯 ЗАПУСК GRAPHWALKER PLAYWRIGHT ТЕСТА');
        console.log('='.repeat(60));
        // Создаем модель
        const { vertices, edges, startVertexId } = (0, FormModel_1.createFormModel)();
        const model = new GraphWalker_1.GraphWalkerModel(vertices, edges, startVertexId);
        // Создаем планировщик
        const planner = new GraphWalker_1.GraphWalkerPlanner(model, 50);
        // Создаем актора
        const actor = new FormTestActor_1.FormTestActor();
        try {
            // Инициализируем актора
            await actor.initialize();
            console.log(`\n🎲 Используем GraphWalker планировщик с Playwright`);
            console.log(`📊 Всего переходов в модели: ${model.getTotalTransitions()}`);
            console.log(`🎯 Цель: достичь 100% покрытия переходов`);
            console.log('\n' + '='.repeat(60));
            // Начинаем с начального состояния
            const currentState = model.getCurrentState();
            if (typeof actor[currentState] === 'function') {
                await actor[currentState]();
            }
            // Выполняем шаги планировщика
            for (const step of planner.generateSteps()) {
                console.log(`\n🔢 Шаг ${step.stepNumber}: ${step.action}`);
                console.log(`   🔄 Переход: ${model.getCurrentState()} → ${step.nextState}`);
                // Выполняем действие
                if (typeof actor[step.action] === 'function') {
                    await actor[step.action]();
                }
                else {
                    console.log(`⚠️  Метод ${step.action} не найден в акторе`);
                    continue;
                }
                // Выполняем проверку состояния
                if (typeof actor[step.nextState] === 'function') {
                    await actor[step.nextState]();
                }
                else {
                    console.log(`⚠️  Метод ${step.nextState} не найден в акторе`);
                }
                // Показываем прогресс
                const stats = planner.getStats();
                console.log(`   📈 Покрытие: ${stats.coverage.toFixed(1)}% (${stats.visitedTransitions}/${stats.totalTransitions})`);
            }
            console.log('\n' + '='.repeat(60));
            const finalStats = planner.getStats();
            // Проверяем результат
            (0, test_1.expect)(finalStats.isComplete).toBe(true);
            (0, test_1.expect)(finalStats.coverage).toBe(100);
            console.log('🎉 ТЕСТ ЗАВЕРШЕН УСПЕШНО!');
            console.log('✅ Достигнуто 100% покрытие переходов модели');
            console.log(`📈 Выполнено переходов: ${finalStats.visitedTransitions}`);
            console.log(`\n🔍 Посещенные переходы:`);
            const visitedTransitions = model.getVisitedTransitions();
            visitedTransitions.forEach((transition, index) => {
                console.log(`   ${(index + 1).toString().padStart(2)}. ✓ ${transition}`);
            });
            console.log('='.repeat(60));
        }
        catch (error) {
            console.error('\n❌ Ошибка во время выполнения теста:', error);
            throw error;
        }
        finally {
            // Очищаем ресурсы
            await actor.cleanup();
        }
    });
    (0, test_1.test)('should handle form validation correctly', async () => {
        console.log('\n🧪 Тест валидации формы...');
        const actor = new FormTestActor_1.FormTestActor();
        try {
            await actor.initialize();
            // Тестируем начальное состояние
            await actor.StartPage();
            // Тестируем заполнение обязательных полей
            await actor.FillName();
            await actor.NameFilled();
            await actor.FillEmail();
            await actor.EmailFilled();
            console.log('✅ Валидация формы прошла успешно');
        }
        catch (error) {
            console.error('❌ Ошибка валидации:', error);
            throw error;
        }
        finally {
            await actor.cleanup();
        }
    });
});
//# sourceMappingURL=playwright.test.js.map