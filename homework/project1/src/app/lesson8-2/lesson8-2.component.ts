import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
@Component({
  selector: 'app-lesson8-2',
  standalone: true,
  imports: [NgFor],
  templateUrl: './lesson8-2.component.html',
  styleUrls: ['./lesson8-2.component.css']
})
export class Lesson82Component {
customer=[
{id: 1, name: 'יוסי כהן', age: 30},
{id: 2, name: 'רוני לוי', age: 25},
{id: 3, name: 'דוד ישראלי', age: 40},
{id: 4, name: 'מיכל פרץ', age: 35}, 
{id: 5, name: 'יעל ברק', age: 28}
];

}
