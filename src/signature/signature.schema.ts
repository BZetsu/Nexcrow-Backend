import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ISignature } from './signature.interface';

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
export class Signature implements ISignature {
  @Prop({ required: true })
  signature: string;

  @Prop({ required: true })
  address: string;
}

export const signatureSchema = SchemaFactory.createForClass(Signature);
