import { BadRequestException, Injectable } from '@nestjs/common';
import { GenericService } from 'src/common/providers/generic.service';
import { IEscrowDocument } from './escrow.interface';
import { Escrow } from './escrow.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

@Injectable()
export class EscrowService extends GenericService<IEscrowDocument> {
  constructor(@InjectModel(Escrow.name) private escrowModel: Model<IEscrowDocument>) {
    super(escrowModel);
  }
  async getAllEscrowWithCheckedFalse() {
    return await this.escrowModel.find({ checked: false }).sort({ createdAt: 'desc' });
  }

  async updateEscrowCheckedFalseToTrue() {
    return await this.escrowModel.updateMany({ checked: false }, { checked: true }, { new: true });
  }

  async deleteEscrowWithCheckedFalse() {
    return await this.escrowModel.deleteMany({ checked: false });
  }
}
