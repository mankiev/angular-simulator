import { Injectable, signal, Signal, WritableSignal } from "@angular/core";

import { IMessage } from "../interfaces/message.interface";
import { MessageType } from "../enums/Message";

@Injectable({
  providedIn: "root"
})
export class MessageService {
  private _messages: WritableSignal<IMessage[]> = signal<IMessage[]>([]);
  messages: Signal<IMessage[]> = this._messages.asReadonly();
  
  addMessage(type: MessageType, text: string): void {
    const id: string = crypto.randomUUID();
    
    const newMessage: IMessage = {
      id,
      type,
      text
    }
    
    this._messages.update(messages => [newMessage, ...messages]);
    
    setTimeout(() => {
      this.closeMessage(id)
    }, 5000);
  }
  
  closeMessage(id: string): void {
    this._messages.update(messages => messages.filter(message => message.id !== id));
  }
}