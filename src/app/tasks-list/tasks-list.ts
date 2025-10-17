import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from '../services/task';
import { Task } from '../model/task';
import { TasksAdd } from '../tasks-add/tasks-add';
import { TasksEdit } from '../tasks-edit/tasks-edit';
import { TasksDelete } from '../tasks-delete/tasks-delete';

@Component({
  selector: 'app-tasks-list',
  standalone: true,
  imports: [CommonModule, TasksAdd, TasksEdit, TasksDelete],
  templateUrl: './tasks-list.html',
  styleUrls: ['./tasks-list.css']
})
export class TasksList implements OnInit {
  tasks: Task[] = [];
  action: string = '';
  selectedTask: Task | null = null;

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.tasks = this.taskService.getTasks();
    this.taskService.tasksUpdated.subscribe(tasks => {
      this.tasks = tasks;
    });
  }

  setAction(action: string): void {
    this.action = action;
  }

  setSelectedTask(task: Task): void {
    this.selectedTask = task;
  }

  closeAction(): void {
    this.selectedTask = null;
    this.action = '';
  }
}