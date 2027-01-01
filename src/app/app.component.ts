import { NgClass, DatePipe, DecimalPipe, CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Component, OnInit, OnDestroy, inject } from '@angular/core';

import { Colors } from '../enums/Color';
import { Collection } from "./collection";
import { StorageService } from '../services/localStorage.service';

import "./training"
import { HeaderComponent } from './shared/header/header.component';
import { FooterComponent } from './shared/footer/footer.component';
import { RouterOutlet } from '@angular/router';
import { MessageComponent } from './shared/message/message.component';
import { LoaderComponent } from './shared/loader/loader.component';


@Component({
  selector: 'app-root',
  imports: [FormsModule, CommonModule, HeaderComponent, FooterComponent, RouterOutlet, MessageComponent, LoaderComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit, OnDestroy {
users = new Collection("memory", "", ["Ali", "Ahmed", "Said"]);
price = new Collection("localStorage", "price", [200, 400, 500]);
logoTitle: string = "румтибет";
isLoadingIconVisible: boolean = true;

private readonly storageService = inject(StorageService);
private loadingTimeoutId!: ReturnType<typeof setTimeout>;

ngOnInit(): void {
  this.saveLastVisit();
  
  this.saveCountVisit();
  
  this.loadingTimeoutId = setTimeout(() => {
  this.isLoadingIconVisible = false;
}, 2000);
}
ngOnDestroy(): void {
  clearTimeout(this.loadingTimeoutId);
}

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