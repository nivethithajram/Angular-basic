import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { pureFruits } from "../CustomPipe/pure.pipe";
import { impureFruits } from "../CustomPipe/impure.file";

@Component({
  selector: 'app-pipes',
  standalone: true,
  imports: [CommonModule, pureFruits, impureFruits],
  templateUrl: './pipes.component.html',
  styleUrl: './pipes.component.css'
})
export class PipesComponent {
  fruits = ['apple','mango']

  addArray(){
    this.fruits.push('orange')
  }

  addItems(){
    this.fruits = [...this.fruits,'orange']
  }

}
