import { HeaderComponent } from '../../components/header/index.js';
import { FooterComponent } from '../../components/footer/index.js';
import { HomeworkTaskComponent } from '../../components/homework-task/index.js';
import { MainPage } from '../main/index.js';
import { MeterStorage } from '../../data/storage.js';
import { escapeHtml, formatNumber } from '../../data/helpers.js';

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

export function sumOfSquares(arr) {
  return arr.reduce((sum, value) => sum + value ** 2, 0);
}

export function getSumAndMultOfArray(arr) {
  if (arr.length === 0) {
    return { sum: 0, mult: 0 };
  }

  return arr.reduce((result, value) => ({
    sum: result.sum + value,
    mult: result.mult * value
  }), { sum: 0, mult: 1 });
}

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

function parseWarrantyYears(warrantyText) {
  const warrantyString = String(warrantyText);
  const match = warrantyString.match(/\d+/);
  return match ? Number(match[0]) : 0;
}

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

function renderPills(values, formatter) {
  if (values.length === 0) {
    return '<span class="array-empty">нет данных</span>';
  }

  return values.map((value) => `<span class="array-pill">${escapeHtml(formatter(value))}</span>`).join('');
}

function buildTasks(meters) {
  const waterCatalogObject = {
    account: 'water_meters_catalog',
    count: meters.length,
    updatedFrom: 'Главная страница'
  };

  const meterPrices = meters
    .map((meter) => Number(meter.price))
    .filter(Number.isFinite);

  const warrantyYears = getWarrantyYearsArray(meters);

  const purposeArray = meters.map((meter) => meter.purposeLabel);
  const rearrangedPurposeArray = purposeArray.slice().reverse();

  const squaresResult = sumOfSquares(meterPrices);
  const sumMultResult = getSumAndMultOfArray(warrantyYears);
  const compareResult = canGetArrayFromAnother(purposeArray, rearrangedPurposeArray);

  return [
    new WaterMeterTask(
      '1.3',
      'Сумма квадратов цен',
      'Берём цены всех счётчиков из карточек и считаем сумму квадратов значений массива.',
      renderPills(meterPrices, (value) => `${formatNumber(value)} ₽`),
      `<strong>${formatNumber(squaresResult)}</strong>`,
      `<code>sumOfSquares([${meterPrices.join(', ')}])</code>`
    ),
    new WaterMeterTask(
      '1.4',
      'Сумма и произведение гарантий',
      'Берём сроки гарантии всех счётчиков в годах и определяем сумму и произведение значений массива.',
      renderPills(warrantyYears, (value) => `${value} лет`),
      `<span>Сумма: <strong>${formatNumber(sumMultResult.sum)}</strong></span><span>Произведение: <strong>${formatNumber(sumMultResult.mult)}</strong></span>`,
      `<code>getSumAndMultOfArray([${warrantyYears.join(', ')}])</code>`
    ),
    new WaterMeterTask(
      '2.9',
      'Проверка перестановки массива',
      'Проверяем, можно ли получить один массив назначений счётчиков из другого каким-либо способом.',
      `
        <div class="array-line"><span>Массив 1:</span>${renderPills(purposeArray, (value) => value)}</div>
        <div class="array-line"><span>Массив 2:</span>${renderPills(rearrangedPurposeArray, (value) => value)}</div>
      `,
      `<strong>${compareResult ? 'true' : 'false'}</strong>`,
      `<code>canGetArrayFromAnother(purposeArray, rearrangedPurposeArray)</code><span class="hidden-info">${escapeHtml(waterCatalogObject.account)}: ${waterCatalogObject.count}</span>`
    )
  ];
}

export class HomeworkPage {
  constructor(parent) {
    this.parent = parent;
  }

  get tasksRoot() {
    return document.getElementById('homework-root');
  }

  getHTML() {
    return `
      <div>
        <div id="app-header"></div>

        <main class="page homework-page">
          <section class="catalog-section">
            <div class="container">
              <div class="section-header homework-title-row">
                <div>
                  <p class="eyebrow">Домашнее задание</p>
                  <h2>Работа с коллекциями, функциями и классами</h2>
                </div>
              </div>

              <div class="homework-stack" id="homework-root"></div>
            </div>
          </section>
        </main>

        <div id="app-footer"></div>
      </div>
    `;
  }

  openMainPage() {
    const mainPage = new MainPage(this.parent);
    mainPage.render();
  }

  openHomeworkPage() {
    const homeworkPage = new HomeworkPage(this.parent);
    homeworkPage.render();
  }


  renderTasks() {
    const meters = MeterStorage.load();
    const tasks = buildTasks(meters);

    this.tasksRoot.innerHTML = '';
    tasks.forEach((task) => {
      const taskComponent = new HomeworkTaskComponent(this.tasksRoot);
      taskComponent.render(task);
    });
  }

  render() {
    this.parent.innerHTML = '';
    this.parent.insertAdjacentHTML('beforeend', this.getHTML());

    const header = new HeaderComponent(document.getElementById('app-header'));
    header.render('homework', this.openMainPage.bind(this), this.openHomeworkPage.bind(this));

    this.renderTasks();

    const footer = new FooterComponent(document.getElementById('app-footer'));
    footer.render();
  }
}
