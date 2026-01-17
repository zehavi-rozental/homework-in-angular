import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Lesson81Component } from './lesson8-1.component';

describe('Lesson81Component', () => {
  let component: Lesson81Component;
  let fixture: ComponentFixture<Lesson81Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Lesson81Component]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(Lesson81Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
