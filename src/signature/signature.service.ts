import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Signature } from './signature.schema';
import { ISignatureDocument } from './signature.interface';
import { GenericService } from 'src/common/providers/generic.service';

@Injectable()
export class SignatureService extends GenericService<ISignatureDocument> {
  constructor(@InjectModel(Signature.name) private signatureModel: Model<ISignatureDocument>) {
    super(signatureModel);
  }
}
