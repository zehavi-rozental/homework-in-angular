import { Component } from '@angular/core';
import { NgForOf, NgIf, NgStyle } from '@angular/common';


@Component({
  selector: 'app-directive',
  standalone: true,
  imports: [NgForOf, NgIf, NgStyle],
  templateUrl: './directive.component.html',
  styleUrl: './directive.component.css'
})
export class DirectiveComponent {
// subject:string="";
// mark:number=0;
marks=[{subject:"Geography", mark:99},{subject:"Math", mark:95},{subject:"Phisica", mark:89},
  {subject:"Psychology", mark:37},{subject:"English", mark:100}]
}
