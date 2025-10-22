import { AfterContentChecked, AfterContentInit, AfterViewChecked, AfterViewInit, Component, DoCheck, Input, OnChanges, OnDestroy, OnInit, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-lifecycle-child',
  standalone: true,
  imports: [],
  templateUrl: './lifecycle-child.component.html',
  styleUrl: './lifecycle-child.component.css'
})
export class LifecycleChildComponent  implements
  OnInit, OnChanges, DoCheck,
  AfterContentInit, AfterContentChecked,
  AfterViewInit, AfterViewChecked, OnDestroy {

  @Input() message = '';

  constructor() {
    console.log('Child: constructor');
  }

  ngOnChanges(changes: SimpleChanges) {
    console.log('Child: ngOnChanges', changes);
  }

  ngOnInit() {
    console.log('Child: ngOnInit');
  }

  ngDoCheck() {
    console.log('Child: ngDoCheck');
  }

  ngAfterContentInit() {
    console.log('Child: ngAfterContentInit');
  }

  ngAfterContentChecked() {
    console.log('Child: ngAfterContentChecked');
  }

  ngAfterViewInit() {
    console.log('Child: ngAfterViewInit');
  }

  ngAfterViewChecked() {
    console.log('Child: ngAfterViewChecked');
  }

  ngOnDestroy() {
    console.log('Child: ngOnDestroy');
  }
}
