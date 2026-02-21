import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-therapist-card',
  templateUrl: './therapist-card.component.html',
  styleUrls: ['./therapist-card.component.css']
})
export class TherapistCardComponent {
  @Input() therapist: any;
}
