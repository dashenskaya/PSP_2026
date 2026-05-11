export class HeaderComponent {
  constructor(parent) {
    this.parent = parent;
  }

  getHTML(activePage) {
    return `
      <header class="topbar">
        <div class="topbar-strip">
          <div class="topbar-strip-inner">
            <div class="strip-city">г. Москва</div>
            <div class="strip-right">
              <a href="tel:+71234567890">+7 (123) 456-78-90</a>
              <a href="mailto:nikolaevad2@student.bmstu.ru">nikolaevad2@student.bmstu.ru</a>
            </div>
          </div>
        </div>
        <div class="topbar-main">
          <div class="container topbar-inner">
            <button class="brand brand-button" id="brand-main" type="button">
              <span class="brand-name">Счётчики <em>воды</em></span>
            </button>
            <nav class="nav">
              <div class="nav-item">
                <button class="nav-link ${activePage === 'home' ? 'active' : ''}" id="nav-home" type="button">Домой</button>
              </div>
              <div class="nav-item">
                <button class="nav-link ${activePage === 'homework' ? 'active' : ''}" id="nav-homework" type="button">Домашнее задание</button>
              </div>
            </nav>
            <div class="header-right">
              <a class="header-phone" href="tel:+71234567890">+7 (123) 456-78-90</a>
            </div>
          </div>
        </div>
      </header>
    `;
  }

  addListeners(onMain, onHomework) {
    document.getElementById('brand-main').addEventListener('click', onMain);
    document.getElementById('nav-home').addEventListener('click', onMain);
    document.getElementById('nav-homework').addEventListener('click', onHomework);
  }

  render(activePage, onMain, onHomework) {
    this.parent.insertAdjacentHTML('beforeend', this.getHTML(activePage));
    this.addListeners(onMain, onHomework);
  }
}
