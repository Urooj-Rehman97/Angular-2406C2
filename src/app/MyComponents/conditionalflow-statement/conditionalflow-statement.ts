import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NaPipe } from '../../PIPES/na-pipe';
import { Copypaste } from '../../Directives/copypaste';

@Component({
  selector: 'app-conditionalflow-statement',
  imports: [FormsModule,CommonModule,NaPipe,Copypaste],
  templateUrl: './conditionalflow-statement.html',
  styleUrl: './conditionalflow-statement.css'
})
export class ConditionalflowStatement {
 isVisible:boolean = false;
 day:string = "";
 days:string[] = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
 ]
  
 student:any[]=[
  {"StdId":121, "StdName":"Abc", "StdEmail":"abc@gmail.com", "isRegister": false},
  {"StdId":122,  "StdEmail":"xyz@gmail.com", "isRegister": false},
  {"StdId":123, "StdName":"Mno", "StdEmail":null, "isRegister": false},
  {"StdId":124, "StdName":"Pqr", "StdEmail":"", "isRegister": true}
 ]
  
 show(){
  this.isVisible = true;
 }

}
