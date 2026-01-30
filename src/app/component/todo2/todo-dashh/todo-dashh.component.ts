import { Component, OnInit } from '@angular/core';
import { Itodo } from 'src/app/module/iterface';
import { TodoService01 } from 'src/app/services/todo2/todo.service';

@Component({
  selector: 'app-todo-dashh01',
  templateUrl: './todo-dashh.component.html',
  styleUrls: ['./todo-dashh.component.scss']
})
export class TodoDashhComponent01 implements OnInit {

  TodoArr:Itodo[] = []
  constructor(
    private _service: TodoService01
  ) { }

  ngOnInit(): void {

    this._service.fetchdata()
    .subscribe({
      next:data=>{
        this.TodoArr=data
      },
      error:err=>{
        console.log(err)
      }
    })
  }
Emiteeddata(data:Itodo){
this.TodoArr.push(data)
}
}
