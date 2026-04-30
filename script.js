// 1. Создаем базу курсов (все валюты привязаны к 1 доллару)
const rates = {
    "USD": 1,      // Доллар
    "TJS": 10.7,   // Таджикский сомони
    "UZS": 12500,  // Узбекский сум
    "KZT": 450,    // Казахский тенге
    "KGS": 89.5    // Кыргызский сом
};

// 2. Главная функция, которая срабатывает при нажатии на кнопку
function convert() {
    // Получаем сумму, которую ввел пользователь
    const amount = parseFloat(document.getElementById('amount').value);
    
    // Получаем валюту "ОТКУДА" и "КУДА"
    const from = document.getElementById('fromCurrency').value;
    const to = document.getElementById('toCurrency').value;
    
    // Находим блок, где покажем результат
    const resultDiv = document.getElementById('result');

    // Проверка: если в поле пусто или там 0
    if (!amount || amount <= 0) {
        alert("Пожалуйста, введите сумму больше нуля");
        return;
    }

    // МАГИЯ РАСЧЕТА:
    // Сначала переводим любую валюту в доллары (делим на её курс)
    // А потом из долларов переводим в нужную валюту (умножаем на её курс)
    const result = (amount / rates[from]) * rates[to];

    // Красиво оформляем число (добавляем пробелы и 2 знака после запятой)
    const formattedResult = result.toLocaleString('ru-RU', { 
        maximumFractionDigits: 2, 
        minimumFractionDigits: 2 
    });

    // Выводим итог на экран
    resultDiv.innerText = "Итог: " + formattedResult + " " + to;
}