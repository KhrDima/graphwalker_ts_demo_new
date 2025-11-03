#!/bin/bash

echo "🚀 GraphWalker TypeScript Demo - Запуск всех тестов"
echo "=================================================="

# Проверяем наличие зависимостей
if [ ! -d "node_modules" ]; then
    echo "📦 Установка зависимостей..."
    npm install
fi

echo ""
echo "🔧 Компиляция TypeScript..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Ошибка компиляции TypeScript"
    exit 1
fi

echo ""
echo "🎯 1. Запуск демонстрационного теста (без браузера)..."
echo "======================================================"
npm run demo

if [ $? -ne 0 ]; then
    echo "❌ Ошибка в демонстрационном тесте"
    exit 1
fi

echo ""
echo "🎭 2. Запуск Playwright тестов..."
echo "================================="
npm run test

if [ $? -ne 0 ]; then
    echo "⚠️  Playwright тесты завершились с ошибками (возможно, нет браузеров)"
    echo "💡 Попробуйте: npm run install-browsers"
fi

echo ""
echo "🌲 3. Запуск Cypress тестов..."
echo "=============================="
npm run test:cypress

if [ $? -ne 0 ]; then
    echo "⚠️  Cypress тесты завершились с ошибками"
    echo "💡 Попробуйте: npm run test:cypress:open для интерактивного режима"
fi

echo ""
echo "✅ Все тесты завершены!"
echo "======================"
echo ""
echo "📊 Доступные команды:"
echo "   npm run demo              - Демонстрация без браузера"
echo "   npm run test              - Playwright тесты"
echo "   npm run test:headed       - Playwright с видимым браузером"
echo "   npm run test:cypress      - Cypress тесты"
echo "   npm run test:cypress:open - Cypress интерактивный режим"
echo "   npm run test:all          - Все тесты подряд"

