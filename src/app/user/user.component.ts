import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent {
  constructor(private router: Router) {}
    users = [
    { id: 1, name: 'Alice' },
    { id: 2, name: 'Bob' }
  ];

  goToUser(userId: number) {
    // Navigate to the 'user' route with the user ID as a parameter
    this.router.navigate(['/user', userId]);
  }

}
