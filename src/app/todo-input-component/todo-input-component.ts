import { Component } from '@angular/core';
import { Todo } from '../models/Todo';

@Component({
  selector: 'app-todo-input-component',
  imports: [],
  template: `
  <div class="todos">
	<form (submit)="addTodo()">
		<input type="text" [value]="inputTodo"  (input)="inputTodo = $any($event.target).value" placeholder="Enter todo...">
		<button type="button" (click)="addTodo()">Add Todo</button>
	</form>
  `
})
export class TodoInputComponent {
   todos: Todo[] = [];
  
    inputTodo:string = "";
  
    constructor() { }
  
    ngOnInit(): void {
      this.todos = [
        {
          content: 'First todo',
          completed: false
        },
        {
          content: 'Second todo',
          completed: false
        }
      ]
    }

    addTodo () {
    this.todos.push({
      content: this.inputTodo,
      completed: false
    });

    this.inputTodo = "";
  }
}
