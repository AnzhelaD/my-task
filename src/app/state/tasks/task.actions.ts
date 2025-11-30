import { createAction, props } from '@ngrx/store';
import { Task } from '../../models/task.model';

export const loadTasks = createAction('[Tasks] Load Tasks');
export const loadTasksSuccess = createAction(
  '[Tasks] Load Tasks Success',
  props<{ tasks: Task[] }>()
);
export const addTask = createAction(
  '[Tasks] Add Task',
  props<{ task: Task }>()
);
export const editTask = createAction(
  '[Tasks] Edit Task',
  props<{ task: Task }>()
);
export const updateTask = createAction(
  '[Tasks] Update Task',
  props<{ task: Task }>()
);
export const deleteTask = createAction(
  '[Tasks] Delete Task',
  props<{ taskId: string }>()
);
