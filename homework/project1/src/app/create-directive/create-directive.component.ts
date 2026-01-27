import { Component, Directive } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ColorDirectiveDirective } from '../color-directive.directive';

@Component({
  selector: 'app-create-directive',
  standalone: true,
  imports: [FormsModule, CommonModule, ColorDirectiveDirective],
  templateUrl: './create-directive.component.html',
  styleUrl: './create-directive.component.css'
})
export class CreateDirectiveComponent {
  //טופס
}
