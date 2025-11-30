import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { User } from '../../models/user.model';
import * as UserActions from '../../state/users/user.actions';
import { v4 as uuid } from 'uuid';
import { Observable } from 'rxjs';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-user-form',
  standalone: false,
  templateUrl: './user-form.component.html',
  styleUrl: './user-form.component.scss'
})
export class UserFormComponent implements OnInit {
  @Input() user?: User | null;
  form!: FormGroup;
  userToEdit$!: Observable<User | null>;
  isEditMode = false;

  constructor(
    private fb: FormBuilder,
    private store: Store<{
      users: { users: User[]; userToEdit: User | null };
      tasks: { tasks: Task[]; taskToEdit: Task | null };
    }>
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      name: [
        this.user?.name || '',
        [Validators.required, Validators.minLength(3), Validators.maxLength(20)]
      ]
    });
    this.editMode();
  }

  editMode() {
    this.userToEdit$ = this.store.select(
      (state) => state.users?.userToEdit ?? null
    );

    this.userToEdit$.subscribe((user) => {
      if (user) {
        this.form.patchValue(user);
        this.user = user;
        this.isEditMode = true;
      }
    });
  }

  save() {
    const val = this.form.value;
    const userToSave: User = { id: this.user?.id || uuid(), name: val.name };
    this.store.dispatch(
      this.user
        ? UserActions.updateUser({ user: userToSave })
        : UserActions.addUser({ user: userToSave })
    );
    this.form.reset();
    this.user = null;
    this.isEditMode = false;
  }
}
