import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Task, TaskStateEnum } from '../../models/task.model';
import { User } from '../../models/user.model';
import * as TaskActions from '../../state/tasks/task.actions';
import { v4 as uuid } from 'uuid';
import { Observable } from 'rxjs';
import { NbDialogService } from '@nebular/theme';
import { ShowcaseDialogComponent } from '../showcase-dialog/showcase-dialog.component';

@Component({
  selector: 'app-task-form',
  standalone: false,
  templateUrl: './task-form.component.html',
  styleUrl: './task-form.component.scss'
})
export class TaskFormComponent implements OnInit {
  @Input() task?: Task | null;
  form!: FormGroup;

  users$!: Observable<User[]>;
  tasks$!: Observable<Task[]>;
  taskToEdit$!: Observable<Task | null>;
  allTasks: Task[] = [];
  isEditMode = false;

  constructor(
    private fb: FormBuilder,
    private store: Store<{
      users: { users: User[] };
      tasks: { tasks: Task[]; taskToEdit: Task | null };
    }>,
    private dialogService: NbDialogService
  ) {}

  ngOnInit(): void {
    this.users$ = this.store.select((state) => state.users?.users ?? []);
    this.tasks$ = this.store.select((state) => state.tasks?.tasks ?? []);
    this.tasks$.subscribe((tasks) => {
      this.allTasks = tasks;
    });
    this.editMode();
    this.buildTaskForm();
    this.checkAssignedUser();
  }

  buildTaskForm() {
    this.form = this.fb.group({
      name: [
        this.task?.name || '',
        [Validators.required, Validators.minLength(3), Validators.maxLength(20)]
      ],
      description: [this.task?.description || ''],
      state: [this.task?.state || TaskStateEnum.InQueue, Validators.required],
      assignedUserId: [this.task?.assignedUserId || null]
    });
  }

  checkAssignedUser() {
    this.form.get('assignedUserId')?.valueChanges.subscribe((userId) => {
      const stateControl = this.form.get('state');
      if (!userId) {
        stateControl?.setValue(TaskStateEnum.InQueue);
      }
    });
  }

  editMode() {
    this.taskToEdit$ = this.store.select(
      (state) => state.tasks?.taskToEdit ?? null
    );
    this.taskToEdit$.subscribe((task) => {
      if (task) {
        console.log(task);
        this.form.patchValue(task);
        this.task = task;
        this.isEditMode = true;
      }
    });
  }

  save() {
    const val = this.form.value;
    const now = new Date().toISOString();
    const taskToSave: Task = {
      id: this.task?.id || uuid(),
      name: val.name,
      description: val.description,
      state: val.state,
      assignedUserId: val.assignedUserId,
      createdAt: this.task?.createdAt || now,
      updatedAt: now
    };

    if (
      taskToSave.state === TaskStateEnum.InProgress &&
      taskToSave.assignedUserId
    ) {
      const conflictMessage = this.conflictMessage(taskToSave.assignedUserId);
      if (conflictMessage) {
        this.dialogService.open(ShowcaseDialogComponent, {
          context: {
            message: conflictMessage
          }
        });
        return;
      }
    }

    if (!taskToSave.assignedUserId) {
      taskToSave.state = TaskStateEnum.InQueue;
      this.dialogService.open(ShowcaseDialogComponent, {
        context: {
          message: 'User not assigned. Task will be in queue.'
        }
      });
    }

    this.store.dispatch(
      this.task
        ? TaskActions.updateTask({ task: taskToSave })
        : TaskActions.addTask({ task: taskToSave })
    );
    this.form.reset();
    this.task = null;
    this.isEditMode = false;
  }

  conflictMessage(userId: string) {
    const conflict = this.allTasks.find(
      (t) =>
        t.assignedUserId === userId &&
        t.state === TaskStateEnum.InProgress &&
        t.id !== this.task?.id
    );
    return conflict ? 'This user already has a task "in progress"' : '';
  }
}
