# Домашнее задание. Коллекции, функции, классы и Three.js

**Выполнила:** Николаева Дарья  
**Группа:** ИУ5-44Б

## Содержание отчёта

1. [Задание](#задание)
2. [Цель](#цель)
3. [Вариант и референсы](#вариант-и-референсы)
4. [Дополнительные задания](#дополнительные-задания)
5. [План](#план)

## Задание

Домашнее задание состоит из двух частей.

**Часть 1. Задачи на JavaScript**

Необходимо реализовать задачи на работу с функциями, массивами, коллекциями, объектами и классами.  
Вариант выбирается по первой букве имени и фамилии.

В работе реализованы функции:

- `sumOfSquares(arr)` — сумма квадратов значений массива;
- `getSumAndMultOfArray(arr)` — сумма и произведение значений массива;
- `canGetArrayFromAnother(sourceArray, targetArray)` — проверка, можно ли получить один массив из другого перестановкой элементов.

Функции выполнены не на абстрактных числах, а на данных из темы сайта.  
В качестве данных используются карточки счётчиков воды: цены, сроки гарантии и назначения счётчиков.

**Часть 2. Three.js / 3D-модель**

Необходимо добавить на сайт работу с 3D-моделью в формате `.glb`.  
Модель отображается на странице через Three.js, её можно рассмотреть в браузере.  
Файл модели хранится в папке проекта и подключается в коде.

## Цель

Закрепить работу с JavaScript и научиться использовать:

- функции;
- массивы;
- объекты;
- классы;
- циклы;
- коллекции данных;
- DOM;
- localStorage;
- Three.js;
- загрузку 3D-моделей формата `.glb`.

## Вариант и референсы

**Тема проекта:** счётчики воды.  

**Вариант по имени:** Дарья → буква **Д**.  
По таблице дополнительного задания для закрепления были выбраны задачи:

- **1.3** — сумма квадратов значений массива;
- **1.4** — сумма и произведение значений массива.

**Вариант по фамилии:** Николаева → буква **Н**.  
По таблице задания 2 уровня была выбрана задача:

- **2.9** — проверка, можно ли получить один массив из другого.

**Референс:** [сайт в тематике продажи и обслуживания счётчиков воды.](https://decast.com/)

## Дополнительные задания

### 1. Динамическое выполнение задач по данным сайта

В домашнем задании функции считаются не по статичным значениям, а по текущим данным карточек сайта.

Карточки загружаются через `MeterStorage.load()`.  
Если пользователь добавлял или удалял карточки, данные берутся из `localStorage`.  
Если сохранённых данных нет, используются исходные mock-данные из `data/meters.js`.

```js
renderTasks() {
  const meters = MeterStorage.load();
  const tasks = buildTasks(meters);

  this.tasksRoot.innerHTML = '';

  tasks.forEach((task) => {
    const taskComponent = new HomeworkTaskComponent(this.tasksRoot);
    taskComponent.render(task);
  });
}
```

Для задания **1.3** из карточек формируется массив цен:

```js
const meterPrices = meters
  .map((meter) => Number(meter.price))
  .filter(Number.isFinite);

const squaresResult = sumOfSquares(meterPrices);
```

Функция `sumOfSquares(arr)` считает сумму квадратов:

```js
export function sumOfSquares(arr) {
  return arr.reduce((sum, value) => sum + value ** 2, 0);
}
```

Для задания **1.4** из карточек формируется массив гарантий:

```js
const warrantyYears = getWarrantyYearsArray(meters);

const sumMultResult = getSumAndMultOfArray(warrantyYears);
```

Функция `getSumAndMultOfArray(arr)` возвращает объект с суммой и произведением:

```js
export function getSumAndMultOfArray(arr) {
  if (arr.length === 0) {
    return { sum: 0, mult: 0 };
  }

  return arr.reduce((result, value) => ({
    sum: result.sum + value,
    mult: result.mult * value
  }), { sum: 0, mult: 1 });
}
```

Для задания **2.9** используются назначения счётчиков:

```js
const purposeArray = meters.map((meter) => meter.purposeLabel);
const rearrangedPurposeArray = purposeArray.slice().reverse();

const compareResult = canGetArrayFromAnother(
  purposeArray,
  rearrangedPurposeArray
);
```

Функция проверяет, можно ли получить один массив из другого перестановкой элементов:

```js
export function canGetArrayFromAnother(sourceArray, targetArray) {
  if (sourceArray.length !== targetArray.length) {
    return false;
  }

  const frequency = {};

  sourceArray.forEach((value) => {
    const key = String(value);
    frequency[key] = (frequency[key] || 0) + 1;
  });

  return targetArray.every((value) => {
    const key = String(value);

    if (!frequency[key]) {
      return false;
    }

    frequency[key] -= 1;
    return true;
  });
}
```

### 2. Использование цикла с постусловием и класса задания

Для выполнения требований домашнего задания использован цикл с постусловием `do...while`.

Срок гарантии в карточках хранится строкой, например:

```js
warranty: '6 лет'
```

Для вычислений из строки сначала достаётся число:

```js
function parseWarrantyYears(warrantyText) {
  const warrantyString = String(warrantyText);
  const match = warrantyString.match(/\d+/);

  return match ? Number(match[0]) : 0;
}
```

Затем через `do...while` формируется массив гарантий:

```js
function getWarrantyYearsArray(meters) {
  const years = [];
  let index = 0;

  if (meters.length === 0) {
    return years;
  }

  do {
    years.push(parseWarrantyYears(meters[index].warranty));
    index += 1;
  } while (index < meters.length);

  return years;
}
```

Также для отображения каждого блока домашнего задания используется класс `WaterMeterTask`.

```js
export class WaterMeterTask {
  constructor(taskNumber, title, description, values, resultHtml, noteHtml) {
    this.taskNumber = taskNumber;
    this.title = title;
    this.description = description;
    this.values = values;
    this.resultHtml = resultHtml;
    this.noteHtml = noteHtml;
  }
}
```

Объекты этого класса создаются в функции `buildTasks(meters)` и затем выводятся на страницу через компонент `HomeworkTaskComponent`.

```js
return [
  new WaterMeterTask(
    '1.3',
    'Сумма квадратов цен',
    'Берём цены всех счётчиков из карточек и считаем сумму квадратов значений массива.',
    renderPills(meterPrices, (value) => `${formatNumber(value)} ₽`),
    `<strong>${formatNumber(squaresResult)}</strong>`,
    `<code>sumOfSquares([${meterPrices.join(', ')}])</code>`
  )
];
```

### 3. Подключение и отображение 3D-модели

Вторая часть домашнего задания связана с подключением 3D-модели формата `.glb`.

Модель хранится в папке проекта:

```text
models/
└── model.glb
```

Для работы с 3D используется Three.js.  
На странице создаётся сцена, камера и рендерер:

```js
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  45,
  container.clientWidth / container.clientHeight,
  0.1,
  100
);

camera.position.set(0, 1.5, 4);

const renderer = new THREE.WebGLRenderer({
  antialias: true,
  alpha: true
});

renderer.setSize(container.clientWidth, container.clientHeight);
container.appendChild(renderer.domElement);
```

Для загрузки `.glb` используется `GLTFLoader`:

```js
const loader = new GLTFLoader();

loader.load(
  './models/model.glb',
  function (gltf) {
    const model = gltf.scene;

    model.scale.set(1.4, 1.4, 1.4);
    scene.add(model);
  },
  undefined,
  function (error) {
    console.error('Ошибка загрузки модели:', error);
  }
);
```

Для ручного вращения модели используется `OrbitControls`:

```js
const controls = new OrbitControls(camera, renderer.domElement);

controls.enableDamping = true;
controls.enableZoom = true;
controls.autoRotate = false;
```

Отрисовка сцены выполняется в цикле `animate()`:

```js
function animate() {
  requestAnimationFrame(animate);

  controls.update();
  renderer.render(scene, camera);
}

animate();
```

Таким образом, 3D-модель отображается на странице сайта и может вращаться пользователем вручную.

## План

1. Создание структуры проекта.
2. Подготовка mock-данных по теме сайта.
3. Реализация главной страницы с карточками счётчиков.
4. Добавление страницы домашнего задания.
5. Реализация функций по вариантам:
   - `sumOfSquares(arr)`;
   - `getSumAndMultOfArray(arr)`;
   - `canGetArrayFromAnother(sourceArray, targetArray)`.
6. Привязка функций к данным карточек сайта.
7. Использование класса `WaterMeterTask` для блоков заданий.
8. Добавление цикла `do...while` для обработки массива гарантий.
9. Подключение 3D-модели `.glb`.
10. Настройка Three.js, `GLTFLoader` и `OrbitControls`.
11. Проверка работы через локальный сервер / Live Server.
