import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { MatToolbarModule } from '@angular/material/toolbar';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';

import { routes } from './app.routes';
import { App } from './app';
import { TaskList } from './components/task-list/task-list';
import { Task } from './components/task/task';
import { TaskForm } from './components/task-form/task-form';

@NgModule({
  declarations: [App, TaskList, Task, TaskForm],
  imports: [
    BrowserModule,
    RouterModule.forRoot(routes),
    FormsModule,
    MatToolbarModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule
  ],
  bootstrap: [App]
})
export class AppModule {}