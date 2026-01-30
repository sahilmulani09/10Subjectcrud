import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Itodo } from 'src/app/module/iterface';
import { TodoService01 } from 'src/app/services/todo2/todo.service';

@Component({
  selector: 'app-todo-form01',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent01 implements OnInit {
@ViewChild('TodoForm')TodoForm! : NgForm
@Output()EmitData : EventEmitter<Itodo> = new EventEmitter<Itodo>()
 isinEditmode:boolean=false

constructor(
    private _service : TodoService01
  ) { }

  TodoId!:String
  ngOnInit(): void {

    this._service.edittedObss$
    .subscribe({
      next:data=>{
        this.isinEditmode=true
        this.TodoId=data.id
        this.TodoForm.form.patchValue(data)
      },
      error:err=>{
        console.log(err);
        
      }
    })
    
  }

  OnUpdate(){
    if(this.TodoForm.valid){
      let Upd_Obj:Itodo={
        ...this.TodoForm.value,
        id:this.TodoId
      }
      this._service.OnUpdate(Upd_Obj)
      this.TodoForm.reset()
      this.isinEditmode=false

    }
  }
OnSubmit(){
  if(this.TodoForm.valid){
    let Obj:Itodo={
      ...this.TodoForm.value,
      id:Date.now().toString()
      
    }
    this.TodoForm.reset()
    this._service.OnAdd(Obj)
    .subscribe({
      next:data=>{
        this.EmitData.emit(data)
      }
    })
  }
}
}
