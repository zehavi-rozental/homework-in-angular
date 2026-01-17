import { NgFor } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-lesson8-1',
  standalone: true,
  imports: [NgFor],
  templateUrl: './lesson8-1.component.html',
  styleUrls: ['./lesson8-1.component.css']
})
export class Lesson81Component {
  annualSummaryArray = [
    { year: 2021, revenue: 120000, expenses: 70000, ads: 8000, customers: 980, sales: 3200 },
    { year: 2022, revenue: 135000, expenses: 78000, ads: 9000, customers: 1100, sales: 3600 },
    { year: 2023, revenue: 148000, expenses: 82555, ads: 9555, customers: 1235, sales: 395 },
    { year: 2024, revenue: 162555, expenses: 88555, ads: 12555, customers: 1395, sales: 435 },
];
}