import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TherapistsListComponent } from './list/therapists-list.component';
import { TherapistCardComponent } from './card/therapist-card.component';
import { AppointmentsModule } from '../appointments/appointments.module';

@NgModule({
  declarations: [TherapistsListComponent, TherapistCardComponent],
  imports: [CommonModule, AppointmentsModule],
  exports: [TherapistsListComponent, TherapistCardComponent]
})
export class TherapistsModule {}
