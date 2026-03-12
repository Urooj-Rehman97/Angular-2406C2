import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-crud',
  imports: [FormsModule],
  templateUrl: './crud.html',
  styleUrl: './crud.css'
})
export class Crud {
userId = "";
http = inject(HttpClient);


ngOnInit(){
  this.fetch();
}

UserObj:{username:String , useremail:String } = {username:"", useremail: ""};

insert(uservalue:{username:String,useremail:String}){
  if(this.userId == ""){
    this.http.post("https://angular2406c2-default-rtdb.firebaseio.com/uservalue.json", uservalue).subscribe((result:any)=>{
      alert("Data Insert Successfully");
      this.clearform();
      this.fetch();
  
  
 
  }) 
//Edit record
}else{
    this.http.put("https://angular2406c2-default-rtdb.firebaseio.com/uservalue/"+this.userId+".json", uservalue).subscribe((result:any)=>{
      alert("Data Update Successfully");
      this.clearform();
      this.fetch();

    })
  }
}

userList = [{id:'', un: '', ue:''}]

//fetch record
fetch(){
  this.http.get("https://angular2406c2-default-rtdb.firebaseio.com/uservalue.json").subscribe((result:any)=>{
   this.userList = [];
   for(const key in result){
    const value = result[key];
    this.userList.push({id:key, un:value.userName, ue:value.userEmail});
   }
  })
}
clearform(){
  this.userId = "";
  this.UserObj.username = "";
  this.UserObj.useremail = "";
}


//update Record

update(id:any){
  this.http.get("https://angular2406c2-default-rtdb.firebaseio.com/uservalue/"+id+".json").subscribe((res:any)=>{
    this.UserObj.username = res.userName;
    this.UserObj.useremail = res.userEmail;
    this.userId = id;
  });
}

//delete record
del(id:any){
  this.http.delete("https://angular2406c2-default-rtdb.firebaseio.com/uservalue/"+id+".json").subscribe((res:any)=>{
    alert("Data Deleted Successfully");
    this.fetch();
  });
}

}
