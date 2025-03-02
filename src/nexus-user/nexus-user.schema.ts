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
  @Prop({ default: null })
  name: string;

  @Prop({ default: null })
  image: string;

  @Prop()
  category: string;

  @Prop({ default: null, type: [String] })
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

  @Prop({ default: null })
  address: string; // From anchorWallet.publicKey.toBase58()

  @Prop({ default: null })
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

  @Prop()
  checked: boolean;

  @Prop()
  signature: string;

  @Prop({ default: 0 })
  points: number;
}

export const nexusUserSchema = SchemaFactory.createForClass(NexusUser);
