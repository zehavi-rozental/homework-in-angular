import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink } from '@angular/router';
//import { CreateDirectiveComponent } from './create-directive/create-directive.component';
import { TherapistsModule } from './therapists/therapists.module';
import { CustomersModule } from './customers/customers.module';
import { AppointmentsModule } from './appointments/appointments.module';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, TherapistsModule, CustomersModule, AppointmentsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  exampleAppointment = { date: '2026-02-21', time: '10:00', therapist: 'Dr. Cohen', client: 'Yossi' };
}