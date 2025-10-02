import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-todo-filter',
  standalone: true,
  template: `
    <div class="filters">
      <button (click)="changeFilter('all')">Kõik</button>
      <button (click)="changeFilter('done')">Tehtud</button>
      <button (click)="changeFilter('undone')">Tegemata</button>
    </div>
  `
})
export class TodoFilterComponent {
  @Output() filterChange = new EventEmitter<string>();

  changeFilter(filter: string) {
    this.filterChange.emit(filter);
  }
}
