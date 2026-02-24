import { Routes } from '@angular/router';
import { ApartmentForSaleComponent } from './apartment-for-sale/apartment-for-sale.component';
import { ApartmentsForRentComponent } from './apartments-for-rent/apartments-for-rent.component';
import { ApartmentsForVacationComponent } from './apartments-for-vacation/apartments-for-vacation.component';
import { LoginComponent } from './login/login.component';
import { SuccessComponent } from './success/success.component';
import { MaterialComponent } from './material/material.component';

// קל להחליף את הקומפוננטה הראשונה כאן בנתיב הריק
const defaultComponent = MaterialComponent;

export const routes: Routes = [
  { path: '', component: defaultComponent }, // שינוי קל כאן
  { path: 'for-sale', component: ApartmentForSaleComponent },
  { path: 'for-rent', component: ApartmentsForRentComponent },
  { path: 'for-vacation', component: ApartmentsForVacationComponent },
  { path: 'login', component: LoginComponent },
  { path: 'success', component: SuccessComponent },
  { path: 'material', component: MaterialComponent },
  { path: '**', redirectTo: '' }
];
