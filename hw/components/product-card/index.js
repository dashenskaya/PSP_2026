import { escapeHtml, formatNumber } from '../../data/helpers.js';

export class ProductCardComponent {
  constructor(parent) {
    this.parent = parent;
  }

  getHTML(meter) {
    return `
      <article class="card" data-card-id="${Number(meter.id)}">
        <div class="card-body">
          <div class="card-badges">
            <span class="badge">${escapeHtml(meter.categoryLabel)}</span>
            <span class="badge green">${escapeHtml(meter.purposeLabel)}</span>
          </div>

          <h3 class="card-title">${escapeHtml(meter.title)}</h3>
          <p class="card-text">${escapeHtml(meter.shortDescription)}</p>

          <ul class="spec-list">
            <li><span>Диаметр</span><strong>${escapeHtml(meter.diameter)}</strong></li>
            <li><span>Расход</span><strong>${escapeHtml(meter.flowRate)}</strong></li>
            <li><span>Цена</span><strong>${formatNumber(meter.price)} ₽</strong></li>
          </ul>

          <div class="card-actions">
            <button class="secondary-btn" id="open-product-${Number(meter.id)}" data-id="${Number(meter.id)}" type="button">Подробнее</button>
          </div>
        </div>
      </article>
    `;
  }

  addListeners(data, listener) {
    document
      .getElementById(`open-product-${Number(data.id)}`)
      .addEventListener('click', listener);
  }

  render(data, listener) {
    this.parent.insertAdjacentHTML('beforeend', this.getHTML(data));
    this.addListeners(data, listener);
  }
}
