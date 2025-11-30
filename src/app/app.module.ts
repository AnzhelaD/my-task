import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AppComponent } from './app.component';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import { StoreDevtoolsModule } from '@ngrx/store-devtools';
import {
  NbThemeModule,
  NbLayoutModule,
  NbButtonModule,
  NbCardModule,
  NbSelectModule,
  NbInputModule,
  NbListModule,
  NbTabsetModule,
  NbBadgeModule,
  NbDialogModule
} from '@nebular/theme';
import { NbEvaIconsModule } from '@nebular/eva-icons';
import { tasksReducer } from './state/tasks/task.reducer';
import { usersReducer } from './state/users/user.reducer';
import { TasksEffects } from './state/tasks/tasks.effects';
import { UserEffects } from './state/users/users.effects';
import { TaskListComponent } from './components/task-list/task-list.component';
import { UserListComponent } from './components/user-list/user-list.component';
import { UserFormComponent } from './components/user-form/user-form.component';
import { TaskFormComponent } from './components/task-form/task-form.component';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { AppRoutingModule } from './app-routing.module';
import { ShowcaseDialogComponent } from './components/showcase-dialog/showcase-dialog.component';

@NgModule({
  declarations: [
    AppComponent,
    TaskListComponent,
    UserListComponent,
    UserFormComponent,
    TaskFormComponent,
    ShowcaseDialogComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    NbThemeModule.forRoot({ name: 'default' }),
    NbLayoutModule,
    NbButtonModule,
    NbEvaIconsModule,
    StoreModule.forRoot({
      tasks: tasksReducer,
      users: usersReducer
    }),
    NbDialogModule.forRoot({
      closeOnBackdropClick: true,
      closeOnEsc: true,
      hasBackdrop: true
    }),
    EffectsModule.forRoot([TasksEffects, UserEffects]),
    StoreDevtoolsModule.instrument({ maxAge: 25 }),
    NbCardModule,
    NbSelectModule,
    ReactiveFormsModule,
    NbInputModule,
    NbListModule,
    NbTabsetModule,
    RouterOutlet,
    NbBadgeModule
  ],
  providers: [],
  bootstrap: [AppComponent],
  exports: [TaskFormComponent]
})
export class AppModule {}
