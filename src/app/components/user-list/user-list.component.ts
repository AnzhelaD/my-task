import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { User } from '../../models/user.model';
import { Task } from '../../models/task.model';
import * as UserActions from '../../state/users/user.actions';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-user-list',
  standalone: false,
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.scss'
})
export class UserListComponent implements OnInit {
  users$!: Observable<User[]>;
  tasks$!: Observable<Task[]>;

  constructor(
    private store: Store<{ users: { users: User[] }; tasks: { tasks: Task[] } }>
  ) {}

  ngOnInit(): void {
    this.store.dispatch(UserActions.loadUsers());
    this.users$ = this.store.select((state) => state.users?.users ?? []);
    this.tasks$ = this.store.select((state) => state.tasks?.tasks ?? []);
  }

  deleteUser(id: string) {
    this.store.dispatch(UserActions.deleteUser({ userId: id }));
  }

  getAssignedTaskName(user: User, tasks: Task[]): string {
    const task = tasks.find((t) => t.assignedUserId === user.id);
    return task ? task.name : 'None';
  }
  editTask(user: User) {
    this.store.dispatch(UserActions.editUser({ user }));
  }
}
