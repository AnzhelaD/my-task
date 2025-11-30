export type TaskState = `${TaskStateEnum}`;

export interface Task {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  state: TaskState;
  assignedUserId?: string;
}

export enum TaskStateEnum {
  InQueue = 'in queue',
  InProgress = 'in progress',
  Done = 'done'
}
