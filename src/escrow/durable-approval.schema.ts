import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export interface IDurableApproval {
  escrowAddress: string;
  applicationAddress: string;
  nonceAccount: string;
  encryptedTransaction: string; // Encrypted for security
  clientAddress: string;
  used: boolean;
  createdAt: Date;
  usedAt?: Date;
}

export interface IDurableApprovalDocument extends IDurableApproval, Document {}

@Schema({
  timestamps: true,
  toJSON: {
    virtuals: true,
    transform: function (_doc, ret: Record<string, unknown>) {
      delete ret._id;
      delete ret.__v;
      // Never expose the encrypted transaction in JSON responses
      delete ret.encryptedTransaction;
      return ret;
    },
  },
})
export class DurableApproval implements IDurableApproval {
  @Prop({ required: true, index: true })
  escrowAddress: string;

  @Prop({ required: true, unique: true, index: true })
  applicationAddress: string;

  @Prop({ required: true })
  nonceAccount: string;

  @Prop({ required: true })
  encryptedTransaction: string; // AES encrypted

  @Prop({ required: true })
  clientAddress: string;

  @Prop({ default: false })
  used: boolean;

  @Prop({ required: true, default: Date.now })
  createdAt: Date;

  @Prop()
  usedAt?: Date;
}

export const durableApprovalSchema = SchemaFactory.createForClass(DurableApproval);

// Index for quick lookups
durableApprovalSchema.index({ applicationAddress: 1, used: 1 });
durableApprovalSchema.index({ escrowAddress: 1 });
