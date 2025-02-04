import { Document } from 'mongoose';

export interface ISignature {
  signature: string;
  address: string;
}

export interface ISignatureDocument extends ISignature, Document {}
