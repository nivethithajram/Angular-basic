import { Directive, ElementRef, HostBinding, HostListener } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  standalone: true,
})
export class HighlightDirective {
  constructor(private el: ElementRef) {}

  toggled= false;
//  used in directive component
  @HostListener('mouseenter') 
  onEnter(): void {
    this.el.nativeElement.style.backgroundColor = 'lightgreen';
  }

  @HostListener('mouseleave') 
  onLeave(): void {
    this.el.nativeElement.style.backgroundColor = '';
  }

    @HostListener('click')
  toggleActive() {
    this.toggled = !this.toggled;
    this.el.nativeElement.style.backgroundColor = this.toggled ? 'yellow' : '';
  }

  @HostBinding('class.btcolor') isActive = true;

  @HostBinding('style.backgroundColor') bg = 'blue';
}
