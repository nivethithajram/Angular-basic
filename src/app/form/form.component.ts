import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './form.component.html',
  styleUrl: './form.component.css'
})
export class FormComponent {
  constructor(private router: Router) {}
  name = '';
  savedName = '';

  get isDirty(): boolean {
    if (this.name !== this.savedName){
      return true;
    } else {
      return false;     
    }
  }

  save(): void {
    this.savedName = this.name;
    alert('Changes saved!');
  }

  gotoHome(){
    if (this.isDirty) {
      if (confirm('You have unsaved changes. Leave anyway?')) {
        return;
      }
    }
    else{
      this.router.navigate(['/home']);
    }
    

  }

}
