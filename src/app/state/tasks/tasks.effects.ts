import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { map, mergeMap, tap } from 'rxjs/operators';
import {
  addTask,
  deleteTask,
  loadTasks,
  loadTasksSuccess,
  updateTask
} from './task.actions';
import { UsersService } from '../../services/services/users.service';
import { TasksService } from '../../services/services/tasks.servuce';

@Injectable()
export class TasksEffects {
  private actions$ = inject(Actions);
  private taskService = inject(TasksService);

  loadTasks$ = createEffect(() =>
    this.actions$.pipe(
      ofType(loadTasks),
      mergeMap(() =>
        this.taskService
          .getTasks()
          .pipe(map((tasks) => loadTasksSuccess({ tasks })))
      )
    )
  );

  addTask$ = createEffect(() =>
    this.actions$.pipe(
      ofType(addTask),
      mergeMap((action) =>
        this.taskService.addTask(action.task).pipe(
          mergeMap(() => this.taskService.getTasks()),
          map((tasks) => loadTasksSuccess({ tasks }))
        )
      )
    )
  );

  updateTask$ = createEffect(() =>
    this.actions$.pipe(
      ofType(updateTask),
      mergeMap((action) =>
        this.taskService.updateTask(action.task).pipe(
          mergeMap(() => this.taskService.getTasks()),
          map((tasks) => loadTasksSuccess({ tasks }))
        )
      )
    )
  );

  deleteTask$ = createEffect(() =>
    this.actions$.pipe(
      ofType(deleteTask),
      mergeMap((action) =>
        this.taskService.deleteTask(action.taskId).pipe(
          mergeMap(() => this.taskService.getTasks()),
          map((tasks) => loadTasksSuccess({ tasks }))
        )
      )
    )
  );
}
