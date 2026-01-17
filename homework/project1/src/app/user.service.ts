import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  // Observable - כדי שקומפוננטות אחרות יוכלו להאזין לשינויים
   private userName$ = new BehaviorSubject<string>('');
  
  setUserName(name: string) {
    this.userName$.next(name);
  }
  
  getUserName() {
    return this.userName$.value;
  }
}
