import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateDirectiveComponent } from './create-directive.component';

describe('CreateDirectiveComponent', () => {
  let component: CreateDirectiveComponent;
  let fixture: ComponentFixture<CreateDirectiveComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateDirectiveComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CreateDirectiveComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
