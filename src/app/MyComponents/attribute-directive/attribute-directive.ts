import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-attribute-directive',
  imports: [CommonModule],
  templateUrl: './attribute-directive.html',
  styleUrl: './attribute-directive.css'
})
export class AttributeDirective {

  bgColor:string = "";
  style:any = {
    "color": "black",
    "background-Color" : "white"
  };

  setGreen(){
    this.bgColor = "bg-success"
  }
  setRed(){
    this.bgColor = "bg-danger"
  }
  custom(){
    this.bgColor = "box";
  }
  change(){
    this.style.color = "white";
    this.style['background-color'] = "black";
     
    
  }

}
