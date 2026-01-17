import { NgFor } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-apartment-for-sale',
  standalone: true,
  imports: [NgFor],
  templateUrl: './apartment-for-sale.component.html',
  styleUrl: './apartment-for-sale.component.css'
})
export class ApartmentForSaleComponent {
  apartmentsForSale = [
    { id: 1, address: 'רחוב הדוגמה 1, תל אביב', price: 2500000, size: 85, rooms: 3 },
    { id: 2, address: 'רחוב הדוגמה 2, ירושלים', price: 1800000, size: 70, rooms: 2 },
    { id: 3, address: 'רחוב הדוגמה 3, חיפה', price: 2200000, size: 90, rooms: 4 },
    { id: 4, address: 'רחוב הדוגמה 4, ראשון לציון', price: 2000000, size: 80, rooms: 3 },
    { id: 5, address: 'רחוב הדוגמה 5, באר שבע', price: 1600000, size: 65, rooms: 2 }
  ];
}
