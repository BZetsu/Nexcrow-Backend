import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { INexusUser } from './nexus-user.interface';

@Schema({
  timestamps: true,
  toJSON: {
    virtuals: true,
    transform: function (doc, ret) {
      delete ret._id;
      delete ret.__v;
      return ret;
    },
  },
})
export class NexusUser implements INexusUser {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  image: string;

  @Prop({ required: true })
  category: string;

  @Prop({ required: true, type: [String] })
  roles: string[];

  @Prop({ required: true })
  levelOfExpertise: string;

  @Prop({ required: true })
  paymentRatePerHour: string; // You can convert this to BigInt when handling large numbers

  @Prop({ required: true })
  profileOverview: string;

  @Prop({ required: true })
  others: string;

  @Prop({ required: true })
  negotiation: string;

  @Prop()
  portfolio?: string;

  @Prop()
  resume?: string;

  @Prop()
  tosp?: string;

  @Prop({ required: true })
  timezone: string;

  @Prop({ required: true })
  country: string;

  @Prop()
  twitter?: string;

  @Prop({ required: true })
  address: string; // From anchorWallet.publicKey.toBase58()

  @Prop({ required: true })
  userId: string; // From user.toBase58()

  @Prop()
  linkedin?: string; // Added in update_user

  @Prop()
  discordId?: string;

  @Prop()
  telegramId?: string;

  @Prop()
  website?: string;
}

export const nexusUserSchema = SchemaFactory.createForClass(NexusUser);
