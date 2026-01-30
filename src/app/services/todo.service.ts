import { Injectable } from '@angular/core';
import { User } from '../const/data';
import { Itodo } from '../module/iterface';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TodoService {

todos:Array<Itodo>=User

private editTodo$ : Subject<Itodo> = new Subject<Itodo>()
editTodoObs$ :Observable<Itodo> = this.editTodo$.asObservable()

constructor() { }
 
fetchTodo():Observable<Itodo[]>{
  return of(this.todos)
}

setEditTodo(todo : Itodo){
  this.editTodo$.next(todo)
}

Addtodo(todo:Itodo){
  return of(todo)
}

EditTodo(todo: Itodo){
  console.log(todo)
}
  
Update(todo:Itodo){
  let getindex=this.todos.findIndex(t => t.id === todo.id)
  this.todos[getindex]=todo
}


Removetodo(id:String){
  let getindex = this.todos.findIndex(A=> A.id === id)
  let todos = this.todos.splice(getindex,1)
  return of(todos[0])
 
}



}
