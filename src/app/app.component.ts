import { NgClass, DatePipe, DecimalPipe, CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Component, OnInit, OnDestroy, inject } from '@angular/core';

import { Colors } from '../enums/Color';
import { MessageType } from '../enums/Message';
import { Collection } from "./collection";
import { IAdvantage } from "../interfaces/IAdvantage";
import { IDestination } from '../interfaces/IDestination';
import { IBlog } from '../interfaces/IBlog';
import { MessageService } from '../services/message.service';
import { StorageService } from '../services/localStorage.service';

import "./training"



@Component({
  selector: 'app-root',
  imports: [NgClass, FormsModule, DatePipe, DecimalPipe, CommonModule],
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

destinations: IDestination[] = [
  {
    id: 1,
    image: "alpine-lake",
    alt: "Горное озеро",
    ratingValue: 4.9,
    title: "Озеро возле гор",
    href: "#",
    description: "романтическое приключение",
    price: 480
  },
  {
    id: 2,
    image: "starry-mountains",
    alt: "Горы под звёздным небом",
    ratingValue: 4.5,
    title: "Ночь в горах",
    href: "#",
    description: "в компании друзей",
    price: 500
  },
  {
    id: 3,
    image: "coastal-cliff",
    alt: "Скалистое побережье",
    ratingValue: 5.0,
    title: "Растяжка в горах",
    href: "#",
    description: "для тех, кто забоится о себе",
    price: 230
  }
]

blogs: IBlog[] = [
  {
    id: 1,
    image: "italy-coast",
    alt: "Разноцветные домики на скалистом берегу моря",
    title: "Красивая Италия, какая она в реальности?",
    description: `
    Для современного мира базовый вектор развития предполагает
    независимые способы реализации соответствующих условий активизации.`,
    date: "01/04/2023",
    href: "#"
  },
  {
    id: 2,
    image: "airplane-clouds",
    alt: "Крыло самолёта над облаками в ясную погоду",
    title: "Долой сомнения! Весь мир открыт для вас!",
    description: `
    Для современного мира базовый вектор развития предполагает
    независимые способы реализации соответствующих условий активизации
    ... независимые способы реализации соответствующих...`,
    date: "01/04/2023",
    href: "#"
  },
  {
    id: 3,
    image: "old-town-street",
    alt: "Узкая историческая улочка с башней в солнечный день",
    title: "Как подготовиться к путешествию в одиночку?",
    description: "Для современного мира базовый вектор развития предполагает",
    date: "01/04/2023",
    href: "#"
  },
  {
    id: 4,
    image: "taj-mahal",
    alt: "Белый мраморный мавзолей с куполом и минаретами",
    title: "Индия ... летим?",
    description: "Для современного мира базовый",
    date: "01/04/2023",
    href: "#"
  },
]

readonly messageService = inject(MessageService);

private readonly storageService = inject(StorageService);

readonly messageType = MessageType;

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

private saveLastVisit(): void {
  this.storageService.setItem('lastVisit', new Date().toISOString());
}

private saveCountVisit(): void {
  const visit = this.storageService.getItem<number>('countVisit') ?? 0;
  this.storageService.setItem('countVisit', visit + 1);
}
}