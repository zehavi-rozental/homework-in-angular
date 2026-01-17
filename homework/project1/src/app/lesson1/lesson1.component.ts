import { Component, OnInit } from '@angular/core';
import { NgFor } from '@angular/common';
import { Lesson1ChildComponent } from './lesson1-child.component';

@Component({
  selector: 'app-lesson1',
  standalone: true,
  imports: [Lesson1ChildComponent, NgFor],
  templateUrl: './lesson1.component.html',
  styleUrls: ['./lesson1.component.css']
})
export class Lesson1Component implements OnInit {
  nameParent1: string = "זהבי";
  nameParent2: string = "אילה";
  nameParent3: string = "לאה";

  listTask = [{ description: 'לימוד ', status: 'חדש', isUgercy: true, date: new Date() },
  { description: 'אנגולר', status: 'חדש', isUgercy: true, date: new Date() },
  { description: 'C#', status: 'בביצוע', isUgercy: true, date: new Date() },
  { description: 'NODE', status: 'הסתיים', isUgercy: true, date: new Date() },
  { description: 'אלגוריתמים', status: 'חדש', isUgercy: false, date: new Date() },
  { description: 'זילברברג', status: 'הסתיים', isUgercy: true, date: new Date() },
  { description: 'ארוחת ערב', status: 'הסתיים', isUgercy: true, date: new Date() },
  { description: 'שינה', status: 'בביצוע', isUgercy: true, date: new Date() }
  ];

  ngOnInit(): void {

  }
}
