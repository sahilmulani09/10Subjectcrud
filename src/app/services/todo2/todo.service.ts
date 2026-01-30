import { Injectable } from '@angular/core';
import { Observable, of, Subject } from 'rxjs';
import { User } from 'src/app/const/data';
import { Itodo } from 'src/app/module/iterface';

@Injectable({
  providedIn: 'root'
})
export class TodoService01 {

  constructor() { }

  private editTodo$ : Subject<Itodo> = new Subject<Itodo>()
  edittedObss$:  Observable<Itodo> = this.editTodo$.asObservable()

TodoArr:Array<Itodo>=User

fetchdata():Observable<Itodo[]>{
  return of(this.TodoArr)
}

OnAdd(data:Itodo){
  return of(data)
}
Editedtodo(data:Itodo){
this.editTodo$.next(data)
}

OnUpdate(Todo:Itodo){
  let getindex = this.TodoArr.findIndex(a=> a.id === Todo.id)
  this.TodoArr[getindex]=Todo 
}


OnRemove(id:string){
  let getindex = this.TodoArr.findIndex(a => a.id === id)
  let TodoArr = this.TodoArr.splice(getindex ,1)
  return of(TodoArr[0])
}

}
