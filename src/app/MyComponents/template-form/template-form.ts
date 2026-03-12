import { Component, NgModule } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-template-form',
  imports: [FormsModule],
  templateUrl: './template-form.html',
  styleUrl: './template-form.css'
})
export class TemplateForm {
userobj:any = {
  "firstname": "",
  "lastname": "",
  "useremail": "",
  "city": "",
  "zipcode": "",
  "state": "",
  "terms": false
}

onSave(){
  debugger;
  const formValue = this.userobj
}
}
