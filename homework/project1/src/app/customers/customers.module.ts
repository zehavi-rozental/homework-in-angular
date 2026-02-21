import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CustomersListComponent } from './list/customers-list.component';
import { CustomerCardComponent } from './card/customer-card.component';
import { AppointmentsModule } from '../appointments/appointments.module';

@NgModule({
  declarations: [CustomersListComponent, CustomerCardComponent],
  imports: [CommonModule, AppointmentsModule],
  exports: [CustomersListComponent, CustomerCardComponent]
})
export class CustomersModule {}
