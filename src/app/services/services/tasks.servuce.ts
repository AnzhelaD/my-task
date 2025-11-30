import { Injectable } from '@angular/core';

import { of } from 'rxjs';
import { Task } from '../../models/task.model';

@Injectable({ providedIn: 'root' })
export class TasksService {
  private key = 'tasks';

  getTasks() {
    const tasks: Task[] = JSON.parse(localStorage.getItem(this.key) || '[]');
    return of(tasks);
  }

  saveTasks(tasks: Task[]) {
    localStorage.setItem(this.key, JSON.stringify(tasks));
  }
  addTask(task: Task) {
    const tasks: Task[] = JSON.parse(localStorage.getItem(this.key) || '[]');
    tasks.push(task);
    this.saveTasks(tasks);
    return of(tasks);
  }

  updateTask(task: Task) {
    const tasks: Task[] = JSON.parse(localStorage.getItem(this.key) || '[]');
    const idx = tasks.findIndex((t) => t.id === task.id);
    if (idx > -1) tasks[idx] = task;
    this.saveTasks(tasks);
    return of(task);
  }

  deleteTask(taskId: string) {
    let tasks: Task[] = JSON.parse(localStorage.getItem(this.key) || '[]');
    tasks = tasks.filter((t) => t.id !== taskId);
    this.saveTasks(tasks);
    return of(taskId);
  }
}
