import { Injectable } from '@angular/core';
import { BehaviorSubject, delay, take, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class LoaderService {
private loaderSubject = new BehaviorSubject(false);
loader$ = this.loaderSubject.asObservable();

showLoader(): void {
  this.loaderSubject.next(true)
}
hideLoader(): void {
  this.loaderSubject.next(false);
}
}


