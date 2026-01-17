import { Component, OnInit } from '@angular/core';
import { NgFor } from '@angular/common';
import { Lesson3ChildComponent } from './lesson3-child.component';

interface Electronics {
  name: string;
  brand: string;
  description: string;
  price: number;
  discountPercentage: number;
  discountAmount?: number;
}

@Component({
  selector: 'app-lesson3',
  standalone: true,
  imports: [Lesson3ChildComponent, NgFor],
  templateUrl: './lesson3.component.html',
  styleUrls: ['./lesson3.component.css']
})
export class Lesson3Component implements OnInit {
  listElectronics: Electronics[] = [
    {
      name: 'מקרר',
      brand: 'LG',
      description: 'מקרר פריזר דיגיטלי',
      price: 4999,
      discountPercentage: 15
    },
    {
      name: 'מכונת כביסה',
      brand: 'Bosch',
      description: 'מכונת כביסה 9 ק"ג',
      price: 2599,
      discountPercentage: 20
    },
    {
      name: 'מייבש',
      brand: 'Whirlpool',
      description: 'מייבש כביסה עם חיישן',
      price: 2799,
      discountPercentage: 5
    },
    {
      name: 'כיריים',
      brand: 'Electrolux',
      description: 'כיריים אינדוקציה',
      price: 1999,
      discountPercentage: 12
    }
  ];

  ngOnInit(): void {
    for (let i = 0; i < this.listElectronics.length; i++) {
      const orig = this.listElectronics[i].price;
      const discount = orig * this.listElectronics[i].discountPercentage / 100;
      this.listElectronics[i].discountAmount = discount;
      this.listElectronics[i].price = orig - discount;
    }
  }
} 
