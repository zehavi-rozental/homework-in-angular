import { NgIf, NgStyle } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-child',
  standalone: true,
  imports: [NgIf, NgStyle],
  templateUrl: './child.component.html',
  styleUrls: ['./child.component.css']
})
export class ChildComponent {
  @Input() nameChild: any;
  @Input() taskDetails: any;
  //פרמטר שמוגדר כפלט מסוג של ארוע שנשמלח
  @Output() dataToParent = new EventEmitter<string>();
  @Output() setStatus = new EventEmitter<any>();
  @Output() timeOfTimer = new EventEmitter<number>();
  // אירוע שנשלח ברגע שהמשתמש לוחץ על Stop עם משך הריצה בשניות
  @Output() timerStopped = new EventEmitter<number>();
  sendToParent() {

    // הפעלת הארוע ששולח להורה
    this.dataToParent.emit('hello');
  }
  changeStatusTask() {
    this.taskDetails.status = this.taskDetails.status == 'חדש' ? 'בביצוע' : 'הסתיים';
    this.taskDetails.isUgercy = 30;
    this.setStatus.emit(this.taskDetails);
  }

  second = 0;
  sum_of_second: any; // מזהה של setInterval


  start() {
    this.sum_of_second = setInterval(() => {
      this.second++;
      this.timeOfTimer.emit(this.second);
    }, 1000);

  }
  end() {
    // סיום רגיל (לא שולח אירוע)
    clearInterval(this.sum_of_second);
    this.second = 0;
  }

  // עצירה שמשדרת להורה את משך הזמן שהטיימר פעל
  stopAndSend() {
    clearInterval(this.sum_of_second);
    // שולחים את מספר השניות שנמדד
    this.timerStopped.emit(this.second);
    // מאפסים את הטיימר המקומי
    this.second = 0;
  }
}
