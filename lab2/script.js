window.onload = function () {

  let a = '';
  let b = '';            
  let expressionResult = '';
  let selectedOperation = null;

  const outputElement = document.getElementById('result');
  const exprElement   = document.getElementById('expr'); 

  // обновляет экран калькулятора
  function updateDisplay(value, expression) {
    outputElement.innerHTML = value;
    if (expression !== undefined) {
      exprElement.innerHTML = expression;
    }
  }

  // полный сброс всех переменных и экрана
  function resetAll() {
    a = '';
    b = '';
    expressionResult = '';
    selectedOperation = null;
    exprElement.innerHTML  = '';
    outputElement.innerHTML = '0';
  }

  // находим все кнопки с id начинающимся на 'btn_digit_'
  const digitButtons = document.querySelectorAll('[id^="btn_digit_"]');

  // формирует число из последовательно нажатых цифр
  function onDigitButtonClicked(digit) {
    if (selectedOperation === null) {
      // вводим первое число 'a'
      if (a.length >= 12) return;
      if (digit === '.' && a.includes('.')) return;      // не две точки
      if (digit === '.' && a === '') a = '0';            // «.» → «0.»
      a += digit;
      updateDisplay(a);
    } else {
      // вводим второе число 'b'
      if (b.length >= 12) return;
      if (digit === '.' && b.includes('.')) return;
      if (digit === '.' && b === '') b = '0';
      b += digit;
      updateDisplay(b);
    }
  }

  // вешаем обработчик на каждую цифровую кнопку
  digitButtons.forEach(function (button) {
    button.onclick = function () {
      onDigitButtonClicked(button.innerHTML);
    };
  });

  // три нуля сразу
  document.getElementById('btn_000').onclick = function () {
    onDigitButtonClicked('0');
    onDigitButtonClicked('0');
    onDigitButtonClicked('0');
  };


  // лбщая функция выбора операции
  function selectOperation(op) {
    if (a === '') return; // нельзя выбрать операцию без первого числа
    selectedOperation = op;
    exprElement.innerHTML = a + ' ' + op; // показываем в строке выражения
  }

  document.getElementById('btn_op_div').onclick   = function () { selectOperation('÷'); };
  document.getElementById('btn_op_mult').onclick  = function () { selectOperation('×'); };
  document.getElementById('btn_op_minus').onclick = function () { selectOperation('−'); };
  document.getElementById('btn_op_plus').onclick  = function () { selectOperation('+'); };

  // равно
  document.getElementById('btn_op_equal').onclick = function () {
    if (a === '' || b === '' || !selectedOperation) return;

    const numA = parseFloat(a);
    const numB = parseFloat(b);

    // switch выбирает нужную ветку по значению selectedOperation
    switch (selectedOperation) {
      case '+': expressionResult = numA + numB; break;
      case '−': expressionResult = numA - numB; break;
      case '×': expressionResult = numA * numB; break;
      case '÷':
        if (numB === 0) {
          updateDisplay('Ошибка', a + ' ÷ 0');
          a = ''; b = ''; selectedOperation = null;
          return;
        }
        expressionResult = numA / numB;
        break;
      default: break;
    }

    // показываем полное выражение и результат
    exprElement.innerHTML = a + ' ' + selectedOperation + ' ' + b + ' =';

    // убираем плавающую погрешность (0.1+0.2 = 0.30000...4 → 0.3)
    expressionResult = parseFloat(expressionResult.toFixed(10));

    // результат становится новым первым числом для след операций
    a = expressionResult.toString();
    b = '';
    selectedOperation = null;
    updateDisplay(a);
  };

  // стирание последнего символа
  document.getElementById('btn_op_clear').onclick = function () {
    if (selectedOperation === null) {
      // slice(0, -1) возвращает строку без последнего символа
      a = a.slice(0, -1);
      updateDisplay(a === '' ? '0' : a);
    } else {
      b = b.slice(0, -1);
      updateDisplay(b === '' ? '0' : b);
    }
  };

  // полное удаление
  document.getElementById('btn_op_allclear').onclick = function () {
    resetAll();
  };

  // сиена знака
  document.getElementById('btn_op_sign').onclick = function () {
    if (selectedOperation === null && a !== '') {
      // умножаем на -1 чтобы сменить знак
      a = (parseFloat(a) * -1).toString();
      updateDisplay(a);
    } else if (selectedOperation !== null && b !== '') {
      b = (parseFloat(b) * -1).toString();
      updateDisplay(b);
    }
  };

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

  // корень квадратный
  document.getElementById('btn_op_sqrt').onclick = function () {
    const current = selectedOperation === null ? a : b;
    if (current === '') return;

    const num = parseFloat(current);
    if (num < 0) {
      updateDisplay('Ошибка', '√(' + num + ')');
      return;
    }

    // Math.sqrt() встроенная функция для корня
    const sqrtResult = parseFloat(Math.sqrt(num).toFixed(10));
    exprElement.innerHTML = '√(' + num + ') =';

    if (selectedOperation === null) {
      a = sqrtResult.toString();
      updateDisplay(a);
    } else {
      b = sqrtResult.toString();
      updateDisplay(b);
    }
  };

  // возведение в квадрат
  document.getElementById('btn_op_square').onclick = function () {
    const current = selectedOperation === null ? a : b;
    if (current === '') return;

    const num = parseFloat(current);
    // число умноженное само на себя = квадрат
    const squareResult = parseFloat((num * num).toFixed(10));
    exprElement.innerHTML = '(' + num + ')² =';

    if (selectedOperation === null) {
      a = squareResult.toString();
      updateDisplay(a);
    } else {
      b = squareResult.toString();
      updateDisplay(b);
    }
  };

  // факториал 
  function factorial(n) {
    if (n < 0 || !Number.isInteger(n)) return null; // только неотрицательные целые
    if (n === 0 || n === 1) return 1;
    if (n > 170) return Infinity; // Number не вмещает больше 170
    let result = 1;
    for (let i = 2; i <= n; i++) {
      result *= i;
    }
    return result;
  }

  document.getElementById('btn_op_factorial').onclick = function () {
    const current = selectedOperation === null ? a : b;
    if (current === '') return;

    const num = parseFloat(current);
    const factResult = factorial(num);

    if (factResult === null) {
      updateDisplay('Ошибка', num + '! — недопустимо');
      return;
    }

    exprElement.innerHTML = num + '! =';

    if (selectedOperation === null) {
      a = factResult.toString();
      updateDisplay(a);
    } else {
      b = factResult.toString();
      updateDisplay(b);
    }
  };

// формула: кубометры = литры / 1000
document.getElementById('btn_water_economy').onclick = function () {

  // берём текущее число с экрана
  const current = selectedOperation === null ? a : b;
  const litres = parseFloat(current); // строку в число

  // если ничего не введено или введена чепуха
  if (isNaN(litres) || litres < 0) {
    updateDisplay('Ошибка', 'Введите литры');
    return;
  }

  // считаем
  const cubicMetres = parseFloat((litres / 1000).toFixed(4));

  // показываем результат
  exprElement.innerHTML = litres + ' л =';
  updateDisplay(cubicMetres + ' м³');

  // сохраняем результат как новое число для дальнейших расчётов
  a = cubicMetres.toString();
  b = '';
  selectedOperation = null;
};

}; 
