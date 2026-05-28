const display = document.getElementById('display');
const historyDiv = document.getElementById('history');

// Функция для добавления значения в поле ввода
function appendToDisplay(value) {
    display.value += value;
}

// Функция для вычисления результата
function calculate() {
    try {
        // Получаем выражение из поля ввода
        const expression = display.value;
        
        // Проверяем, что выражение не пустое
        if (!expression) {
            return;
        }
        
        // Вычисляем результат с помощью eval (в реальном проекте лучше использовать парсер)
        const result = eval(expression);
        
        // Добавляем запись в историю
        addToHistory(`${expression} = ${result}`);
        
        // Показываем результат в поле ввода
        display.value = result;
        
    } catch (error) {
        // Обрабатываем ошибки вычислений
        display.value = 'Ошибка';
        setTimeout(() => {
            display.value = '';
        }, 1500);
    }
}

// Отдельная функция для добавления в историю
function addToHistory(entry) {
    const historyEntry = document.createElement('p');
    historyEntry.textContent = entry;
    historyDiv.appendChild(historyEntry);
}