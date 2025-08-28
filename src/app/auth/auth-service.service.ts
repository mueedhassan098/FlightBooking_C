import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthServiceService {

  constructor() { }

  currentUser?:User;

  loginUser(user:User){
    console.log("User Logged In:", user.email) 
    this.currentUser=user
  }
}
interface User {
  email:string
}