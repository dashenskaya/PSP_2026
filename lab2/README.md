# ЛР 2. Calculator. JavaScript

**Выполнила:** Николаева Дарья  
**Группа:** ИУ5-44Б

## Содержание отчёта

1. [Задание](#задание)
2. [Цель](#цель)
3. [Вариант и референсы](#вариант-и-референсы)
4. [Дополнительные задания](#дополнительные-задания)
5. [План](#план)

## Задание

Реализовать простой калькулятор на HTML, CSS и JavaScript.  
Необходимо запрограммировать кнопки калькулятора, вывод результата на экран и добавить дополнительные функции.

## Цель

Познакомиться с инструментами создания пользовательских интерфейсов web-сайтов: **HTML**, **CSS**, **JavaScript**.

## Вариант и референсы

**Тема:** счётчики воды.  
**Референс:** [сайт в тематике продажи и обслуживания счётчиков воды.](https://decast.com/)

В работе реализована страница сайта с шапкой, блоком «О нас», отдельной страницей калькулятора и кнопками для вычислений.

## Дополнительные задания

### 1. Смена знака

Кнопка `±` меняет знак текущего числа. Для этого число умножается на `-1`.

```js
// смена знака
document.getElementById('btn_op_sign').onclick = function () {
  if (selectedOperation === null && a !== '') {
    a = (parseFloat(a) * -1).toString();
    updateDisplay(a);
  } else if (selectedOperation !== null && b !== '') {
    b = (parseFloat(b) * -1).toString();
    updateDisplay(b);
  }
};
```

### 2. Вычисление процента

Кнопка `%` делит текущее число на `100`.

```js
// процент 
document.getElementById('btn_op_percent').onclick = function () {
  if (selectedOperation === null && a !== '') {
    a = (parseFloat(a) / 100).toString();
    updateDisplay(a);
  } else if (selectedOperation !== null && b !== '') {
    b = (parseFloat(b) / 100).toString();
    updateDisplay(b);
  }
};
```

### 3. Индивидуальная операция

Добавлена кнопка `💧`, которая переводит литры в кубометры.  
Формула: `1 м³ = 1000 л`, поэтому введённое число делится на `1000`.

```js
// формула: кубометры = литры / 1000
document.getElementById('btn_water_economy').onclick = function () {
  const current = selectedOperation === null ? a : b;
  const litres = parseFloat(current);

  if (isNaN(litres) || litres < 0) {
    updateDisplay('Ошибка', 'Введите литры');
    return;
  }

  const cubicMetres = parseFloat((litres / 1000).toFixed(4));

  exprElement.innerHTML = litres + ' л =';
  updateDisplay(cubicMetres + ' м³');

  a = cubicMetres.toString();
  b = '';
  selectedOperation = null;
};
```

## План

1. Создание HTML-страницы калькулятора
2. Подключение CSS-стилей
3. Подключение JavaScript-файла
4. Получение элементов страницы через `document.getElementById`
5. Программирование кнопок калькулятора
6. Добавление дополнительных операций
7. Проверка работы калькулятора через Live Server
