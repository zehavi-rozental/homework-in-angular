import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgIf, NgStyle } from '@angular/common';

@Component({
  selector: 'app-lesson5-child',
  standalone: true,
  imports: [NgIf, NgStyle],
  templateUrl: './lesson5-child.component.html',
  styleUrls: ['./lesson5-child.component.css']
})
export class Lesson5ChildComponent {
  @Input() nameChild: any;
  @Input() taskDetails: any;
  @Output() dataToParent = new EventEmitter<string>();
  @Output() setStatus = new EventEmitter<any>();
  @Output() timeOfTimer = new EventEmitter<number>();
  @Output() timerStopped = new EventEmitter<number>();

  sendToParent() {
    this.dataToParent.emit('hello');
  }
  changeStatusTask() {
    this.taskDetails.status = this.taskDetails.status == 'חדש' ? 'בביצוע' : 'הסתיים';
    this.taskDetails.isUgercy = 30;
    this.setStatus.emit(this.taskDetails);
  }

  second = 0;
  sum_of_second: any;

  start() {
    this.sum_of_second = setInterval(() => {
      this.second++;
      this.timeOfTimer.emit(this.second);
    }, 1000);
  }
  end() {
    clearInterval(this.sum_of_second);
    this.second = 0;
  }
  stopAndSend() {
    clearInterval(this.sum_of_second);
    this.timerStopped.emit(this.second);
    this.second = 0;
  }
}