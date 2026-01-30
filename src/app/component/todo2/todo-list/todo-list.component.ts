import { Component, Input, OnInit } from '@angular/core';
import { Itodo } from 'src/app/module/iterface';
import { TodoService01 } from 'src/app/services/todo2/todo.service';

@Component({
  selector: 'app-todo-list01',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent01 implements OnInit {
@Input()TodoData!:Itodo[]

isinEditmode:boolean=false

  constructor(
     private _service :TodoService01
  ) { }

  ngOnInit(): void {
  }


  OnEdit(todo:Itodo){
    this._service.Editedtodo(todo)
  }
  
Ondelete(id:string){
  this._service.OnRemove(id).subscribe({
    next : data=>{
      console.log(data)
    },
    error:err=>{
      console.log(err)
    }
  })
}



  }
