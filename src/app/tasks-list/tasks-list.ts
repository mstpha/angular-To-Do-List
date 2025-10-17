import { Component, OnInit } from '@angular/core';
import { TaskService } from '../services/task';
import { Task } from '../model/task';
import { TasksAdd } from "../tasks-add/tasks-add";
import { TasksEdit } from "../tasks-edit/tasks-edit";

@Component({
  selector: 'app-tasks-list',
  imports: [TasksAdd, TasksEdit],
  templateUrl: './tasks-list.html',
  styleUrl: './tasks-list.css'
})
export class TasksList implements OnInit {
  tasks: Task[] = [];
  action = "";
  selectedTaskId?: number;

  constructor(private taskService: TaskService) { }

  setAction(action: string, taskId?: number) {
    this.action = action;
    this.selectedTaskId = taskId;
  }

  closeEdit() {
    this.action = "";
    this.selectedTaskId = undefined;
  }
  deleteTask(taskId: number) {
    this.taskService.deleteTask(taskId);
  }

  ngOnInit(): void {
    this.tasks = this.taskService.getTasks();
    this.taskService.tasksUpdated.subscribe(
      tasks => this.tasks = tasks
    )
  }
}