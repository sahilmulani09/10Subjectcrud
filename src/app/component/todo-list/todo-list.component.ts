import { Component, Input, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { Itodo } from 'src/app/module/iterface';
import { TodoService } from 'src/app/services/todo.service';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {

  constructor(
    private _service : TodoService
  ) { }
@Input()tododata!:Itodo[]
  ngOnInit() {
}

OnEdit(todo:Itodo){
  this._service.setEditTodo(todo)
}


 OnDelete(id:String){
  this._service.Removetodo(id).subscribe({
  next: data => {
console.log(data);
  },
  error: err => {
    console.log(err);
  }
})
}
}



