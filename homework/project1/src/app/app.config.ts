import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router'; 
import { FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatButtonModule } from '@angular/material/button';
// דרוש עבור אנימציות של רכיבי Angular Material; הוספה נחוצה לרוב רכיבי ה-Material

// מודולי Angular Material שנוספו לשימוש בקומפוננטות
import { MatExpansionModule } from '@angular/material/expansion'; // דרוש עבור MatExpansionPanel
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatListModule } from '@angular/material/list';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    importProvidersFrom(BrowserModule, BrowserAnimationsModule, FormsModule, MatExpansionModule, MatCheckboxModule, MatListModule, MatButtonModule)
  ]
};