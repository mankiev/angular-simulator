import { NgClass, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Component, OnInit, OnDestroy } from '@angular/core';

import { Colors } from '../enums/Color';
import { Collection } from "./collection";
import { IAdvantage } from "../interfaces/IAdvantage";

import "./training"



@Component({
  selector: 'app-root',
  imports: [NgClass, FormsModule, DatePipe],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit, OnDestroy {
  
// 1. Публичные свойства для шаблона

users = new Collection("memory", "", ["Ali", "Ahmed", "Said"]);
price = new Collection("localStorage", "price", [200, 400, 500]);
  
// Данные страницы
logoTitle: string = "румтибет";
aboutHikeDescription: string = 
  `Его корни уходят в один фрагмент классической латыни 45 года н.э., то есть более двух тысячелетий назад. 
  Ричард МакКлинток, профессор латыни из колледжа Hampden-Sydney, штат Вирджиния, взял одно из самых 
  странных слов в Lorem Ipsum, "consectetur"и занялся его поисками в классической латинской литературе.`;
  
tourProgramDescription: string = 
  `Его корни уходят в один фрагмент классической латыни 45 года н.э., то есть более двух тысячелетий назад. 
  Ричард МакКлинток, профессор латыни из колледжа`;
  
advantages: IAdvantage[] = [
  {
    id: 1,
    title: "Опытный гид",
    description: `Для современного мира базовый вектор развития 
    предполагает независимые способы реализации соответствующих условий активизации`,
    icon: "experienced-guide",
    backgroundClass: "mint"
  },
  {
    id: 2,
    title: "Безопасный поход",
    description: `Для современного мира базовый вектор развития 
    предполагает независимые способы реализации соответствующих условий активизации`,
    icon: "safe-hiking",
    backgroundClass: "lavender"
  },
  {
    id: 3,
    title: "Лояльные цены",
    description: `Для современного мира базовый вектор развития 
    предполагает независимые способы реализации соответствующих условий активизации`,
    icon: "loyal-prices",
    backgroundClass: "cream"
  }
]

// Поля формы
selectedTour: string = "";
selectedTourDate: string = "";
selectedTourParticipants: string = "";

// Таймер даты
currentDate = new Date();
isTimerVisible: boolean = true;


// Загрузка страницы
isLoadingIconVisible: boolean = true;

// Счетчик
count: number = 0;

// Live-input
liveInput: string = '';

// 2. Приватные свойства
private timerId!: ReturnType<typeof setInterval>;
private loadingTimeoutId!: ReturnType<typeof setTimeout>;

// 3. Lifecycle hooks
ngOnInit(): void {
  this.saveLastVisit();
  
  this.saveCountVisit();
  
  this.timerId = setInterval(() => {
    this.currentDate = new Date();
  }, 1000);
  
  this.loadingTimeoutId = 
  setTimeout(() => {
  this.isLoadingIconVisible = false;
}, 2000);

}

ngOnDestroy(): void {
  clearInterval(this.timerId);
  clearTimeout(this.loadingTimeoutId);
}
  
// 4. Публичные методы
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


// 5. Приватные методы
private checkColors(color: string): boolean {
  return Object.values(Colors).includes(color as Colors);
}

private saveLastVisit() {
  localStorage.setItem('lastVisit', new Date().toISOString())
}

private saveCountVisit() {
  const visit = Number(localStorage.getItem('countVisit'));
  localStorage.setItem('countVisit', String(visit + 1))
}

}



