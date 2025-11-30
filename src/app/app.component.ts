import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import * as TaskActions from './state/tasks/task.actions';
import * as UserActions from './state/users/user.actions';
import { Observable } from 'rxjs';
import { Task } from './models/task.model';
import { User } from './models/user.model';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  tasks$!: Observable<Task[]>;
  users$!: Observable<User[]>;

  constructor(
    private store: Store<{ tasks: { tasks: Task[] }; users: { users: User[] } }>
  ) {}

  ngOnInit(): void {
    this.store.dispatch(TaskActions.loadTasks());
    this.store.dispatch(UserActions.loadUsers());
    this.tasks$ = this.store.select((state) => state.tasks?.tasks ?? []);
    this.users$ = this.store.select((state) => state.users?.users ?? []);
  }
}
