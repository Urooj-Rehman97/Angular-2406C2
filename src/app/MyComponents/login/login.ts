import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
 userObj = {
  "useremail" : "",
  "userpass" : ""
 }
 
 router = inject(Router)
 login(){
  if(this.userObj.useremail == "admin@gmail.com" && this.userObj.userpass == "admin123"){
   alert("Login Successfully");
   localStorage.setItem("userEmail", this.userObj.useremail);
   this.router.navigateByUrl("basic");
  }else{
    alert("Invalid Credentials");
  }
 }

}
