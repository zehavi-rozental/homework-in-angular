import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-subject',
  standalone: true,
  imports: [],
  templateUrl: './subject.component.html',
  styleUrl: './subject.component.css'
})
export class SubjectComponent {

  constructor(private router:Router)
  {

  }
  
  navigateDetails(subjectId:number){
    //ניתוב דרך הקוד
    //this.router.navigate(['/subject-details']);
    // שליחת פרמטר
    this.router.navigate(['/subject-details', {subjectId: subjectId}]);

  }

}
