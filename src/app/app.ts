import { Component, signal } from '@angular/core';
import { TasksList } from "./tasks-list/tasks-list";
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [TasksList, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('todo-angular');
}