import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-rxjs-operators',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './rxjs-operators.component.html',
  styleUrl: './rxjs-operators.component.css'
})
export class RxjsOperatorsComponent implements OnInit {
  constructor(private http: HttpClient){}
  users: any[] = [];
  error: any;
  data: any;
  combinedResult: any;
  ngOnInit(){

        combineLatest([
      this.http.get<any[]>('https://jsonplaceholder.typicode.com/users'),
      this.http.get<any[]>('https://jsonplaceholder.typicode.com/posts')
    ]).subscribe(([users, posts]) => {
      this.combinedResult = { users, posts };
      console.log("combinedLatest",this.combinedResult)
    });

    
        forkJoin([
      this.http.get<any[]>('https://jsonplaceholder.typicode.com/users'),
      this.http.get<any[]>('https://jsonplaceholder.typicode.com/posts')
    ]).subscribe(([users, posts]) => {
      this.combinedResult = { users, posts };
      console.log("forkjoin",this.combinedResult)
    });

    const users$ = this.http.get<any[]>('https://jsonplaceholder.typicode.com/users')
      .pipe(users => users);

    const posts$ = this.http.get<any[]>('https://jsonplaceholder.typicode.com/posts')
      .pipe(users => users);

    merge(users$, posts$).subscribe(result => {
      console.log("merge",result)
    });
    
    concat(users$, posts$).subscribe(result => {
      console.log("concat",result)
    });
this.http.get<any[]>('https://jsonplaceholder.typicode.com/users').pipe(
  map(users => users.map(user => ({
    name: user.name,
    email: user.email
  })))
).subscribe(data =>   {
  console.log("map of map",data)
  this.users = data
}
);

    this.http.get('https://jsonplaceholder.typicode.com/invalid-url').pipe(
      catchError(err => {
        this.error = 'Something went wrong!';
        return of(null); // fallback so the stream doesn't crash
      })
    ).subscribe(response => {
      if (response) this.data = JSON.stringify(response);
    });
  }
  }


import { combineLatest, concat, forkJoin, from, interval, merge, of } from 'rxjs';
import { catchError, concatMap, delay, distinct, map, mergeMap, switchMap, take } from 'rxjs/operators';

of('apple', 'banana', 'mango','apple')
  .pipe(
    distinct(), //removes duplicates
    map(fruit => fruit.toUpperCase())
  )
  .subscribe(result => console.log(result));

  interval(1000).pipe(
  take(5)
).subscribe(x => console.log(x));


//remove dupliactes
from([
  { id: 1, name: 'A' },
  { id: 2, name: 'B' },
  { id: 1, name: 'A again' }
]).pipe(
  distinct(user => user.id)
).subscribe(x => console.log(x));

//after 2 seconds it will print output
of('Hello after delay').pipe(
  delay(2000)
).subscribe(console.log);


from([1, 2, 3]).pipe(
  mergeMap(val => of(`Value: ${val}`).pipe(delay(1000)))
).subscribe(result => {
  console.log("mergeMap",result)
});

from([1, 2, 3]).pipe(
  switchMap(val => of(`Value: ${val}`).pipe(delay(1000)))
).subscribe(result => {
  console.log("switchMap",result)
});

from([1, 2, 3]).pipe(
  concatMap(val => of(`Value: ${val}`).pipe(delay(1000)))
).subscribe(result => {
  console.log("concatMap",result)
});



