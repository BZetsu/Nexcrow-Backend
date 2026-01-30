import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { EscrowStatus, IEscrow } from './escrow.interface';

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
export class Escrow implements IEscrow {
  @Prop({ default: null })
  contactName: string;

  @Prop({ default: null })
  deadline: number;

  @Prop({ default: null })
  amount: string;

  @Prop({ default: null })
  telegramLink: string;

  @Prop()
  materials?: string;

  @Prop({ required: true })
  description: string;

  @Prop({ required: true })
  escrowAddress: string;

  @Prop()
  freelancerAddress?: string;

  @Prop()
  recipientAddress?: string; // 🎯 Direct contract: Intended recipient (set at creation)

  @Prop({ default: false })
  private?: boolean;

  @Prop({ default: null })
  submission: string;

  @Prop()
  checked: boolean;

  @Prop()
  signature: string;

  @Prop({ default: EscrowStatus.Pending })
  status: string;
}

export const escrowSchema = SchemaFactory.createForClass(Escrow);
