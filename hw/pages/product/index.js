import { HeaderComponent } from '../../components/header/index.js';
import { FooterComponent } from '../../components/footer/index.js';
import { ProductComponent } from '../../components/product/index.js';
import { ThreeViewerComponent } from '../../components/three-viewer/index.js';
import { BackButtonComponent } from '../../components/back-button/index.js';
import { MainPage } from '../main/index.js';
import { HomeworkPage } from '../homework/index.js';
import { MeterStorage, CartStorage } from '../../data/storage.js';
import { formatNumber } from '../../data/helpers.js';

export class ProductPage {
  constructor(parent, id) {
    this.parent = parent;
    this.id = Number(id);
  }

  get pageRoot() {
    return document.getElementById('detail-root');
  }

  getData() {
    return MeterStorage.getById(this.id);
  }

  getHTML() {
    return `
      <div>
        <div id="app-header"></div>

        <main class="page detail-page">
          <section class="detail-section">
            <div class="container">
              <div class="breadcrumb">
                <button class="breadcrumb-link" id="breadcrumb-home" type="button">Домой</button>
                <span class="sep">›</span>
                <span>Подробнее</span>
              </div>

              <div id="back-root"></div>
              <div id="detail-root"></div>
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

  render() {
    this.parent.innerHTML = '';
    this.parent.insertAdjacentHTML('beforeend', this.getHTML());

    const header = new HeaderComponent(document.getElementById('app-header'));
    header.render('product', this.openMainPage.bind(this), this.openHomeworkPage.bind(this));

    document.getElementById('breadcrumb-home').addEventListener('click', this.openMainPage.bind(this));

    const backButton = new BackButtonComponent(document.getElementById('back-root'));
    backButton.render(this.openMainPage.bind(this));

    const meter = this.getData();

    const product = new ProductComponent(this.pageRoot);
    product.render(
      meter,
      this.addToCart.bind(this),
      this.removeFromCart.bind(this),
      CartStorage.getQuantity(this.id)
    );

    const threeRoot = document.getElementById(`three-viewer-root-${this.id}`);
    if (meter && threeRoot) {
      const threeViewer = new ThreeViewerComponent(threeRoot);
      threeViewer.render('./models/water-meter.glb');
    }

    const footer = new FooterComponent(document.getElementById('app-footer'));
    footer.render();
  }
}
