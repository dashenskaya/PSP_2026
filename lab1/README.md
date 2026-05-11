# ЛР 1. Calculator. HTML/CSS

**Выполнила:** Николаева Дарья  
**Группа:** ИУ5-44Б  
**Тема:** Счётчики воды

## Содержание отчёта

1. [Задание](#задание)
2. [Цель работы](#цель-работы)
3. [Вариант и референсы](#вариант-и-референсы)
4. [План работы](#план-работы)
5. [Дополнительные задания](#дополнительные-задания)

## Задание

Необходимо сверстать страницу с простым калькулятором, используя **HTML** и **CSS**.

В работе должны быть реализованы:

- HTML-разметка страницы;
- подключение отдельного CSS-файла;
- стилизация калькулятора;
- оформление кнопок и поля вывода результата;
- выполнение дополнительных заданий по варианту.

## Цель работы

Цель данной лабораторной работы — знакомство с инструментами построения пользовательских интерфейсов web-сайтов: **HTML** и **CSS**.

## Вариант и референсы

**Вариант:** калькулятор в стилистике сайта про счётчики воды.

В качестве оформления была выбрана светлая палитра с голубыми и зелёными акцентами. Страница содержит шапку сайта, навигацию, страницу калькулятора и блок «О нас».
**Референс:** [сайт в тематике продажи и обслуживания счётчиков воды.](https://decast.com/)

## План работы

1. Создание HTML-структуры страницы.
2. Создание страницы калькулятора.
3. Подключение файла `style.css`.
4. Стилизация шапки сайта.
5. Стилизация калькулятора.
6. Выполнение дополнительных заданий.

## Дополнительные задания

### 1. Изменение цветовой палитры калькулятора

Стандартная оранжево-серая палитра была заменена на цвета в стиле сайта про счётчики воды: голубой, белый и зелёный.

```css
.calc-display {
  background: #1e9ad6;
  border-radius: 4px;
  padding: 14px 20px 13px;
  min-height: 82px;
}

.btn.op {
  background: #e5f5fb;
  color: #1780b8;
  border-color: #b8dff2;
}

.btn.eq {
  grid-column: span 2;
  background: #2bc48a;
  color: #fff;
  border-color: #2bc48a;
}
```

### 2. Квадратные кнопки и скруглённое окно вывода

Кнопки калькулятора сделаны не круглыми, а квадратными со скруглением. Окно вывода результата также имеет скруглённые края.

```css
.btn {
  min-height: 56px;
  border-radius: 4px;
  border: 1px solid #e0e0e0;
  font-family: 'PT Sans Narrow', Arial, sans-serif;
  font-size: 20px;
  font-weight: 700;
  background: #ffffff;
  color: #3d3d3d;
  cursor: pointer;
}

.calc-display {
  border-radius: 4px;
  min-height: 82px;
}
```

### 3. Сворачивающийся и разворачивающийся блок «О нас»

На сайте добавлен блок «О нас», который открывается через чекбокс. В нём указаны ФИО, группа, email и адрес.

```html
<input type="checkbox" id="about-toggle" class="about-toggle">
<label for="about-toggle" class="about-overlay"></label>

<div class="about-panel">
  <label for="about-toggle" class="about-close">✕</label>
  <div class="about-panel-inner">
    <h2>О нас</h2>

    <div class="about-rows">
      <div class="about-row">
        <label class="about-row-label">ФИО</label>
        <p>Николаева Дарья</p>
      </div>

      <div class="about-row">
        <label class="about-row-label">Группа</label>
        <p>ИУ5-44Б</p>
      </div>
    </div>
  </div>
</div>
```

```css
.about-toggle {
  display: none;
}

.about-panel {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: #1e9ad6;
  transform: translateY(-105%);
  transition: transform 0.38s cubic-bezier(0.4, 0, 0.2, 1);
}

.about-toggle:checked ~ .about-panel {
  transform: translateY(0);
}
```
