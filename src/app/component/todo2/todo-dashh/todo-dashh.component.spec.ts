import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TodoDashhComponent } from './todo-dashh.component';

describe('TodoDashhComponent', () => {
  let component: TodoDashhComponent;
  let fixture: ComponentFixture<TodoDashhComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TodoDashhComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TodoDashhComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
