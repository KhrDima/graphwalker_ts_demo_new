/**
 * Простой тест для проверки исправленных селекторов
 */

describe('Проверка селекторов формы', () => {
  beforeEach(() => {
    cy.visit('/form-fields/');
  });

  it('Должен найти все основные поля основной формы (#feedbackForm)', () => {
    cy.log('🔍 Проверяем наличие всех полей основной формы');

    // Проверяем поле имени — по ID и data-cy
    cy.get('input#name-input').should('be.visible');
    cy.get('input[data-cy="name-input"]').should('be.visible');
    cy.log('✅ Поле имени найдено (ID и data-cy)');

    // Проверяем поле пароля — оно внутри label, нет name/id → ищем через лейбл
    cy.get('label:contains("Password")')
      .find('input[type="password"]')
      .should('be.visible');
    cy.log('✅ Поле пароля найдено (через лейбл + find)');

    // Проверяем чекбоксы напитков — это ЧЕКБОКСЫ, а не радиокнопки!
    cy.get('input[name="fav_drink"]').should('have.length', 5); // 5 вариантов
    cy.log('✅ Чекбоксы напитков найдены (всего 5)');

    // Проверяем радиокнопки цветов — это именно RADIO
    cy.get('input[name="fav_color"]').should('have.length', 5); // 5 вариантов
    cy.log('✅ Радиокнопки цветов найдены (всего 5)');

    // Проверяем выпадающий список
    cy.get('select#automation').should('be.visible');
    cy.get('select[name="automation"]').should('be.visible');
    cy.log('✅ Выпадающий список найден');

    // Проверяем поле email
    cy.get('input#email').should('be.visible');
    cy.get('input[name="email"]').should('be.visible');
    cy.log('✅ Поле email найдено');

    // Проверяем текстовую область сообщения
    cy.get('textarea#message').should('be.visible');
    cy.get('textarea[name="message"]').should('be.visible');
    cy.log('✅ Текстовая область найдена');

    // Проверяем кнопку отправки — по ID!
    cy.get('#submit-btn').should('be.visible');
    cy.log('✅ Кнопка отправки найдена (по ID)');
  });

  it('Должен заполнить основные поля основной формы', () => {
    cy.log('📝 Тестируем заполнение полей основной формы');

    // Заполняем имя
    cy.get('input#name-input').clear().type('Test User');
    cy.get('input#name-input').should('have.value', 'Test User');
    cy.log('✅ Имя заполнено');

    // Заполняем пароль — через лейбл
    cy.get('label:contains("Password")')
      .find('input[type="password"]')
      .clear()
      .type('test123');
    cy.get('label:contains("Password")')
      .find('input[type="password"]')
      .should('have.value', 'test123');
    cy.log('✅ Пароль заполнен');

    // Выбираем напиток — это checkbox, кликаем по input
    cy.get('input[name="fav_drink"][value="Water"]').click({ force: true });
    cy.get('input[name="fav_drink"][value="Water"]').should('be.checked');
    cy.log('✅ Напиток "Water" выбран');

    // Выбираем цвет — это radio button
    cy.get('input[name="fav_color"][value="Blue"]').click({ force: true });
    cy.get('input[name="fav_color"][value="Blue"]').should('be.checked');
    cy.log('✅ Цвет "Blue" выбран');

    // Заполняем email
    cy.get('input#email').clear().type('test@example.com');
    cy.get('input#email').should('have.value', 'test@example.com');
    cy.log('✅ Email заполнен');

    // Заполняем сообщение
    cy.get('textarea#message').clear().type('Тестовое сообщение');
    cy.get('textarea#message').should('contain.value', 'Тестовое сообщение');
    cy.log('✅ Сообщение заполнено');

    // Проверяем, что кнопка Submit доступна и видима
    cy.get('#submit-btn').should('be.enabled');
    cy.log('✅ Кнопка Submit активна');
  });

  it('Должен отправить форму и сбросить поля', () => {
    cy.log('🚀 Тестируем отправку формы');

    // Заполняем обязательные поля
    cy.get('input#name-input').type('Test User');
    cy.get('input#email').type('test@example.com');
    cy.get('input[name="fav_drink"][value="Coffee"]').click();
    cy.get('input[name="fav_color"][value="Red"]').click();
    cy.get('select[name="automation"]').select('Yes');
    cy.get('textarea#message').type('Тестовое сообщение от Cypress');

    // Отправляем форму
    cy.get('#submit-btn').click();

    // Проверяем, что после отправки поля очистились (логика submitForm() в JS)
    cy.get('input#name-input').should('have.value', '');
    cy.get('input#email').should('have.value', '');
    cy.get('textarea#message').should('have.value', '');
    cy.get('input[name="fav_drink"]:checked').should('not.exist');
    cy.get('input[name="fav_color"]:checked').should('not.exist');
    cy.get('select[name="automation"]').should('have.value', 'default');

    cy.log('✅ Форма успешно отправлена и сброшена');
  });
});