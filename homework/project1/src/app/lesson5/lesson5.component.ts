import { Component, OnInit } from '@angular/core';
import { NgFor } from '@angular/common';
import { Lesson5ChildComponent } from './lesson5-child.component';

@Component({
  selector: 'app-lesson5',
  standalone: true,
  imports: [Lesson5ChildComponent, NgFor],
  templateUrl: './lesson5.component.html',
  styleUrls: ['./lesson5.component.css']
})
export class Lesson5Component implements OnInit {
  nameParent1: string = "זהבי";
  nameParent2: string = "אילה";
  nameParent3: string = "לאה";
  sum_of_second = 0;
  sum = 0;

  listTask = [{ description: 'לימוד ', status: 'חדש', isUgercy: 11, date: new Date() },
  { description: 'אנגולר', status: 'חדש', isUgercy: 12, date: new Date() },
  { description: 'C#', status: 'בביצוע', isUgercy: 15, date: new Date() },
  { description: 'NODE', status: 'הסתיים', isUgercy: 10, date: new Date() },
  { description: 'אלגוריתמים', status: 'חדש', isUgercy: 14, date: new Date() },
  { description: 'זילברברג', status: 'הסתיים', isUgercy: 4, date: new Date() },
  { description: 'ארוחת ערב', status: 'הסתיים', isUgercy: 7, date: new Date() },
  { description: 'שינה', status: 'בביצוע', isUgercy: 9, date: new Date() }
  ];

  ngOnInit(): void {
    this.sum = 0;
    this.listTask.forEach(element => {
      this.sum += element.isUgercy;
    });

  }

  onTimerStopped(seconds: number) {
    this.sum_of_second += Number(seconds) || 0;
    console.log('Timer stopped, seconds:', seconds, 'total sum:', this.sum_of_second);
  }

  changeStatus(e: any) {
    this.sum = 0;
    this.listTask.forEach(element => {
      this.sum += element.isUgercy;
    });
    console.log(e);
    let ind = this.listTask.indexOf(e);
    if (ind > -1) {
      this.listTask[ind] = e;
    }
    else alert("לא נמצא")
  }
}
