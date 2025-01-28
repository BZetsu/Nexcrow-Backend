import { GenericService } from '../common/providers/generic.service';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { INotificationDocument } from './notification.interface';
import { Model } from 'mongoose';
import { Notification } from './notification.schema';
import { Response } from 'express';

@Injectable()
export class NotificationService extends GenericService<INotificationDocument> {
  constructor(
    @InjectModel(Notification.name) private notificationModel: Model<INotificationDocument>,
  ) {
    super(notificationModel);
  }

  async watchTableChanges(res: Response, changeStream: any, userId: string) {
    console.log('Watching notification model updates');
    // const data = JSON.stringify({ message: 'Hello, World! ' + Date.now() });

    // Listen for specific events
    changeStream.on('change', (change) => {
      switch (change.operationType) {
        case 'insert':
          // console.log('Document inserted:', change.fullDocument);
          if (change.fullDocument.recipient === userId)
            res.write(`data: ${JSON.stringify(change.fullDocument)}\n\n`);
          break;
        // case 'update':
        //   res.write(`data: ${data}\n\n`);
        //   console.log('Document updated:', change.updateDescription);
        //   break;
        // case 'replace':
        //   res.write(`data: ${data}\n\n`);
        //   console.log('Document replaced:', change.fullDocument);
        //   break;
        // case 'delete':
        //   res.write(`data: ${data}\n\n`);
        //   console.log('Document deleted:', change.documentKey);
        //   break;
        // case 'invalidate':
        //   res.write(`data: ${data}\n\n`);
        //   console.log('Change stream invalidated');
        //   break;
        // case 'drop':
        //   res.write(`data: ${data}\n\n`);
        //   console.log('Collection dropped');
        //   break;
        // case 'dropDatabase':
        //   res.write(`data: ${data}\n\n`);
        //   console.log('Database dropped');
        //   break;
        // case 'rename':
        //   res.write(`data: ${data}\n\n`);
        //   console.log('Collection renamed');
        //   break;
        default:
          // res.write(`data: ${data}\n\n`);
          console.log('Other change:', change);
      }
    });
  }
}
