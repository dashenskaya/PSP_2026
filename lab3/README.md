# ЛР 3. Простое веб-приложение. Верстка

**Выполнила:** Николаева Дарья  
**Группа:** ИУ5-44Б  
**Тема:** Счётчики воды

## Содержание отчёта

- [Задание](#задание)
- [Цель лабораторной работы](#цель-лабораторной-работы)
- [Вариант и референсы](#вариант-и-референсы)
- [Структура проекта](#структура-проекта)
- [Основная реализация](#основная-реализация)
- [Дополнительное задание на защите](#дополнительное-задание-на-защите)
  - [Доп. вопрос 1. Хранение корзины в localStorage](#доп-вопрос-1-хранение-корзины-в-localstorage)
  - [Доп. вопрос 2. Добавление и удаление товара на странице подробнее](#доп-вопрос-2-добавление-и-удаление-товара-на-странице-подробнее)
  - [Доп. вопрос 3. Вывод итоговой суммы корзины на главной странице](#доп-вопрос-3-вывод-итоговой-суммы-корзины-на-главной-странице)
- [Запуск проекта](#запуск-проекта)

---

## Задание

Создать простое веб-приложение на JavaScript по структуре из методических указаний к лабораторной работе 3.

В приложении необходимо:

- создать главную страницу;
- подключить Bootstrap через npm;
- разделить проект на страницы и компоненты;
- вывести список карточек по выбранной теме;
- реализовать переход с главной страницы на страницу подробной информации;
- добавить кнопку возврата на главную страницу;
- использовать JavaScript для генерации HTML-разметки;
- добавить обработчики событий через `addEventListener`.

Дополнительно реализовано задание на защите: **корзина товаров**.

---

## Цель лабораторной работы

Цель лабораторной работы — познакомиться с Node.js, npm, подключением внешних библиотек, модульной структурой JavaScript-проекта, созданием HTML-разметки через JS и разделением приложения на страницы и компоненты.

В ходе работы были использованы:

- `Node.js`;
- `npm`;
- `Bootstrap`;
- `JavaScript modules`;
- `DOM API`;
- `insertAdjacentHTML`;
- `addEventListener`;
- `localStorage`;
- mock-данные.

---

## Вариант и референсы

**Тема проекта:** каталог счётчиков воды.

**Референс:** [сайт в тематике продажи и обслуживания счётчиков воды.](https://decast.com/)

Также использовалась структура проекта из методических указаний:

```text
├── node_modules/
├── .gitignore
├── package-lock.json
├── package.json
├── pages/
│   ├── main/
│   │   └── index.js
│   └── product/
│       └── index.js
├── components/
│   ├── product-card/
│   │   └── index.js
│   ├── product/
│   │   └── index.js
│   └── back-button/
│       └── index.js
├── index.html
└── main.js
```

В моей реализации структура расширена дополнительными компонентами и папкой `data`, так как данные используются не только на главной странице, но и на странице подробнее, а также в дополнительном задании с корзиной.

---

## Структура проекта

```text
project/
├── node_modules/
├── .gitignore
├── package-lock.json
├── package.json
├── index.html
├── main.js
├── data/
│   ├── helpers.js
│   ├── meters.js
│   └── storage.js
├── pages/
│   ├── main/
│   │   └── index.js
│   └── product/
│       └── index.js
├── components/
│   ├── back-button/
│   │   └── index.js
│   ├── filters/
│   │   └── index.js
│   ├── footer/
│   │   └── index.js
│   ├── header/
│   │   └── index.js
│   ├── product/
│   │   └── index.js
│   └── product-card/
│       └── index.js
└── styles/
    └── style.css
```

Назначение основных папок:

- `pages` — страницы приложения;
- `components` — отдельные переиспользуемые блоки интерфейса;
- `data` — mock-данные, работа с хранилищем и вспомогательные функции;
- `styles` — стили проекта.

---

## Основная реализация

Главный файл `index.html` содержит корневой элемент:

```html
<div id="root"></div>
```

Весь интерфейс приложения рендерится через JavaScript.

Файл `main.js` запускает главную страницу:

```js
import { MainPage } from './pages/main/index.js';

const root = document.getElementById('root');
const mainPage = new MainPage(root);
mainPage.render();
```

Главная страница реализована классом `MainPage`:

```js
export class MainPage {
  constructor(parent) {
    this.parent = parent;
    this.meters = MeterStorage.load();
  }

  render() {
    this.parent.innerHTML = '';
    this.parent.insertAdjacentHTML('beforeend', this.getHTML());

    const header = new HeaderComponent(document.getElementById('app-header'));
    header.render('home', this.openMainPage.bind(this));

    const filters = new FiltersComponent(document.getElementById('filters-root'));
    filters.render();

    const footer = new FooterComponent(document.getElementById('app-footer'));
    footer.render();

    this.addListeners();
    this.renderCards();
  }
}
```

Карточки счётчиков создаются из mock-данных. Исходные данные находятся в файле `data/meters.js`:

```js
export const waterMeters = [
  {
    id: 1,
    title: 'AquaPulse 15-H',
    category: 'hot',
    categoryLabel: 'Горячая вода',
    purpose: 'home',
    purposeLabel: 'Бытовой',
    price: 1890,
    diameter: 'DN 15',
    flowRate: '1,5 м³/ч',
    accuracy: 'Класс B',
    warranty: '6 лет',
    shortDescription: 'Компактный квартирный счётчик для горячей воды.',
    features: [
      'Работа с горячей водой',
      'Межповерочный интервал 6 лет',
      'Механический индикатор'
    ]
  }
];
```

Карточка выводится компонентом `ProductCardComponent`:

```js
productCard.render(meter, this.clickCard.bind(this));
```

При нажатии на кнопку `Подробнее` открывается страница товара:

```js
clickCard(event) {
  const cardId = event.target.dataset.id;
  const productPage = new ProductPage(this.parent, cardId);
  productPage.render();
}
```

Страница подробнее получает `id` выбранной карточки и ищет её через `MeterStorage.getById()`:

```js
getData() {
  return MeterStorage.getById(this.id);
}
```

---

## Дополнительное задание на защите

Для дополнительного задания была реализована **корзина товаров**.

Логика доп. задания:

- на странице подробнее есть кнопка `+ В корзину`;
- после добавления товара появляется кнопка `− Убрать`;
- товар можно добавить несколько раз;
- товар можно удалить из корзины;
- на главной странице отображается итоговая сумма корзины;
- корзина сохраняется в `localStorage`.

---

### Доп. вопрос 1. Хранение корзины в localStorage

Для хранения корзины в файле `data/storage.js` был добавлен класс `CartStorage`.

Корзина хранится как объект:

```js
{
  "1": 2,
  "3": 1
}
```

Это значит, что товар с `id = 1` добавлен 2 раза, а товар с `id = 3` добавлен 1 раз.

Фрагмент реализации:

```js
const CART_KEY = 'lab3_water_meters_cart_items';

export class CartStorage {
  static load() {
    const savedCart = localStorage.getItem(CART_KEY);

    if (!savedCart) {
      return {};
    }

    try {
      const parsedCart = JSON.parse(savedCart);
      return parsedCart && typeof parsedCart === 'object' && !Array.isArray(parsedCart)
        ? parsedCart
        : {};
    } catch (error) {
      return {};
    }
  }

  static save(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }
}
```

Здесь `localStorage.getItem()` получает сохранённую корзину, а `localStorage.setItem()` сохраняет её обратно. Так как `localStorage` хранит только строки, объект корзины преобразуется через `JSON.stringify()` и `JSON.parse()`.

---

### Доп. вопрос 2. Добавление и удаление товара на странице подробнее

На странице подробнее в компоненте `components/product/index.js` были добавлены две кнопки:

```html
<button class="primary-btn add-cart-btn" id="add-to-cart-${safeId}" type="button">
  + В корзину
</button>
<button class="danger-btn remove-cart-btn" id="remove-from-cart-${safeId}" type="button" ${safeQuantity > 0 ? '' : 'hidden'}>
  − Убрать
</button>
```

Кнопка `− Убрать` отображается только тогда, когда товар уже есть в корзине:

```js
${safeQuantity > 0 ? '' : 'hidden'}
```

На странице `pages/product/index.js` реализованы методы добавления и удаления товара:

```js
addToCart() {
  const meter = this.getData();
  if (!meter) {
    return;
  }

  CartStorage.add(meter.id);
  this.updateCartControls();
}

removeFromCart() {
  const meter = this.getData();
  if (!meter) {
    return;
  }

  CartStorage.remove(meter.id);
  this.updateCartControls();
}
```

Метод `CartStorage.add()` увеличивает количество товара в корзине:

```js
static add(id) {
  const cart = CartStorage.load();
  const key = String(id);

  cart[key] = CartStorage.getQuantity(id) + 1;
  CartStorage.save(cart);

  return cart[key];
}
```

Метод `CartStorage.remove()` уменьшает количество товара. Если количество становится равно нулю, товар удаляется из объекта корзины:

```js
static remove(id) {
  const cart = CartStorage.load();
  const key = String(id);
  const quantity = CartStorage.getQuantity(id);

  if (quantity <= 1) {
    delete cart[key];
  } else {
    cart[key] = quantity - 1;
  }

  CartStorage.save(cart);
  return CartStorage.getQuantity(id);
}
```

После добавления или удаления вызывается `updateCartControls()`, чтобы обновить отображение кнопки удаления и текста с количеством товара:

```js
updateCartControls() {
  const meter = this.getData();
  if (!meter) {
    return;
  }

  const safeId = Number(meter.id);
  const quantity = CartStorage.getQuantity(safeId);
  const removeButton = document.getElementById(`remove-from-cart-${safeId}`);
  const feedback = document.getElementById(`cart-feedback-${safeId}`);

  if (removeButton) {
    removeButton.hidden = quantity === 0;
  }

  if (feedback) {
    feedback.textContent = quantity > 0
      ? `В корзине: ${quantity} шт. Общая сумма: ${formatNumber(CartStorage.getTotal())} ₽`
      : '';
  }
}
```

---

### Доп. вопрос 3. Вывод итоговой суммы корзины на главной странице

На главной странице рядом с кнопкой `Сбросить список` был добавлен блок итоговой суммы:

```html
<span class="cart-total" id="cart-total">Корзина: 0 ₽</span>
```

Метод `CartStorage.getTotal()` считает общую сумму корзины:

```js
static getTotal() {
  const cart = CartStorage.load();
  const meters = MeterStorage.load();

  return Object.entries(cart).reduce((total, [id, quantity]) => {
    const meter = meters.find((item) => Number(item.id) === Number(id));
    if (!meter) {
      return total;
    }

    return total + Number(meter.price || 0) * Number(quantity || 0);
  }, 0);
}
```

Расчёт выполняется по формуле:

```text
общая сумма = цена товара × количество товара
```

На главной странице сумма выводится методом `renderCartTotal()`:

```js
renderCartTotal() {
  const cartTotal = document.getElementById('cart-total');
  if (cartTotal) {
    cartTotal.textContent = 'Корзина: ' + formatNumber(CartStorage.getTotal()) + ' ₽';
  }
}
```

Метод вызывается при рендере карточек:

```js
renderCards() {
  const filteredMeters = this.getFilteredMeters();
  this.cardsRoot.innerHTML = '';

  filteredMeters.forEach((meter) => {
    const productCard = new ProductCardComponent(this.cardsRoot);
    productCard.render(meter, this.clickCard.bind(this));
  });

  document.getElementById('cards-count').textContent = `Показано счётчиков: ${filteredMeters.length} из ${this.meters.length}`;
  document.getElementById('empty-state').hidden = filteredMeters.length !== 0;
  this.updateDeleteButtonState();
  this.renderCartTotal();
}
```

---

## Запуск проекта

1. Открыть папку проекта в VS Code.
2. Установить зависимости:

```bash
npm install
```

Если PowerShell блокирует запуск `npm`, использовать:

```bash
npm.cmd install
```

3. Открыть файл `index.html`.
4. Нажать `Go Live`.

Проект запускается через Live Server.
