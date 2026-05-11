import { HeaderComponent } from '../../components/header/index.js';
import { FooterComponent } from '../../components/footer/index.js';
import { FiltersComponent } from '../../components/filters/index.js';
import { ProductCardComponent } from '../../components/product-card/index.js';
import { ProductPage } from '../product/index.js';
import { HomeworkPage } from '../homework/index.js';
import { waterMeters } from '../../data/meters.js';
import { MeterStorage, CartStorage } from '../../data/storage.js';
import { formatNumber } from '../../data/helpers.js';

export class MainPage {
  constructor(parent) {
    this.parent = parent;
    this.meters = MeterStorage.load();
  }

  get cardsRoot() {
    return document.getElementById('cards-root');
  }

  getHTML() {
    return `
      <div>
        <div id="app-header"></div>

        <main class="page">
          <section class="catalog-section" id="catalog">
            <div class="container">
              <div class="section-header">
                <div>
                  <p class="eyebrow">Ассортимент</p>
                  <h2>Карточки счётчиков</h2>
                </div>
                <div class="catalog-actions">
                  <button class="primary-btn" id="add-card-btn" type="button">+ Добавить карточку</button>
                  <button class="danger-btn" id="delete-last-added-btn" type="button">Удалить</button>
                </div>
              </div>

              <div id="filters-root"></div>

              <div class="catalog-info">
                <span id="cards-count"></span>
                <div class="catalog-side-info">
                  <span class="cart-total" id="cart-total">Корзина: 0 ₽</span>
                  <button class="reset-btn" id="reset-data-btn" type="button">↻ Сбросить список</button>
                </div>
              </div>

              <div class="cards-list" id="cards-root"></div>
              <p class="empty-state" id="empty-state" hidden>По выбранным фильтрам карточки не найдены.</p>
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


  clickCard(event) {
    const cardId = event.target.dataset.id;
    const productPage = new ProductPage(this.parent, cardId);
    productPage.render();
  }

  getFilteredMeters() {
    const searchValue = document.getElementById('search-input').value.trim().toLowerCase();
    const categoryValue = document.getElementById('category-filter').value;
    const purposeValue = document.getElementById('purpose-filter').value;

    return this.meters.filter((meter) => {
      const matchesSearch = meter.title.toLowerCase().includes(searchValue) ||
        meter.shortDescription.toLowerCase().includes(searchValue);
      const matchesCategory = categoryValue === 'all' || meter.category === categoryValue;
      const matchesPurpose = purposeValue === 'all' || meter.purpose === purposeValue;

      return matchesSearch && matchesCategory && matchesPurpose;
    });
  }

  updateDeleteButtonState() {
    const deleteLastAddedButton = document.getElementById('delete-last-added-btn');
    deleteLastAddedButton.disabled = this.meters.length === 0;
    deleteLastAddedButton.textContent = 'Удалить';
  }

  renderCartTotal() {
    const cartTotal = document.getElementById('cart-total');
    if (cartTotal) {
      cartTotal.textContent = 'Корзина: ' + formatNumber(CartStorage.getTotal()) + ' ₽';
    }
  }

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

  saveAndRender() {
    MeterStorage.save(this.meters);
    this.renderCards();
  }

  addCard() {
    const sourceCard = waterMeters[0] || this.meters[0];
    const maxId = this.meters.reduce((maxValue, meter) => Math.max(maxValue, Number(meter.id)), 0);
    const copiedCard = JSON.parse(JSON.stringify(sourceCard));

    copiedCard.id = maxId + 1;
    copiedCard.isAddedByUser = true;
    copiedCard.addedAt = Date.now();
    copiedCard.title = `${sourceCard.title} — копия ${copiedCard.id}`;
    copiedCard.shortDescription = 'Карточка создана кнопкой добавления. Она является копией первой модели из списка.';

    this.meters.push(copiedCard);
    this.saveAndRender();
  }

  deleteCard() {
    if (this.meters.length === 0) {
      return;
    }

    this.meters.pop();
    this.saveAndRender();
  }

  resetData() {
    this.meters = MeterStorage.reset();
    document.getElementById('search-input').value = '';
    document.getElementById('category-filter').value = 'all';
    document.getElementById('purpose-filter').value = 'all';
    this.renderCards();
  }

  clearFilters() {
    document.getElementById('search-input').value = '';
    document.getElementById('category-filter').value = 'all';
    document.getElementById('purpose-filter').value = 'all';
    this.renderCards();
  }

  addListeners() {
    document.getElementById('search-input').addEventListener('input', this.renderCards.bind(this));
    document.getElementById('category-filter').addEventListener('change', this.renderCards.bind(this));
    document.getElementById('purpose-filter').addEventListener('change', this.renderCards.bind(this));
    document.getElementById('clear-filters-btn').addEventListener('click', this.clearFilters.bind(this));
    document.getElementById('add-card-btn').addEventListener('click', this.addCard.bind(this));
    document.getElementById('delete-last-added-btn').addEventListener('click', this.deleteCard.bind(this));
    document.getElementById('reset-data-btn').addEventListener('click', this.resetData.bind(this));
  }

  render() {
    this.parent.innerHTML = '';
    this.parent.insertAdjacentHTML('beforeend', this.getHTML());

    const header = new HeaderComponent(document.getElementById('app-header'));
    header.render('home', this.openMainPage.bind(this), this.openHomeworkPage.bind(this));

    const filters = new FiltersComponent(document.getElementById('filters-root'));
    filters.render();

    const footer = new FooterComponent(document.getElementById('app-footer'));
    footer.render();

    this.addListeners();
    this.renderCards();
  }
}
