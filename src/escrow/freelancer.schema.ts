import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { IFreelancer } from './freelancer.interface';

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
export class Freelancer implements IFreelancer {
  @Prop({ default: null })
  contactName: string;

  @Prop({ default: Date.now() })
  createdAtUTC: number;

  @Prop({ default: null })
  amount: string;

  // @Prop({ default: null })
  // telegramLink: string;

  // @Prop()
  // materials?: string;

  @Prop({ required: true })
  description: string;

  @Prop({ required: true })
  escrowAddress: string;

  @Prop()
  freelancerAddress?: string;

  @Prop({ required: true })
  applicationAddress: string;

  // @Prop({ default: false })
  // private?: boolean;

  @Prop({ default: 'default' })
  status: string;

  @Prop({ default: null })
  deadline: number;

  @Prop({ default: null })
  timeZone: string;

  @Prop()
  checked: boolean;

  @Prop()
  signature: string;

  @Prop({ default: false })
  autoApproved?: boolean;

  @Prop()
  telegramUsername?: string;

  @Prop()
  approvedAt?: Date;
}

export const freelancerSchema = SchemaFactory.createForClass(Freelancer);
