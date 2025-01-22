import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Notification } from './notification.schema';
import { GenericService } from '../common/providers/generic.service';
import { INotificationDocument } from './notification.interface';

@Injectable()
export class NotificationService extends GenericService<INotificationDocument> {
  constructor(
    @InjectModel(Notification.name) private notificationModel: Model<INotificationDocument>,
  ) {
    super(notificationModel);
  }
}
