import { Component } from '@angular/core';

@Component({
  selector: 'app-therapists-list',
  templateUrl: './therapists-list.component.html',
  styleUrls: ['./therapists-list.component.css']
})
export class TherapistsListComponent {
  therapists = [
    { id: 1, name: 'Dr. Cohen', specialty: 'Hearing rehabilitation' },
    { id: 2, name: 'Ms. Levi', specialty: 'Pediatric audiology' }
  ];
}
