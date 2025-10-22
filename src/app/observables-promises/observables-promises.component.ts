import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { firstValueFrom, Observable } from 'rxjs';

@Component({
  selector: 'app-observables-promises',
  standalone: true,
  imports: [],
  templateUrl: './observables-promises.component.html',
  styleUrl: './observables-promises.component.css'
})
export class ObservablesPromisesComponent implements OnInit {

  constructor(private http: HttpClient){}
  ngOnInit(): void {
    this.getUserData()
    throw new Error('Method not implemented.');
  }


//try catch error handling
  async getUserData(): Promise<any> {
  try {
    const data = await firstValueFrom(this.http.get('https://jsonplaceholder.typicode.com/todos/1'));
    console.log("User:", data);
    return data;
  } catch (err) {
    console.error("Failed to load user", err);
    throw err;
  }
}


}

  const obs$ = new Observable(obs => {
    obs.next("hello");
    obs.next("world")
  })

  obs$.subscribe(val => console.log("observales",val))

  const promise = new Promise((resolve, reject) => {
  setTimeout(() => resolve("Data loaded"), 1000);
});

promise.then(data => console.log("promises",data)).catch(err => console.error(err));

//promise example

function orderPizza(): Promise<string> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("🍕 Pizza delivered!");
    }, 2000);
  });
}

orderPizza().then(message => console.log("promise call",message));

//observable example
function trackPizzaOrder(): Observable<string> {
  return new Observable(observer => {
    observer.next("📝 Order received");
    setTimeout(() => observer.next("👨‍🍳 Pizza is being prepared"), 1000);
    setTimeout(() => observer.next("🚗 Out for delivery"), 2000);
    setTimeout(() => {
      observer.next("🍕 Pizza delivered!");
      observer.complete(); // done sending updates
    }, 3000);
  });
}

// Subscribe to updates
trackPizzaOrder().subscribe({
  next: (status) => console.log("observable call",status),
  complete: () => console.log("✅ Order process complete.")
});


//normal promise function vs await async

function getData(): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("✅ Data received!");
    }, 1000);
  });
}

// Using .then()
getData().then(result => {
  console.log("With .then():", result);
});

//using async await
async function useData() {
  const result = await getData();
  console.log("With async/await:", result);
}

useData();


