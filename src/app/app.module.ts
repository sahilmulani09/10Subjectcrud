import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { TodoDashhComponent } from './component/todo-dashh/todo-dashh.component';
import { TodoListComponent } from './component/todo-list/todo-list.component';
import { TodoFormComponent } from './component/todo-form/todo-form.component';
import {MatButtonModule} from '@angular/material/button';
import { FormsModule } from '@angular/forms';
import { TodoDashhComponent01 } from './component/todo2/todo-dashh/todo-dashh.component';
import { TodoFormComponent01 } from './component/todo2/todo-form/todo-form.component';
import { TodoListComponent01 } from './component/todo2/todo-list/todo-list.component';

@NgModule({
  declarations: [
    AppComponent,
    TodoDashhComponent,
    TodoListComponent,
    TodoFormComponent,
    TodoDashhComponent01,
    TodoFormComponent01,
    TodoListComponent01
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatButtonModule,
    FormsModule,
    
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
