import { MessageType } from "../enums/Message";

export interface IMessage {
  id: string;
  type: MessageType;
  text: string;
}