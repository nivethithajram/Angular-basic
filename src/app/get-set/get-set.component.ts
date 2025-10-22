import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-get-set',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './get-set.component.html',
  styleUrl: './get-set.component.css'
})
export class GetSetComponent {
  _firstName= '';
  _secondName= '';
  get firstName(): string{
    return this._firstName;
  }
  set firstName(value: string){
    this._firstName = value.toUpperCase();
  }
  get secondName(): string{
    return this._secondName;
  }
  set secondName(value: string){
    this._secondName = value.toUpperCase();
    console.log('value')
  }

  get fullName(){
    return `${this._firstName} ${this._secondName}`.trim()
  }

}
