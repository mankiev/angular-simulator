import { Injectable, signal, Signal, WritableSignal } from "@angular/core";

import { IMessage } from "../interfaces/message.interface";
import { MessageType } from "../enums/Message";

@Injectable({
  providedIn: "root"
})
export class MessageService {
  private _messages: WritableSignal<IMessage[]> = signal<IMessage[]>([]);
  messages: Signal<IMessage[]> = this._messages.asReadonly();
  
  closeMessage(id: string): void {
    this._messages.update(messages => messages.filter(message => message.id !== id));
  }
  showWarn(text: string): void {
    this.addMessage(MessageType.WARN, text)
  }
  showError(text: string): void {
    this.addMessage(MessageType.ERROR, text)
  }
  showSuccess(text: string): void {
    this.addMessage(MessageType.SUCCESS, text)
  }
  showInfo(text: string): void {
    this.addMessage(MessageType.INFO, text)
  }
  
  private addMessage(type: MessageType, text: string): void {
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
}