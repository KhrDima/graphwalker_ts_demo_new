/**
 * GraphWalker Playwright Test - TypeScript Implementation
 * Полноценный тест с реальным браузером
 */

import { test, expect } from '@playwright/test';
import { GraphWalkerModel, GraphWalkerPlanner } from '../src/GraphWalker';
import { FormTestActor } from '../src/FormTestActor';
import { createFormModel } from '../src/FormModel';

test.describe('GraphWalker Form Testing', () => {
  test('should complete form testing with 100% coverage', async () => {
    console.log('='.repeat(60));
    console.log('🎯 ЗАПУСК GRAPHWALKER PLAYWRIGHT ТЕСТА');
    console.log('='.repeat(60));

    // Создаем модель
    const { vertices, edges, startVertexId } = createFormModel();
    const model = new GraphWalkerModel(vertices, edges, startVertexId);

    // Создаем планировщик
    const planner = new GraphWalkerPlanner(model, 50);

    // Создаем актора
    const actor = new FormTestActor();

    try {
      // Инициализируем актора
      await actor.initialize();

      console.log(`\n🎲 Используем GraphWalker планировщик с Playwright`);
      console.log(`📊 Всего переходов в модели: ${model.getTotalTransitions()}`);
      console.log(`🎯 Цель: достичь 100% покрытия переходов`);
      console.log('\n' + '='.repeat(60));

      // Начинаем с начального состояния
      const currentState = model.getCurrentState();
      if (typeof (actor as any)[currentState] === 'function') {
        await (actor as any)[currentState]();
      }

      // Выполняем шаги планировщика
      for (const step of planner.generateSteps()) {
        console.log(`\n🔢 Шаг ${step.stepNumber}: ${step.action}`);
        console.log(`   🔄 Переход: ${model.getCurrentState()} → ${step.nextState}`);

        // Выполняем действие
        if (typeof (actor as any)[step.action] === 'function') {
          await (actor as any)[step.action]();
        } else {
          console.log(`⚠️  Метод ${step.action} не найден в акторе`);
          continue;
        }

        // Выполняем проверку состояния
        if (typeof (actor as any)[step.nextState] === 'function') {
          await (actor as any)[step.nextState]();
        } else {
          console.log(`⚠️  Метод ${step.nextState} не найден в акторе`);
        }

        // Показываем прогресс
        const stats = planner.getStats();
        console.log(`   📈 Покрытие: ${stats.coverage.toFixed(1)}% (${stats.visitedTransitions}/${stats.totalTransitions})`);
      }

      console.log('\n' + '='.repeat(60));
      const finalStats = planner.getStats();

      // Проверяем результат
      expect(finalStats.isComplete).toBe(true);
      expect(finalStats.coverage).toBe(100);

      console.log('🎉 ТЕСТ ЗАВЕРШЕН УСПЕШНО!');
      console.log('✅ Достигнуто 100% покрытие переходов модели');
      console.log(`📈 Выполнено переходов: ${finalStats.visitedTransitions}`);

      console.log(`\n🔍 Посещенные переходы:`);
      const visitedTransitions = model.getVisitedTransitions();
      visitedTransitions.forEach((transition, index) => {
        console.log(`   ${(index + 1).toString().padStart(2)}. ✓ ${transition}`);
      });

      console.log('='.repeat(60));

    } catch (error) {
      console.error('\n❌ Ошибка во время выполнения теста:', error);
      throw error;
    } finally {
      // Очищаем ресурсы
      await actor.cleanup();
    }
  });

  test('should handle form validation correctly', async () => {
    console.log('\n🧪 Тест валидации формы...');
    
    const actor = new FormTestActor();
    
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
      
    } catch (error) {
      console.error('❌ Ошибка валидации:', error);
      throw error;
    } finally {
      await actor.cleanup();
    }
  });
});

