import { Component } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  constructor(private authservice: AuthService, private router: Router) { }
  login(){
    this.authservice.login();
    // Navigate to the home page after login
    this.router.navigate(['/dashboard']);
  }
}
