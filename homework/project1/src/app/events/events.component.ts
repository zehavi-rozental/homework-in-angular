import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-events',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './events.component.html',
  styleUrl: './events.component.css'
})
export class EventsComponent {

  title = 'חורף בריא';
  text='';
message:string='';
  changeTitle(e : any){
    this.title="קיץ עבר"
  }
  str='';

  //קבלת הארוע
  keyText(e:any)
  {
    alert("enter clicked")
    this.str=this.str+e.key;
  }

  mailAddress="";
  englishLetters=['q','w','e','r','t','y','u','i','o','p','a','s','d','f','g','h','j','k','l','z','x','c','v','b','n','m'];
  hebrewLetters=['/','','ק','ר','א','ט','ו','ן','ם','פ','ש','ד','ג','כ','ע','י','ח','ל','ך','ז','ס','ב','ה','נ','מ','צ'];

  changeMail(event:any)
  {
    let letter=event.key;
    let index=this.hebrewLetters.indexOf(letter) ;
    if(index> -1)
    {
      letter = this.englishLetters[index];      
    }
    this.mailAddress +=letter


  }
showMessage(){
   this.message = "יש למלא כתובת מייל";
}
rMessage(){
   this.message = "";
}
keyEnter(e:any)
  {
    alert("enter clicked")
    this.str=this.mailAddress;
  }
complete(){
  this.mailAddress+="@gmail.com"
}
}
