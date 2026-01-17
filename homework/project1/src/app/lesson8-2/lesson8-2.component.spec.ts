import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Lesson82Component } from './lesson8-2.component';

describe('Lesson82Component', () => {
  let component: Lesson82Component;
  let fixture: ComponentFixture<Lesson82Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Lesson82Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Lesson82Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
