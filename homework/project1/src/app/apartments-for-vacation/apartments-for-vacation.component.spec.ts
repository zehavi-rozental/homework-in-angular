import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApartmentsForVacationComponent } from './apartments-for-vacation.component';

describe('ApartmentsForVacationComponent', () => {
  let component: ApartmentsForVacationComponent;
  let fixture: ComponentFixture<ApartmentsForVacationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApartmentsForVacationComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ApartmentsForVacationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
