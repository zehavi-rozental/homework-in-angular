import { NgFor } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-apartments-for-vacation',
  standalone: true,
  imports: [NgFor],
  templateUrl: './apartments-for-vacation.component.html',
  styleUrl: './apartments-for-vacation.component.css'
})
export class ApartmentsForVacationComponent {
  apartmentsForVacation = [
    { id: 1, address: 'רחוב הנופש 1, אילת', price: 1200, size: 60, rooms: 2 },
    { id: 2, address: 'רחוב הנופש 2, תל אביב', price: 1500, size: 75, rooms: 3 },
    { id: 3, address: 'רחוב הנופש 3, חיפה', price: 1000, size: 55, rooms: 2 },
    { id: 4, address: 'רחוב הנופש 4, ירושלים', price: 1300, size: 70, rooms: 3 },
    { id: 5, address: 'רחוב הנופש 5, נהריה', price: 1100, size: 65, rooms: 2 }
  ];
}
