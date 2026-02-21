import { Component } from '@angular/core';

@Component({
  selector: 'app-customers-list',
  templateUrl: './customers-list.component.html',
  styleUrls: ['./customers-list.component.css']
})
export class CustomersListComponent {
  customers = [
    { id: 1, name: 'Yossi', phone: '050-1111111' },
    { id: 2, name: 'Dana', phone: '050-2222222' }
  ];
}
