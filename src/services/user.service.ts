import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, catchError, finalize, Observable, of, tap } from 'rxjs';

import { LoaderService } from './loader.service';
import { UserApiService } from './user-api.service';
import { MessageService } from './message.service';
import { IUser } from '../interfaces/user.interface';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private readonly loaderService = inject(LoaderService);
  private readonly userApiService = inject(UserApiService);
  private readonly messageService = inject(MessageService);
  
  private readonly usersSubject = new BehaviorSubject<IUser[]>([]);
  readonly users$ = this.usersSubject.asObservable();
  
  setUsers(users: IUser[]): void {
    this.usersSubject.next(users);
  }

  getUsers(): Observable<IUser[]> {
    return this.users$;
  }
  
  loadUsers(): Observable<IUser[]> {
    this.loaderService.showLoader();
    
    return this.userApiService.getUsers().pipe(
      tap(users => this.setUsers(users)),
      catchError(() => {
        this.messageService.showError('Ошибка при загрузке данных!');
        return of([]);
      }),
      finalize(() => this.loaderService.hideLoader())
    );
  }
}
