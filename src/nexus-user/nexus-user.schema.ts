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

  @Prop()
  category: string;

  @Prop({ required: true, type: [String] })
  roles: string[];

  @Prop()
  levelOfExpertise: string;

  @Prop()
  paymentRatePerHour: string; // You can convert this to BigInt when handling large numbers

  @Prop()
  profileOverview: string;

  @Prop()
  others: string;

  @Prop()
  negotiation: string;

  @Prop()
  portfolio?: string;

  @Prop()
  resume?: string;

  @Prop()
  tosp?: string;

  @Prop({ default: null })
  timeZone: string;

  @Prop({ default: null })
  country: string;

  @Prop({ default: null })
  twitter?: string;

  @Prop({ default: false })
  isTwitterVerified: boolean;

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

  @Prop()
  email: string;
}

export const nexusUserSchema = SchemaFactory.createForClass(NexusUser);
