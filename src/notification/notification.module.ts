import { Module } from '@nestjs/common';
import { NotificationService } from './notification.service';
import { NotificationController } from './notification.controller';
import { Notification, notificationSchema } from './notification.schema';
import { MongooseModule } from '@nestjs/mongoose';
import { NexusUserService } from 'src/nexus-user/nexus-user.service';

@Module({
  imports: [MongooseModule.forFeature([{ name: Notification.name, schema: notificationSchema }])],
  controllers: [NotificationController],
  providers: [NotificationService, NexusUserService],
})
export class NotificationModule {}
