import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HeaderInterface } from '../../../interfaces/header.interface';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
logoTitle: string = "румтибет";
currentDate = new Date();
isTimerVisible: boolean = true;
count: number = 0;
headerItems: HeaderInterface[] = [
  {
    id: 1,
    link: "/",
    text: "Главная"
  },
  {
    id: 2,
    link: "/users",
    text: "Пользователи"
  },
]

private timerId!: ReturnType<typeof setInterval>;
ngOnInit(): void {
  this.timerId = setInterval(() => {
    this.currentDate = new Date();
  }, 1000);
}
ngOnDestroy(): void {
  clearInterval(this.timerId);
}

incrementCount(): void {
  this.count++;
}
decrementCount(): void {
  if (this.count > 0) {
    this.count--;
  }
}
toggleDisplay(): void {
  this.isTimerVisible = !this.isTimerVisible;
}
}
