import { Component, Input } from '@angular/core';
import { NgIf, NgStyle } from '@angular/common';

@Component({
  selector: 'app-lesson3-child',
  standalone: true,
  imports: [NgStyle, NgIf],
  templateUrl: './lesson3-child.component.html',
  styleUrls: ['./lesson3-child.component.css']
})
export class Lesson3ChildComponent {
  @Input() electricDetails: any;
}
