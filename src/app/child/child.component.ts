import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-child',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './child.component.html',
  styleUrl: './child.component.css'
})
export class ChildComponent {

  @Input() message = '';

  @Input() productList: { name: string; price: number }[] = [];

  @Output() sendData = new EventEmitter<{ messages: string; items: { name: string }[] }>();

  messages = 'Hello from Child!';
  items = [
    { name: 'Item 1' },
    { name: 'Item 2' },
    { name: 'Item 3' }
  ];

  emitToParent() {
    this.sendData.emit({ messages: this.messages, items: this.items });
  }
}
