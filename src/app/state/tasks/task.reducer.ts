import { createReducer, on } from '@ngrx/store';

import * as TaskActions from './task.actions';
import { Task } from '../../models/task.model';

export interface TasksState {
  tasks: Task[];
}
export const initialState: TasksState = { tasks: [] };

export const tasksReducer = createReducer(
  initialState,
  on(TaskActions.loadTasksSuccess, (state, { tasks }) => ({ ...state, tasks })),
  on(TaskActions.addTask, (state, { task }) => ({
    ...state,
    tasks: [...state.tasks, task]
  })),
  on(TaskActions.updateTask, (state, { task }) => ({
    ...state,
    tasks: state.tasks.map((t) => (t.id === task.id ? task : t)),
    taskToEdit: null
  })),
  on(TaskActions.deleteTask, (state, { taskId }) => ({
    ...state,
    tasks: state.tasks.filter((t) => t.id !== taskId)
  })),
  on(TaskActions.editTask, (state, { task }) => ({
    ...state,
    taskToEdit: task
  }))
);
