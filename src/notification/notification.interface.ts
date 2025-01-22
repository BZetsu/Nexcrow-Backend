import { Document } from 'mongoose';

export interface INotification {
  title: string;
  body: string;
  sender: string;
  recipient: string;
  read: boolean;
}

export interface INotificationDocument extends INotification, Document {}
