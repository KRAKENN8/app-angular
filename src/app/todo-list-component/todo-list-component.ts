import { Component } from '@angular/core';
import { Todo } from '../models/Todo';

@Component({
  selector: 'app-todo-list-component',
  imports: [],
  template: `
  <div *ngFor="let todo of todos; let i = index;" class="todo {{ (todo.completed ? 'done' : '') }}">
		<div class="id">{{ i }}</div>
		<div class="content" (click)="toggleDone(i)">{{ todo.content }}</div>
    <div class="completed">{{ todo.completed }}</div>
		<button class="delete" (click)="deleteTodo(i)">Remove</button>
	</div>
  `
})
export class TodoListComponent {
  todos: Todo[] = [];

  toggleDone (id:number) {
    this.todos.map((v, i) => {
      if (i == id) v.completed = !v.completed;

      return v;
    })
  }

  deleteTodo (id:number) {
    this.todos = this.todos.filter((v, i) => i !== id);
  }
}
