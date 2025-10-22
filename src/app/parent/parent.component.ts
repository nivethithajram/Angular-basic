import { Component } from '@angular/core';
import { ChildComponent } from '../child/child.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-parent',
  standalone: true,
  imports: [ChildComponent,CommonModule],
  templateUrl: './parent.component.html',
  styleUrl: './parent.component.css'
})
export class ParentComponent {
   parentMessage = 'Hello from Parent!';

  products = [
    { name: 'Laptop', price: 60000 },
    { name: 'Mobile', price: 20000 },
    { name: 'Tablet', price: 30000 }
  ];

    receivedMessage = '';
  receivedItems: { name: string }[] = [];

  handleChildData(data: { messages: string; items: { name: string }[] }) {
    this.receivedMessage = data.messages;
    this.receivedItems = data.items;
  }
}
