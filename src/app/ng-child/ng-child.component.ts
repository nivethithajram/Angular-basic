import { AfterContentChecked, AfterContentInit, Component, ContentChild, ElementRef } from '@angular/core';

@Component({
  selector: 'app-ng-child',
  standalone: true,
  imports: [],
  templateUrl: './ng-child.component.html',
  styleUrl: './ng-child.component.css'
})
export class NgChildComponent implements AfterContentInit,AfterContentChecked {

  // this can be given as custom directive so that it can be used whenever want
  @ContentChild('title') el!: ElementRef;

  ngAfterContentInit() {
    console.log("on content load")
    this.el.nativeElement.style.color = 'blue';
  }

  ngAfterContentChecked() {
    console.log("checks content on every button click")
  }

  message = 'Welcome';

  changeMessage(){
    this.message = 'message changed'
  }

}
