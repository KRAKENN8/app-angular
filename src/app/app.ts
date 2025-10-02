import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Todo } from './models/Todo';
import { TodoInputComponent } from './todo-input-component/todo-input-component';
import { TodoListComponent } from './todo-list-component/todo-list-component';
import { TodoFilterComponent } from './todo-filter-component/todo-filter-component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, TodoInputComponent, TodoListComponent, TodoFilterComponent],
  template: `
    <div class="allin">Kokku: {{ todos.length }}</div>
    <div class="allcomplet">Tehtud: {{ completedCount }}</div>
    <app-todo-input-component (newTodo)="onNewTodoAdded($event)"></app-todo-input-component>
    <app-todo-filter (filterChange)="onFilterChange($event)"></app-todo-filter>
    <app-todo-list-component [todos]="filteredTodos"></app-todo-list-component>
  `
})
export class App {
  todos: Todo[] = [
    { content: 'First todo', completed: false },
    { content: 'Second todo', completed: true }
  ];

  filter: string = 'all';  

  get completedCount(): number {
    return this.todos.filter(t => t.completed).length;
  }

  get filteredTodos(): Todo[] {
    if (this.filter === 'done') {
      return this.todos.filter(t => t.completed);
    } else if (this.filter === 'undone') {
      return this.todos.filter(t => !t.completed);
    }
    return this.todos; 
  }

  onNewTodoAdded(newTodo: Todo) {
    this.todos.push(newTodo); 
  }

  onFilterChange(filter: string) {
    this.filter = filter;
  }
}
