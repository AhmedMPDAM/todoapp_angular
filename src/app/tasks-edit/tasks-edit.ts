import { Component, EventEmitter, Input, Output, OnInit } from '@angular/core';
import { TaskService } from '../services/task';
import { Task } from '../model/task';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-tasks-edit',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './tasks-edit.html',
  styleUrls: ['./tasks-edit.css']
})
export class TasksEdit implements OnInit {
  @Input() task!: Task;
  @Output() editComplete = new EventEmitter<void>();

  editedName: string = '';
  editedStatus: string = '';

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.editedName = this.task.taskName;
    this.editedStatus = this.task.taskStatus;
  }

  saveEdit(): void {
    if (this.editedName.trim()) {
      const updatedTask = new Task(
        this.task.id,
        this.editedName,
        this.editedStatus
      );
      this.taskService.editTask(updatedTask);
      this.editComplete.emit();
    }
  }

  cancelEdit(): void {
    this.editComplete.emit();
  }
}
