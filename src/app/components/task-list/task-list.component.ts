import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Task } from '../../models/task.model';
import { User } from '../../models/user.model';
import * as TaskActions from '../../state/tasks/task.actions';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-task-list',
  standalone: false,
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.scss'
})
export class TaskListComponent implements OnInit {
  tasks$!: Observable<Task[]>;
  users$!: Observable<User[]>;

  constructor(
    private store: Store<{ tasks: { tasks: Task[] }; users: { users: User[] } }>
  ) {}

  ngOnInit(): void {
    this.store.dispatch(TaskActions.loadTasks());
    this.tasks$ = this.store.select((state) => state.tasks?.tasks ?? []);
    this.users$ = this.store.select((state) => state.users?.users ?? []);
  }

  deleteTask(id: string) {
    this.store.dispatch(TaskActions.deleteTask({ taskId: id }));
  }

  getUserName(task: Task, users: User[]): string {
    if (!task.assignedUserId) return 'Unassigned';
    const user = users.find((u) => u.id === task.assignedUserId);
    return user ? user.name : 'Unassigned';
  }

  editTask(task: Task) {
    this.store.dispatch(TaskActions.editTask({ task }));
  }
}
