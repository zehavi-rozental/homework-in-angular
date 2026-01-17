import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-form',
  standalone: true,
  imports: [FormsModule,NgIf, ReactiveFormsModule],
  templateUrl: './form.component.html',
  styleUrl: './form.component.css'
})
export class FormComponent {
  visitForm:FormGroup;

  constructor(private fb:FormBuilder){
    this.visitForm=fb.group({
      date:['',[Validators.required]],
      customerName:['',[Validators.required]],
      address:['',[Validators.required]],
      city:['',[Validators.required]],
      phonNumber:['',[Validators.required,Validators.minLength(9), Validators.maxLength(10)]],
      reason:['',[Validators.required]],
      billNumber:[''],
      problemDesciption:['',[Validators.required]]
    })
  }
  isNew(){
  if(this.visitForm.get('reason')?.value=='התקנת מוצר חדש')
  this.visitForm.get('billNumber')?.setValidators([Validators.required])
  else
  this.visitForm.get('billNumber')?.setValidators([])
  }
  isValid(){
    if (this.visitForm.invalid) {
       this.visitForm.reset();
    } 
 }
}
