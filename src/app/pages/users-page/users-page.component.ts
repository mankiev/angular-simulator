import { Component, inject, OnInit } from '@angular/core';
import { AsyncPipe } from '@angular/common';

import { UserService } from '../../../services/user.service';

@Component({
  selector: 'app-users-page',
  imports: [AsyncPipe],
  templateUrl: './users-page.component.html',
  styleUrl: './users-page.component.scss',
})
export class UsersPageComponent implements OnInit {
  private readonly userService = inject(UserService);
  
  readonly users$ = this.userService.getUsers();
  
  ngOnInit(): void {
    this.userService.loadUsers().subscribe();
  }
}
