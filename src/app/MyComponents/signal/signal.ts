import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-signal',
  imports: [],
  templateUrl: './signal.html',
  styleUrl: './signal.css'
})
export class Signal {
  
  CourseName:String = "Angular Learning";

  Semester = signal<String>("DISM");
  Counter = signal<number>(0);

  constructor(){

    setTimeout(()=>{
      // this.Semester = signal("HDSE-I");
      this.Semester.set("HDSE-I");

    }, 5000);

  
  }
  increment(){
    this.Counter.set(this.Counter()+1);
  }
}
