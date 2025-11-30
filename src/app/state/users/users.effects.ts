import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { map, mergeMap } from 'rxjs/operators';
import { User } from '../../models/user.model';
import * as UserActions from './user.actions';
import { UsersService } from '../../services/services/users.service';
import { updateUser } from './user.actions';

@Injectable()
export class UserEffects {
  private actions$ = inject(Actions);
  private userService = inject(UsersService);

  loadUsers$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserActions.loadUsers),
      mergeMap(() =>
        this.userService
          .getUsers()
          .pipe(map((users: User[]) => UserActions.loadUsersSuccess({ users })))
      )
    )
  );
  addUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserActions.addUser),
      mergeMap((action) =>
        this.userService
          .addUser(action.user)
          .pipe(map((users) => UserActions.loadUsersSuccess({ users })))
      )
    )
  );

  deleteUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserActions.deleteUser),
      mergeMap((action) =>
        this.userService.deleteUser(action.userId).pipe(
          mergeMap(() => this.userService.getUsers()),
          map((users) => UserActions.loadUsersSuccess({ users }))
        )
      )
    )
  );

  updateTask$ = createEffect(() =>
    this.actions$.pipe(
      ofType(updateUser),
      mergeMap((action) =>
        this.userService.updateUser(action.user).pipe(
          mergeMap(() => this.userService.getUsers()),
          map((users) => UserActions.loadUsersSuccess({ users }))
        )
      )
    )
  );
}
