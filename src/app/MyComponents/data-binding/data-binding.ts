import { Component, HostListener } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-data-binding',
  imports: [FormsModule,RouterOutlet,RouterLink],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.css'
})
export class DataBinding {
  name:string = "Abc";
  color:string = "bg-success";
  username:string = "";
  n:string = "";
  title:string = "Angular Learning"

 user(){
   this.username = this.n;
   alert("Submit Successfully");
  }

  onchange(){
    alert("You can change the city");
  }
   @HostListener('window:scroll')
   onScroll(){
    alert("OnScrolling");
   }

   @HostListener('contextmenu')
   onRightClick(){
    event?.preventDefault();
   }
}
