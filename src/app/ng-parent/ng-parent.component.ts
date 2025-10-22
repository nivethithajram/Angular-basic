import { AfterViewChecked, AfterViewInit, Component, ViewChild } from '@angular/core';
import { NgChildComponent } from "../ng-child/ng-child.component";
import { ChildComponent } from '../child/child.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ng-parent',
  standalone: true,
  imports: [NgChildComponent,CommonModule],
  templateUrl: './ng-parent.component.html',
  styleUrl: './ng-parent.component.css'
})
export class NgParentComponent implements AfterViewInit, AfterViewChecked {
  show = true;
  visible = false;
  isShow =  false;
  @ViewChild(NgChildComponent) child!: NgChildComponent;
  onClick(){
    this.child.changeMessage();
  }

  ngAfterViewInit(){
    console.log("After View loads");
  }

  ngAfterViewChecked(){
    console.log("after view content change detection");
  }

}
