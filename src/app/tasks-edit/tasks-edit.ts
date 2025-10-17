import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { TaskService } from '../services/task';
import { Task } from '../model/task';

@Component({
  selector: 'app-tasks-edit',
  imports: [],
  templateUrl: './tasks-edit.html',
  styleUrl: './tasks-edit.css'
})
export class TasksEdit implements OnInit {
  @Input() taskId!: number;
  @Output() onEditComplete = new EventEmitter<void>();
  task?: Task;

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.task = this.taskService.getTaskById(this.taskId);
  }

  editTask(taskName: string, taskStatus: string) {
    if (this.task) {
      const updatedTask = new Task(this.task.id, taskName, taskStatus);
      this.taskService.editTask(updatedTask);
      this.onEditComplete.emit();
    }
  }
}