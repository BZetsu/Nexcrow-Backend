import { Injectable } from '@nestjs/common';
import { GenericService } from 'src/common/providers/generic.service';
import { IEscrowDocument } from './escrow.interface';
import { Escrow } from './escrow.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

@Injectable()
export class EscrowService extends GenericService<IEscrowDocument> {
  constructor(@InjectModel(Escrow.name) bucketModel: Model<IEscrowDocument>) {
    super(bucketModel); // Pass the model to the GenericService constructor
  }
}
