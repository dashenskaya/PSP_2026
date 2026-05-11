import { escapeHtml } from '../../data/helpers.js';

export class HomeworkTaskComponent {
  constructor(parent) {
    this.parent = parent;
  }

  getHTML(task) {
    return `
      <article class="homework-task-card">
        <div class="homework-task-heading">
          <span class="badge">Задание ${escapeHtml(task.taskNumber)}</span>
          <h3>${escapeHtml(task.title)}</h3>
        </div>
        <p>${escapeHtml(task.description)}</p>
        <div class="array-row">${task.values}</div>
        <div class="homework-big-result">${task.resultHtml}</div>
        ${task.noteHtml ? `<div class="homework-note">${task.noteHtml}</div>` : ''}
      </article>
    `;
  }

  render(task) {
    this.parent.insertAdjacentHTML('beforeend', this.getHTML(task));
  }
}
