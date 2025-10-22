import { Component } from '@angular/core';
import { LifecycleChildComponent } from "../lifecycle-child/lifecycle-child.component";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-lifecycle-parent',
  standalone: true,
  imports: [LifecycleChildComponent,CommonModule],
  templateUrl: './lifecycle-parent.component.html',
  styleUrl: './lifecycle-parent.component.css'
})
export class LifecycleParentComponent {
  showChild = true;
  message = 'Initial Message';

  toggleChild() {
    this.showChild = !this.showChild;
  }

  changeMessage() {
    this.message = 'Message Updated';
  }
}
