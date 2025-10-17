import { Component, EventEmitter, Input, Output } from '@angular/core';
import { TaskService } from '../services/task';
import { Task } from '../model/task';

@Component({
  selector: 'app-tasks-delete',
  standalone: true, 
  imports: [], 
  templateUrl: './tasks-delete.html',
  styleUrl: './tasks-delete.css'
})
export class TasksDelete {
  @Input() task!: Task;  
  @Output() deleteComplete = new EventEmitter<void>();   

  constructor(private taskService: TaskService) {}

  confirmDelete(): void {
      this.taskService.deleteTask(this.task.id);
      this.deleteComplete.emit();  
   }
}