import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterOutlet,RouterLink,RouterLinkActive],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
 constructor(private router: Router) {}

 onClick() {
    // Navigate to the 'about' route
    this.router.navigate(['/about']);
  }

  onClickfeature1(){
    // Navigate to the 'feature1' route
    this.router.navigate(['/home/feature1']);
  }
}
