import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TasksDelete } from './tasks-delete';

describe('TasksDelete', () => {
  let component: TasksDelete;
  let fixture: ComponentFixture<TasksDelete>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TasksDelete]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TasksDelete);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
