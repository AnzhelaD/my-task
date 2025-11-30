import { Injectable } from '@angular/core';
import { of } from 'rxjs';
import { User } from '../../models/user.model';

@Injectable({ providedIn: 'root' })
export class UsersService {
  private key = 'users';

  getUsers() {
    const users: User[] = JSON.parse(localStorage.getItem(this.key) || '[]');
    return of(users);
  }

  saveUsers(users: User[]) {
    localStorage.setItem(this.key, JSON.stringify(users));
  }

  addUser(user: User) {
    const users: User[] = JSON.parse(localStorage.getItem(this.key) || '[]');
    users.push(user);
    this.saveUsers(users);
    return of(users);
  }

  updateUser(user: User) {
    const users: User[] = JSON.parse(localStorage.getItem(this.key) || '[]');
    const idx = users.findIndex((u) => u.id === user.id);
    if (idx > -1) users[idx] = user;
    this.saveUsers(users);
    return of(user);
  }

  deleteUser(userId: string) {
    let users: User[] = JSON.parse(localStorage.getItem(this.key) || '[]');
    users = users.filter((u) => u.id !== userId);
    this.saveUsers(users);
    return of(userId);
  }
}
