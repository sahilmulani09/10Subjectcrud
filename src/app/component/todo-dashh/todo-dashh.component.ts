import { Component, OnInit } from '@angular/core';
import { Itodo } from 'src/app/module/iterface';
import { TodoService } from 'src/app/services/todo.service';

@Component({
  selector: 'app-todo-dashh',
  templateUrl: './todo-dashh.component.html',
  styleUrls: ['./todo-dashh.component.scss']
})
export class TodoDashhComponent implements OnInit {


  TodoArr:Itodo[] = []
  
  constructor(
    private _service : TodoService
  ) { }

  ngOnInit(): void {

    this._service.fetchTodo()
    .subscribe({
      next:data=>{
        this.TodoArr=data
      },
      error:err=>{ 
        console.log(err);
        
      }
    })
  }
  NewTodo(todo: Itodo) {
  this.TodoArr.unshift(todo);  
}

}
