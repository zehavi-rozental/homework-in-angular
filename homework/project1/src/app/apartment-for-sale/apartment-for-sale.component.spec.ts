import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApartmentForSaleComponent } from './apartment-for-sale.component';

describe('ApartmentForSaleComponent', () => {
  let component: ApartmentForSaleComponent;
  let fixture: ComponentFixture<ApartmentForSaleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApartmentForSaleComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ApartmentForSaleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
