import { escapeHtml, formatNumber } from '../../data/helpers.js';

export class ProductComponent {
  constructor(parent) {
    this.parent = parent;
  }

  getFeaturesHTML(features) {
    if (!features || features.length === 0) {
      return '<li>Особенности не указаны</li>';
    }

    return features.map((feature) => `<li>${escapeHtml(feature)}</li>`).join('');
  }

  getHTML(meter, quantity = 0) {
    if (!meter) {
      return `
        <div class="not-found">
          <h1>Карточка не найдена</h1>
          <p>Такого счётчика нет в текущем списке. Возможно, карточку удалили на главной странице.</p>
        </div>
      `;
    }

    const safeId = Number(meter.id);
    const safeQuantity = Number(quantity) || 0;

    return `
      <article class="detail-card">
        <div class="detail-hero">
          <div class="detail-visual" aria-label="Иллюстрация счётчика воды">
            <div class="meter-illustration"></div>
          </div>

          <div>
            <p class="eyebrow">Карточка товара</p>
            <h1 class="detail-title">${escapeHtml(meter.title)}</h1>
            <p class="detail-description">${escapeHtml(meter.shortDescription)}</p>
            <div class="detail-badges">
              <span class="badge">${escapeHtml(meter.categoryLabel)}</span>
              <span class="badge green">${escapeHtml(meter.purposeLabel)}</span>
            </div>
          </div>
        </div>

        <div class="detail-content">
          <div>
            <h2>Особенности</h2>
            <ul class="spec-list">${this.getFeaturesHTML(meter.features)}</ul>

            <div class="detail-cart-actions">
              <button class="primary-btn add-cart-btn" id="add-to-cart-${safeId}" type="button">
                + В корзину
              </button>
              <button class="danger-btn remove-cart-btn" id="remove-from-cart-${safeId}" type="button" ${safeQuantity > 0 ? '' : 'hidden'}>
                − Убрать
              </button>
            </div>
            <span class="cart-feedback" id="cart-feedback-${safeId}" aria-live="polite">
              ${safeQuantity > 0 ? `В корзине: ${safeQuantity} шт.` : ''}
            </span>
          </div>

          <aside class="detail-specs">
            <h2>Характеристики</h2>
            <ul class="spec-list">
              <li><span>Диаметр</span><strong>${escapeHtml(meter.diameter)}</strong></li>
              <li><span>Номинальный расход</span><strong>${escapeHtml(meter.flowRate)}</strong></li>
              <li><span>Класс точности</span><strong>${escapeHtml(meter.accuracy)}</strong></li>
              <li><span>Гарантия</span><strong>${escapeHtml(meter.warranty)}</strong></li>
              <li><span>Цена</span><strong>${formatNumber(meter.price)} ₽</strong></li>
            </ul>
          </aside>
        </div>

        <section class="three-model-section" aria-label="3D модель">
          <div class="three-model-header">
            <h2>3D модель</h2>
          </div>
          <div class="three-viewer-root" id="three-viewer-root-${safeId}"></div>
        </section>
      </article>
    `;
  }

  addListeners(data, onAdd, onRemove) {
    if (!data) {
      return;
    }

    const safeId = Number(data.id);
    const addButton = document.getElementById(`add-to-cart-${safeId}`);
    const removeButton = document.getElementById(`remove-from-cart-${safeId}`);

    if (addButton && onAdd) {
      addButton.addEventListener('click', onAdd);
    }

    if (removeButton && onRemove) {
      removeButton.addEventListener('click', onRemove);
    }
  }

  render(data, onAdd, onRemove, quantity = 0) {
    this.parent.insertAdjacentHTML('beforeend', this.getHTML(data, quantity));
    this.addListeners(data, onAdd, onRemove);
  }
}
