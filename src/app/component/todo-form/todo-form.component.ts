import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Itodo } from 'src/app/module/iterface';
import { TodoService } from 'src/app/services/todo.service';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit {

  constructor(
    private _service : TodoService
  ) { }
@ViewChild('TodoForm')TodoForm!:NgForm
@Output() EmitTodo :EventEmitter<Itodo> = new EventEmitter<Itodo>()

Todoid! : string

IsIneditmode:boolean=false

  ngOnInit(): void {


this._service.editTodoObs$
.subscribe({
  next:data=>{
    this.IsIneditmode=true
    this.Todoid=data.id
    this.TodoForm.form.patchValue(data)
  },
  error:err=>{
    console.log(err)
  }
})
}


OnUpdate(){
  if(this.TodoForm.valid){
    let UpdObj:Itodo={
      ...this.TodoForm.value,
      id:this.Todoid
    }
    this._service.Update(UpdObj)
    this.TodoForm.reset()
    this.IsIneditmode=false
  }
}



OnSubmit(){  
  if(this.TodoForm.valid){
    let Obj:Itodo={
      ...this.TodoForm.value,
      id:Date.now().toString()     
    }
        this.TodoForm.form.reset()
        this._service.Addtodo(Obj)
        .subscribe({
          next:data=>{
            this.EmitTodo.emit(data)
          }
        })}
  } 
}


