import { DatePipe, JsonPipe, UpperCasePipe } from '@angular/common';
import { Component } from '@angular/core';
import { NaPipe } from '../../PIPES/na-pipe';

@Component({
  selector: 'app-pipes',
  imports: [UpperCasePipe,DatePipe,JsonPipe,NaPipe],
  templateUrl: './pipes.html',
  styleUrl: './pipes.css'
})
export class Pipes {
coursename:string = "angular";
currentDate:Date = new Date();

student:any = {
  "StdId":123,
  "StdName":"Abc"
}

address:string = "";
}
