# GraphWalker TypeScript Demo

Современная реализация GraphWalker на TypeScript с использованием **Playwright** и **Cypress** для модельно-ориентированного тестирования веб-приложений.

## 🎯 Описание

Этот проект демонстрирует концепцию модельно-ориентированного тестирования (Model-Based Testing) с использованием современного стека технологий:

- **TypeScript** - типизированный JavaScript для надежности кода
- **Playwright** - современный фреймворк для автоматизации браузеров
- **Cypress** - популярный E2E фреймворк с отличным DX
- **GraphWalker** - собственная реализация алгоритма обхода графа состояний

### 🎮 Тестируемая система

- **Сайт**: https://practice-automation.com/form-fields/
- **Функциональность**: Веб-форма с различными типами полей
- **Элементы формы**:
  - Текстовое поле "Name" (обязательное)
  - Поле пароля "Password"
  - Радиокнопки для выбора напитка
  - Радиокнопки для выбора цвета
  - Выпадающий список "Do you like automation?"
  - Поле email
  - Текстовая область для сообщения
  - Кнопка отправки

## 🏗️ Архитектура проекта

```
graphwalker-ts-demo/
├── src/
│   ├── GraphWalker.ts          # Основная логика GraphWalker
│   ├── FormModel.ts            # Определение модели формы
│   ├── FormTestActor.ts        # Актор с Playwright
│   ├── CypressFormTestActor.ts # Актор с Cypress
│   ├── MockFormTestActor.ts    # Мок-актор для демонстрации
│   └── types.d.ts              # TypeScript типы
├── tests/
│   ├── demo.test.ts            # Демонстрационный тест
│   └── playwright.test.ts      # Playwright тесты
├── cypress/
│   ├── e2e/
│   │   ├── graphwalker-demo.cy.ts  # Cypress демо тест
│   │   └── graphwalker-full.cy.ts  # Полный Cypress тест
│   └── support/
│       ├── e2e.ts              # Настройки Cypress
│       └── commands.ts         # Кастомные команды
├── tsconfig.json               # Конфигурация TypeScript
├── playwright.config.ts        # Конфигурация Playwright
├── cypress.config.ts           # Конфигурация Cypress
└── package.json               # Зависимости и скрипты
```

## 🚀 Установка и запуск

### Предварительные требования

- Node.js 16+ 
- npm или yarn

### Установка

```bash
# Клонирование и переход в директорию
cd graphwalker-ts-demo

# Установка зависимостей
npm install

# Установка браузеров для Playwright
npm run install-browsers
```

### Запуск тестов

```bash
# Демонстрационный тест (без браузера)
npm run demo

# Playwright тесты
npm test                    # Headless режим
npm run test:headed         # С видимым браузером
npm run test:debug          # Режим отладки

# Cypress тесты
npm run test:cypress        # Headless режим
npm run test:cypress:open   # Интерактивный режим
npm run test:cypress:headed # С видимым браузером

# Все тесты подряд
npm run test:all
./run-all-tests.sh         # Альтернативный способ

# Сборка проекта
npm run build
```

## 🎲 Модель GraphWalker

### Состояния (Vertices)

1. **StartPage** - начальная страница с пустой формой
2. **NameFilled** - заполнено поле имени
3. **PasswordFilled** - заполнено поле пароля
4. **DrinkSelected** - выбран любимый напиток
5. **ColorSelected** - выбран любимый цвет
6. **AutomationAnswered** - дан ответ про автоматизацию
7. **EmailFilled** - заполнен email
8. **MessageFilled** - заполнено сообщение
9. **FormCompleted** - форма полностью заполнена
10. **FormSubmitted** - форма отправлена

### Переходы (Edges)

1. **FillName** - заполнение имени
2. **FillPassword** - заполнение пароля
3. **SelectDrink** - выбор напитка
4. **SelectColor** - выбор цвета
5. **AnswerAutomation** - ответ на вопрос об автоматизации
6. **FillEmail** - заполнение email
7. **FillMessage** - заполнение сообщения
8. **CompleteForm** - завершение заполнения
9. **SubmitForm** - отправка формы
10. **BackToStart** - возврат к началу

## 🔧 Основные компоненты

### GraphWalkerModel

Основной класс для управления моделью состояний:

```typescript
const model = new GraphWalkerModel(vertices, edges, startVertexId);
const nextStep = model.getNextStep();
model.executeStep(action, nextState);
```

### GraphWalkerPlanner

Планировщик для генерации последовательности шагов:

```typescript
const planner = new GraphWalkerPlanner(model, maxSteps);
for (const step of planner.generateSteps()) {
  // Выполнение шага
}
```

### FormTestActor

Актор для выполнения действий в браузере:

```typescript
const actor = new FormTestActor();
await actor.initialize();
await actor.FillName();
await actor.NameFilled();
```

## 📊 Пример вывода

```
======================================================================
🎯 ДЕМОНСТРАЦИЯ GRAPHWALKER - МОДЕЛЬНО-ОРИЕНТИРОВАННОЕ ТЕСТИРОВАНИЕ
======================================================================

🎲 Используем случайный планировщик GraphWalker
📊 Всего переходов в модели: 10
🎯 Цель: достичь 100% покрытия всех переходов

🔢 Шаг 1: FillName (StartPage → NameFilled)
📝 Действие: FillName - заполняем имя 'Test User'
✅ Состояние: NameFilled - проверяем заполненное имя
   📈 Покрытие: 10.0% (1/10)

🔢 Шаг 2: FillPassword (NameFilled → PasswordFilled)
🔒 Действие: FillPassword - заполняем пароль
✅ Состояние: PasswordFilled - проверяем заполненный пароль
   📈 Покрытие: 20.0% (2/10)

...

🎉 ДЕМОНСТРАЦИЯ ЗАВЕРШЕНА УСПЕШНО!
✅ Достигнуто 100% покрытие всех переходов модели
```

## 🎨 Особенности TypeScript версии

### Типизация

- Строгая типизация всех компонентов
- Интерфейсы для моделей и данных
- Обработка ошибок с типами

### Современные возможности

- Async/await для асинхронных операций
- Генераторы для итерации по шагам
- ES6+ синтаксис и возможности

### Playwright интеграция

- Современные селекторы и API
- Автоматическое ожидание элементов
- Встроенные скриншоты и видео при ошибках

## 🔄 Сравнение с Python версией

| Аспект | Python | TypeScript |
|--------|--------|------------|
| Типизация | Динамическая | Статическая |
| Браузер | Selenium | Playwright + Cypress |
| Синтаксис | Простой | Современный |
| IDE поддержка | Хорошая | Отличная |
| Производительность | Средняя | Высокая |
| Отладка | Базовая | Продвинутая |

## 🎭 Playwright vs Cypress

| Особенность | Playwright | Cypress |
|-------------|------------|---------|
| **Скорость** | Очень быстрый | Быстрый |
| **Браузеры** | Chrome, Firefox, Safari, Edge | Chrome, Firefox, Edge |
| **Параллельность** | Встроенная | Платная (Cypress Cloud) |
| **API** | Async/await | Chainable commands |
| **Отладка** | VS Code integration | Time-travel debugging |
| **Сеть** | Полный контроль | Ограниченный |
| **Мобильные** | Эмуляция устройств | Viewport only |
| **Изучение** | Средняя сложность | Легко изучить |
| **Экосистема** | Растущая | Зрелая |

### Когда использовать что?

**Выбирайте Playwright если:**
- Нужна поддержка Safari
- Требуется тестирование в нескольких браузерах
- Важна скорость выполнения
- Нужен полный контроль над сетевыми запросами

**Выбирайте Cypress если:**
- Команда новичок в E2E тестировании
- Нужен отличный DX и отладка
- Фокус на Chrome/Firefox
- Важна простота настройки

## 💡 Преимущества подхода

- **Автоматическая генерация тестов**: GraphWalker создает тестовые сценарии автоматически
- **Полное покрытие**: Гарантируется проверка всех определенных переходов
- **Типобезопасность**: TypeScript предотвращает ошибки времени выполнения
- **Современные инструменты**: Playwright обеспечивает надежную автоматизацию
- **Легкость поддержки**: При изменении системы достаточно обновить модель
- **Живая документация**: Модель служит актуальной документацией системы

## 🛠️ Расширение проекта

### Добавление новых состояний

```typescript
const newVertex: Vertex = { id: 'v_NewState', name: 'NewState' };
const newEdge: Edge = {
  id: 'e_NewAction',
  name: 'NewAction',
  sourceVertexId: 'v_ExistingState',
  targetVertexId: 'v_NewState'
};
```

### Создание нового актора

```typescript
class CustomActor {
  async NewState(): Promise<void> {
    // Проверка состояния
  }
  
  async NewAction(): Promise<void> {
    // Выполнение действия
  }
}
```

## 📝 Лицензия

MIT License - свободное использование и модификация.

## 🤝 Вклад в проект

Приветствуются pull requests и issues для улучшения проекта!

