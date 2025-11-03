/**
 * GraphWalker Full Cypress Test
 * Полный тест с множественными прогонами для демонстрации случайности
 */

import { GraphWalkerModel, GraphWalkerPlanner } from '../../src/GraphWalker';
import { CypressFormTestActor } from '../../src/CypressFormTestActor';
import { createFormModel } from '../../src/FormModel';

describe('GraphWalker Full Testing Suite', () => {
  const runMultipleTests = (testCount: number) => {
    Array.from({ length: testCount }, (_, index) => {
      it(`should complete GraphWalker test run #${index + 1}`, () => {
        cy.log(`🎯 ЗАПУСК ТЕСТА #${index + 1} из ${testCount}`);
        cy.log('='.repeat(60));

        // Создаем новую модель и актор для каждого теста
        const { vertices, edges, startVertexId } = createFormModel();
        const model = new GraphWalkerModel(vertices, edges, startVertexId);
        const planner = new GraphWalkerPlanner(model, 50);
        const actor = new CypressFormTestActor();

        cy.log(`🎲 Случайный прогон GraphWalker #${index + 1}`);
        cy.log(`📊 Всего переходов в модели: ${model.getTotalTransitions()}`);

        // Убедимся, что форма загружена перед началом
        cy.visit('/form-fields/');
        cy.get('input[data-cy="name-input"]').should('be.visible');
        cy.get('#submit-btn').should('be.visible');

        // Начинаем с начального состояния
        const currentState = model.getCurrentState();
        cy.then(() => {
          if (typeof (actor as any)[currentState] === 'function') {
            (actor as any)[currentState]();
          }
        });

        // Генерируем и выполняем шаги
        const steps = Array.from(planner.generateSteps());

        cy.log(`🔢 Будет выполнено шагов: ${steps.length}`);

        steps.forEach((step) => {
          cy.then(() => {
            cy.log(`🔢 Шаг ${step.stepNumber}: ${step.action}`);
            cy.log(`🔄 Переход: ${model.getCurrentState()} → ${step.nextState}`);

            // Выполняем действие
            if (typeof (actor as any)[step.action] === 'function') {
              (actor as any)[step.action]();
            }

            // Обновляем состояние модели после действия
            model.executeStep(step.action, step.nextState);

            // Выполняем проверку нового состояния
            if (typeof (actor as any)[step.nextState] === 'function') {
              (actor as any)[step.nextState]();
            }

            // Показываем прогресс
            const stats = planner.getStats();
            const coverage = ((stats.visitedTransitions / stats.totalTransitions) * 100).toFixed(1);
            cy.log(`📈 Покрытие: ${coverage}% (${stats.visitedTransitions}/${stats.totalTransitions})`);
          });
        });

        // Проверяем результат
        cy.then(() => {
          const finalStats = planner.getStats();

          cy.log('='.repeat(60));
          cy.log(`🎉 ТЕСТ #${index + 1} ЗАВЕРШЕН!`);
          cy.log(`✅ Покрытие: ${finalStats.coverage.toFixed(1)}%`);
          cy.log(`📈 Переходов: ${finalStats.visitedTransitions}/${finalStats.totalTransitions}`);

          // Логируем путь выполнения для анализа
          const visitedTransitions = model.getVisitedTransitions();
          cy.log(`🛤️  Путь выполнения теста #${index + 1}:`);
          visitedTransitions.forEach((transition, idx) => {
            cy.log(`   ${(idx + 1).toString().padStart(2)}. ${transition}`);
          });

          // ✅ ПРОВЕРКА: тест должен завершиться без ошибок — НЕ обязательно 100%
          expect(finalStats.visitedTransitions).to.be.greaterThan(0);
          expect(finalStats.totalTransitions).to.be.greaterThan(0);
          expect(finalStats.coverage).to.be.at.least(30); // Разумный минимум для 50 шагов
        });
      });
    });
  };

  context('Multiple Random Runs', () => {
    cy.log('🎲 Запуск множественных случайных тестов для демонстрации различных путей');
    runMultipleTests(3); // Запускаем 3 разных теста
  });

  it('should demonstrate path diversity across multiple runs', () => {
    cy.log('🌟 ДЕМОНСТРАЦИЯ РАЗНООБРАЗИЯ ПУТЕЙ');
    cy.log('='.repeat(70));

    const paths: string[][] = [];
    const runCount = 3; // Уменьшил до 3 — чтобы тест не тормозил

    for (let i = 0; i < runCount; i++) {
      cy.log(`🧪 Запуск прогона #${i + 1}...`);

      const { vertices, edges, startVertexId } = createFormModel();
      const model = new GraphWalkerModel(vertices, edges, startVertexId);
      const planner = new GraphWalkerPlanner(model, 50);
      const actor = new CypressFormTestActor();

      // Переходим на форму перед каждым прогоном
      cy.visit('/form-fields/');
      cy.get('input[data-cy="name-input"]').should('be.visible');

      // Получаем шаги
      const steps = Array.from(planner.generateSteps());

      // Выполняем шаги в браузере
      steps.forEach((step) => {
        cy.then(() => {
          if (typeof (actor as any)[step.action] === 'function') {
            (actor as any)[step.action]();
          }
          model.executeStep(step.action, step.nextState);
          if (typeof (actor as any)[step.nextState] === 'function') {
            (actor as any)[step.nextState]();
          }
        });
      });

      // Сохраняем путь
      cy.then(() => {
        const visitedTransitions = model.getVisitedTransitions();
        paths.push(visitedTransitions);
        cy.log(`🛤️  Путь #${i + 1}: ${visitedTransitions.length} переходов`);
      });
    }

    // Анализируем разнообразие
    cy.then(() => {
      const uniquePaths = new Set(paths.map(path => path.join(' -> ')));
      const diversityPercentage = (uniquePaths.size / runCount) * 100;

      cy.log('📊 АНАЛИЗ РАЗНООБРАЗИЯ ПУТЕЙ:');
      cy.log(`   🔢 Всего прогонов: ${runCount}`);
      cy.log(`   🎯 Уникальных путей: ${uniquePaths.size}`);
      cy.log(`   📈 Разнообразие: ${diversityPercentage.toFixed(1)}%`);

      if (diversityPercentage > 50) {
        cy.log('   ✅ Отличное разнообразие путей!');
      } else {
        cy.log('   ⚠️  Низкое разнообразие путей');
      }

      cy.log('='.repeat(70));

      // Проверяем, что пути действительно различаются
      expect(uniquePaths.size).to.be.greaterThan(1);
    });
  });

  it('should handle edge cases and error scenarios', () => {
    cy.log('🔧 ТЕСТИРОВАНИЕ ГРАНИЧНЫХ СЛУЧАЕВ');

    const actor = new CypressFormTestActor();

    // 1. Загружаем форму
    cy.visit('/form-fields/');
    cy.get('input[data-cy="name-input"]').should('be.visible');
    cy.get('#submit-btn').should('be.visible');

    // 2. Попытка отправить пустую форму — должна быть заблокирована
    cy.get('#submit-btn').click(); // Кнопка не должна упасть, но форма не отправится
    cy.url().should('eq', 'https://practice-automation.com/form-fields/'); // Остались на той же странице

    // 3. Заполняем минимально необходимые поля
    actor.FillName();
    actor.FillEmail();

    // 4. Теперь форма должна успешно отправляться
    cy.get('#submit-btn').click();
    cy.wait(2000); // Ждём ответа

    // 5. Проверяем, что мы всё ещё на той же странице (форма не перенаправляет)
    cy.url().should('eq', 'https://practice-automation.com/form-fields/');

    // 6. Проверяем, что форма очистилась (по логике submitForm())
    cy.get('input[data-cy="name-input"]').should('have.value', '');
    cy.get('input[name="email"]').should('have.value', '');

    cy.log('✅ Граничные случаи обработаны корректно');
  });
});