// login.component.ts

import { Component,OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit{
  username: string;
  password: string;
  newUsername: string;
  email: string;
  newPassword: string;
  showRegisterForm = false;

  constructor(private router:Router) {
    this.username = '';
    this.password = '';
    this.newUsername = '';
    this.email = '';
    this.newPassword = '';
  }

  login() {
    console.log('Logging in with:', this.username, this.password);
  }

  register() {
    console.log('Registering with:', this.newUsername, this.email, this.newPassword);
  }

  showRegister() {
    this.showRegisterForm = true;
  }

  showLogin() {
    this.showRegisterForm = false;
  }
  
  ngOnInit(): void {
    
  }
  onLoginClick()
  {
    this.router.navigateByUrl('/homee')
  }
  

}
