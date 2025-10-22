import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { HighlightDirective } from '../Custom Directive/highlightDirective';

@Component({
  selector: 'app-directives',
  standalone: true,
  imports: [CommonModule,HighlightDirective],
  templateUrl: './directives.component.html',
  styleUrl: './directives.component.css'
})
export class DirectivesComponent {

  show = true;

  items = [
    {name: 'nivi',id:1},
    {name : 'hello', id:2}
  ]

  status = 'online';

  isActive = true;
  

}
