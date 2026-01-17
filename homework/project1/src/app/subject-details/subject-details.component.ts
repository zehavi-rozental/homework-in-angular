import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-subject-details',
  standalone: true,
  imports: [ ],
  templateUrl: './subject-details.component.html',
  styleUrl: './subject-details.component.css'
})
export class SubjectDetailsComponent {
  id:number = 0;
  constructor(private activateRoute: ActivatedRoute)
  {
    //קבלת פרמטרים שנשלחו בניתוב
    let i= activateRoute.snapshot.paramMap.get('subjectId');
    alert(i)
  }

}
