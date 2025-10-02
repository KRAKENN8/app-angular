import { Component, Output, EventEmitter } from '@angular/core';
import { Todo } from '../models/Todo';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-todo-input-component',
  imports: [CommonModule],
  template: `
    <div class="todos">
      <form (submit)="addTodo()">
        <input type="text" [value]="inputTodo"  (input)="inputTodo = $any($event.target).value"  placeholder="Enter todo...">
        <button type="button" (click)="addTodo()">Add Todo</button>
      </form>
    </div>
  `
})
export class TodoInputComponent {
  @Output() newTodo: EventEmitter<Todo> = new EventEmitter<Todo>(); 
  inputTodo: string = "";

  addTodo() {
    if (this.inputTodo.trim()) {
      const todo: Todo = {
        content: this.inputTodo,
        completed: false
      };
      this.newTodo.emit(todo); 
      this.inputTodo = ""; 
    }
  }
}

