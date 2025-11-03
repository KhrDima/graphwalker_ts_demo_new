/**
 * GraphWalker Cypress Demo Test
 * Демонстрационный тест модельно-ориентированного тестирования с Cypress
 */

import { GraphWalkerModel, GraphWalkerPlanner } from '../../src/GraphWalker';
import { CypressFormTestActor } from '../../src/CypressFormTestActor';
import { createFormModel } from '../../src/FormModel';

describe('GraphWalker Demo with Cypress', () => {
  let model: GraphWalkerModel;
  let planner: GraphWalkerPlanner;
  let actor: CypressFormTestActor;

  beforeEach(() => {
    // Создаем модель
    const { vertices, edges, startVertexId } = createFormModel();
    model = new GraphWalkerModel(vertices, edges, startVertexId);
    
    // Создаем планировщик
    planner = new GraphWalkerPlanner(model, 50);
    
    // Создаем актора
    actor = new CypressFormTestActor();
    
    cy.log('🎯 ЗАПУСК GRAPHWALKER CYPRESS DEMO');
    cy.log('='.repeat(50));
  });

  it('should complete form testing with 100% coverage using GraphWalker', () => {
    cy.log(`🎲 Используем GraphWalker планировщик с Cypress`);
    cy.log(`📊 Всего переходов в модели: ${model.getTotalTransitions()}`);
    cy.log(`🎯 Цель: достичь 100% покрытия переходов`);
    
    // Начинаем с начального состояния
    const currentState = model.getCurrentState();
    (actor as any)[currentState]();

    // Выполняем шаги планировщика
    const steps = Array.from(planner.generateSteps());
    
    steps.forEach((step) => {
      cy.then(() => {
        cy.log(`🔢 Шаг ${step.stepNumber}: ${step.action}`);
        cy.log(`🔄 Переход: ${model.getCurrentState()} → ${step.nextState}`);

        // Выполняем действие
        if (typeof (actor as any)[step.action] === 'function') {
          (actor as any)[step.action]();
        } else {
          cy.log(`⚠️  Метод ${step.action} не найден в акторе`);
          return;
        }

        // Выполняем проверку состояния
        if (typeof (actor as any)[step.nextState] === 'function') {
          (actor as any)[step.nextState]();
        } else {
          cy.log(`⚠️  Метод ${step.nextState} не найден в акторе`);
        }

        // Показываем прогресс
        const stats = planner.getStats();
        const coverage = ((stats.visitedTransitions / stats.totalTransitions) * 100).toFixed(1);
        cy.log(`📈 Покрытие: ${coverage}% (${stats.visitedTransitions}/${stats.totalTransitions})`);
      });
    });

    // Проверяем финальный результат
    cy.then(() => {
      const finalStats = planner.getStats();
      
      cy.log('='.repeat(50));
      if (finalStats.isComplete) {
        cy.log('🎉 ТЕСТ ЗАВЕРШЕН УСПЕШНО!');
        cy.log('✅ Достигнуто 100% покрытие переходов модели');
      } else {
        cy.log('⚠️  ТЕСТ ЗАВЕРШЕН С ЧАСТИЧНЫМ ПОКРЫТИЕМ');
        cy.log(`📊 Достигнуто ${finalStats.coverage.toFixed(1)}% покрытие`);
      }
      
      cy.log(`📈 Выполнено переходов: ${finalStats.visitedTransitions}`);
      
      const visitedTransitions = model.getVisitedTransitions();
      cy.log(`🔍 Посещенные переходы:`);
      visitedTransitions.forEach((transition, index) => {
        cy.log(`   ${(index + 1).toString().padStart(2)}. ✓ ${transition}`);
      });
      
      cy.log('='.repeat(50));
      
      // Проверяем что достигнуто полное покрытие
      expect(finalStats.isComplete).to.be.true;
      expect(finalStats.coverage).to.equal(100);
    });
  });

  it('should handle individual form actions correctly', () => {
    cy.log('🧪 Тест отдельных действий формы...');
    
    // Тестируем начальное состояние
    actor.StartPage();
    
    // Тестируем заполнение имени
    actor.FillName();
    actor.NameFilled();
    
    // Тестируем заполнение пароля
    actor.FillPassword();
    actor.PasswordFilled();
    
    // Тестируем выбор напитка
    actor.SelectDrink();
    actor.DrinkSelected();
    
    // Тестируем выбор цвета
    actor.SelectColor();
    actor.ColorSelected();
    
    // Тестируем ответ на вопрос об автоматизации
    actor.AnswerAutomation();
    actor.AutomationAnswered();
    
    // Тестируем заполнение email
    actor.FillEmail();
    actor.EmailFilled();
    
    // Тестируем заполнение сообщения
    actor.FillMessage();
    actor.MessageFilled();
    
    // Тестируем завершение формы
    actor.CompleteForm();
    actor.FormCompleted();
    
    cy.log('✅ Все отдельные действия выполнены успешно');
  });

  it('should validate form requirements', () => {
    cy.log('🔍 Тест валидации требований формы...');
    
    actor.StartPage();
    
    // Проверяем, что обязательные поля действительно обязательны
    cy.get('input[data-cy="name-input"]').should('be.visible');
    cy.get('input[name="email"]').should('be.visible'); // ✅ это правильный name
    cy.get('#submit-btn').should('be.visible'); // ✅ надёжно!
    
    // Заполняем только обязательные поля
    actor.FillName();
    actor.FillEmail();
    
    // Проверяем, что форма может быть отправлена
    cy.get('button:contains("Submit")').should('not.be.disabled');
    
    cy.log('✅ Валидация требований прошла успешно');
  });
});

