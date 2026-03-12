import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-struture-directive',
  imports: [CommonModule,FormsModule],
  templateUrl: './struture-directive.html',
  styleUrl: './struture-directive.css'
})
export class StrutureDirective {
  div1IsActive:boolean = false;
  firstValue:string = "";
  secondValue:string = "";
  message:string = "";
  bgColor:string="";
  courses:string[] = [
    "Angular",
    "SQL Server",
    "C#",
    "ASP.NET",
    "eProject"
  ]


  showDiv1(){
    this.div1IsActive = true
  }

  hideDiv1(){
    this.div1IsActive = false
  }

  checkValue(){
    if(this.firstValue == this.secondValue){
      this.message = "First Value is Equal to Second Value";
      this.bgColor = "bg-success";
    }else{
      this.message = "FirstValue is not Equal to SecondValue";
      this.bgColor = "bg-danger";
    }
  }
}
