import { Injectable } from "@angular/core";

import { IMessage } from "../interfaces/message.interface";
import { MessageType } from "../enums/Message";
import { BehaviorSubject } from "rxjs";

@Injectable({
  providedIn: "root"
})
export class MessageService {
  private messagesSubject = new BehaviorSubject<IMessage[]>([]);
  messages$ = this.messagesSubject.asObservable();
  
  closeMessage(id: string): void {
    const messages = this.messagesSubject.getValue();
    const updatedMessages = messages.filter(message => message.id !== id);
    this.messagesSubject.next(updatedMessages);
  }
  showWarn(text: string): void {
    this.addMessage(MessageType.WARN, text);
  }
  showError(text: string): void {
    this.addMessage(MessageType.ERROR, text);
  }
  showSuccess(text: string): void {
    this.addMessage(MessageType.SUCCESS, text);
  }
  showInfo(text: string): void {
    this.addMessage(MessageType.INFO, text);
  }
  
  private addMessage(type: MessageType, text: string): void {
    const id: string = crypto.randomUUID();
    
    const newMessage: IMessage = {
      id,
      type,
      text
    }
    
    const messages: IMessage[] = this.messagesSubject.getValue();
    
    this.messagesSubject.next([newMessage, ...messages]);
    
    setTimeout(() => {
      this.closeMessage(id);
    }, 5000);
  }
}