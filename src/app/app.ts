import { Component, OnInit } from '@angular/core';
import { Todo } from './models/Todo';
import { CommonModule } from '@angular/common';
import { TodoInputComponent } from './todo-input-component/todo-input-component';
import { TodoListComponent } from './todo-list-component/todo-list-component';

@Component({
  selector: 'app-root',
  imports: [CommonModule, TodoInputComponent, TodoListComponent],
  template: `
  <app-todo-input-component></app-todo-input-component>
  <app-todo-list-component></app-todo-list-component>
  `
})
export class App {
}