import { Injectable } from "@angular/core";

@Injectable({ providedIn: 'root' })

export class StorageService {
  
  
  setItem<T>(key: string, items: T): void {
    localStorage.setItem(key, JSON.stringify(items));
  }
  
  getItem<T>(key: string): T | null {
    const item = localStorage.getItem(key);
    if (item !== null) {
      return JSON.parse(item);
    }
    
    return null;
  }
  
  removeItem(key: string): void {
  localStorage.removeItem(key);
  }
  
  clearAll(): void {
    localStorage.clear();
  }
}