import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { INotification } from './notification.interface';

@Schema({
  timestamps: true,
  toJSON: {
    virtuals: true,
    transform: (doc, ret) => {
      delete ret._id;
      delete ret.__v;
      return ret;
    },
  },
})
export class Notification implements INotification {
  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  body: string;

  @Prop({ default: null })
  sender: string;

  @Prop({ required: true })
  recipient: string;

  @Prop({ default: false })
  read: boolean;
}

export const notificationSchema = SchemaFactory.createForClass(Notification);
