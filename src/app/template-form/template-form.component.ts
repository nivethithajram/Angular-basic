import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-template-form',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './template-form.component.html',
  styleUrl: './template-form.component.css'
})
export class TemplateFormComponent {
  
 user = {
    name: '',
    email: '',
    gender: '',
    country: '',
    password: '',
    confirmPassword: '',
    terms: false
  };

  countries = ['India', 'USA', 'UK'];

  submitForm(form: NgForm) {
    if (form.valid) {
      console.log('Form submitted:', this.user);
      alert('Form submitted successfully!');
      form.resetForm();
    }
  }

  resetForm(form: NgForm) {
    form.resetForm();
  }
}
