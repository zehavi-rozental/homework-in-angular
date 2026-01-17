import { Component, Input } from '@angular/core';
import { NgIf, NgStyle } from '@angular/common';

@Component({
  selector: 'app-lesson1-child',
  standalone: true,
  imports: [NgIf, NgStyle],
  templateUrl: './lesson1-child.component.html',
  styleUrls: ['./lesson1-child.component.css']
})
export class Lesson1ChildComponent {
  @Input() nameChild: any;
  @Input() taskDetails: any;
}
