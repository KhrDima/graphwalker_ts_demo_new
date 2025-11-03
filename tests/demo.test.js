"use strict";
/**
 * GraphWalker Demo Test - TypeScript Implementation
 * Демонстрационный тест модельно-ориентированного тестирования
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.runDemo = runDemo;
const GraphWalker_1 = require("../src/GraphWalker");
const MockFormTestActor_1 = require("../src/MockFormTestActor");
const FormModel_1 = require("../src/FormModel");
/**
 * Запуск демонстрации GraphWalker
 */
async function runDemo() {
    console.log('='.repeat(70));
    console.log('🎯 ДЕМОНСТРАЦИЯ GRAPHWALKER - МОДЕЛЬНО-ОРИЕНТИРОВАННОЕ ТЕСТИРОВАНИЕ');
    console.log('='.repeat(70));
    console.log('\n📖 Что такое GraphWalker?');
    console.log('   GraphWalker - это инструмент для автоматической генерации тестов');
    console.log('   на основе модели состояний системы. Вместо написания каждого');
    console.log('   тестового сценария вручную, мы создаем модель и позволяем');
    console.log('   GraphWalker автоматически исследовать все возможные пути.');
    console.log('\n🏗️ Наша модель:');
    console.log('   📄 StartPage → 📝 NameFilled → 🔒 PasswordFilled → 🥤 DrinkSelected');
    console.log('   → 🎨 ColorSelected → 🤖 AutomationAnswered → 📧 EmailFilled');
    console.log('   → 💬 MessageFilled → 📋 FormCompleted → 🚀 FormSubmitted → 🔄 StartPage');
    // Создаем модель
    const { vertices, edges, startVertexId } = (0, FormModel_1.createFormModel)();
    const model = new GraphWalker_1.GraphWalkerModel(vertices, edges, startVertexId);
    // Создаем планировщик
    const planner = new GraphWalker_1.GraphWalkerPlanner(model, 50);
    // Создаем актора
    const actor = new MockFormTestActor_1.MockFormTestActor();
    try {
        console.log(`\n🎲 Используем случайный планировщик GraphWalker`);
        console.log(`📊 Всего переходов в модели: ${model.getTotalTransitions()}`);
        console.log(`🎯 Цель: достичь 100% покрытия всех переходов`);
        console.log('\n' + '='.repeat(70));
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
            // Небольшая пауза для наглядности
            await new Promise(resolve => setTimeout(resolve, 1000));
        }
        console.log('\n' + '='.repeat(70));
        const finalStats = planner.getStats();
        if (finalStats.isComplete) {
            console.log('🎉 ДЕМОНСТРАЦИЯ ЗАВЕРШЕНА УСПЕШНО!');
            console.log('✅ Достигнуто 100% покрытие всех переходов модели');
        }
        else {
            console.log('⚠️  ДЕМОНСТРАЦИЯ ЗАВЕРШЕНА С ЧАСТИЧНЫМ ПОКРЫТИЕМ');
            console.log(`📊 Достигнуто ${finalStats.coverage.toFixed(1)}% покрытие`);
        }
        console.log(`\n📈 Статистика выполнения:`);
        console.log(`   🔄 Посещено переходов: ${finalStats.visitedTransitions}`);
        console.log(`   📊 Покрытие модели: ${finalStats.coverage.toFixed(1)}%`);
        console.log(`\n🔍 Все посещенные переходы:`);
        const visitedTransitions = model.getVisitedTransitions();
        visitedTransitions.forEach((transition, index) => {
            console.log(`   ${(index + 1).toString().padStart(2)}. ✓ ${transition}`);
        });
        console.log('\n' + '='.repeat(70));
        console.log('💡 Преимущества GraphWalker:');
        console.log('   ✅ Автоматическая генерация тестовых сценариев');
        console.log('   ✅ Гарантированное покрытие всех определенных переходов');
        console.log('   ✅ Обнаружение неожиданных путей выполнения');
        console.log('   ✅ Легкость поддержки при изменении системы');
        console.log('   ✅ Модель служит живой документацией');
        console.log('='.repeat(70));
    }
    catch (error) {
        console.error('\n❌ Ошибка во время выполнения демонстрации:', error);
        if (error instanceof Error) {
            console.error('Stack trace:', error.stack);
        }
    }
}
// Запуск демонстрации
if (require.main === module) {
    runDemo().catch(console.error);
}
//# sourceMappingURL=demo.test.js.map