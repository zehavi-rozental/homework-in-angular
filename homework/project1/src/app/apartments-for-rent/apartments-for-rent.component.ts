import { NgFor } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-apartments-for-rent',
  standalone: true,
  imports: [NgFor],
  templateUrl: './apartments-for-rent.component.html',
  styleUrl: './apartments-for-rent.component.css'
})
export class ApartmentsForRentComponent {
  apartmentsForRent = [
    { id: 1, address: 'רחוב השכירות 1, תל אביב', price: 6500, size: 75, rooms: 3 },
    { id: 2, address: 'רחוב השכירות 2, ירושלים', price: 4800, size: 60, rooms: 2 },
    { id: 3, address: 'רחוב השכירות 3, חיפה', price: 5500, size: 80, rooms: 3 },
    { id: 4, address: 'רחוב השכירות 4, ראשון לציון', price: 5200, size: 70, rooms: 2 },
    { id: 5, address: 'רחוב השכירות 5, באר שבע', price: 4500, size: 65, rooms: 2 }
  ];
}
