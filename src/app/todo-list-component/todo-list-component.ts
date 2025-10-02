import { Component, Input } from '@angular/core';
import { Todo } from '../models/Todo';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-todo-list-component',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngFor="let todo of todos; let i = index;">
      <div class="id">{{ i+1 }}</div>
      <div class="content" (click)="toggleDone(i)">{{ todo.content }}</div>
      <div class="completed">{{ todo.completed }}</div>
      <button class="delete" (click)="deleteTodo(i)">Remove</button>
      <button class="toggle" (click)="toggleDone(i)">Completed</button>
    </div>
  `
})
export class TodoListComponent {
  @Input() todos: Todo[] = []; 

  toggleDone(id: number) {
    this.todos[id].completed = !this.todos[id].completed; 
  }

  deleteTodo(id: number) {
    this.todos = this.todos.filter((_, index) => index !== id);  
  }
}

