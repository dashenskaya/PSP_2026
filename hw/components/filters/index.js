export class FiltersComponent {
  constructor(parent) {
    this.parent = parent;
  }

  getHTML() {
    return `
      <form class="filters-panel" id="filters-form">
        <div class="filters-grid">
          <div class="field">
            <label for="search-input">Поиск по названию</label>
            <input id="search-input" type="search" placeholder="Например, AquaPulse" autocomplete="off">
          </div>

          <div class="field">
            <label for="category-filter">Тип воды</label>
            <select id="category-filter">
              <option value="all">Все типы</option>
              <option value="cold">Холодная вода</option>
              <option value="hot">Горячая вода</option>
              <option value="universal">Универсальный</option>
              <option value="impulse">Импульсный</option>
            </select>
          </div>

          <div class="field">
            <label for="purpose-filter">Назначение</label>
            <select id="purpose-filter">
              <option value="all">Любое</option>
              <option value="home">Бытовой</option>
              <option value="smart">С телеметрией</option>
              <option value="industrial">Промышленный</option>
            </select>
          </div>

          <button class="secondary-btn" id="clear-filters-btn" type="button">Очистить</button>
        </div>
      </form>
    `;
  }

  render() {
    this.parent.insertAdjacentHTML('beforeend', this.getHTML());
  }
}
