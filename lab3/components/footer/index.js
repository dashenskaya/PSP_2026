export class FooterComponent {
  constructor(parent) {
    this.parent = parent;
  }

  getHTML() {
    return `
      <footer class="footer">
        <div class="container">
          <div class="footer-inner">
            <div class="footer-logo">Счётчики <em>воды</em></div>
            <span class="footer-copy">© 2026 Счётчики воды. Все права защищены.</span>
          </div>
        </div>
      </footer>
    `;
  }

  render() {
    this.parent.insertAdjacentHTML('beforeend', this.getHTML());
  }
}
