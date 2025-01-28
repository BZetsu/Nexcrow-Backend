import { INexusUserDocument } from './nexus-user.interface';
import { Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { NexusUser } from './nexus-user.schema';
import { InjectModel } from '@nestjs/mongoose';
import { GenericService } from 'src/common/providers/generic.service';

@Injectable()
export class NexusUserService extends GenericService<INexusUserDocument> {
  constructor(@InjectModel(NexusUser.name) private nexusUserModel: Model<INexusUserDocument>) {
    super(nexusUserModel); // Pass the model to the GenericService constructor
  }

  async getAllUserWithCheckedFalse() {
    return await this.nexusUserModel.find({ checked: false }).sort({ createdAt: 'desc' });
  }

  async updateUsersCheckedFalseToTrue() {
    return await this.nexusUserModel.updateMany(
      { checked: false },
      { checked: true },
      { new: true },
    );
  }

  async deleteUsersWithCheckedFalse() {
    return await this.nexusUserModel.deleteMany({ checked: false });
  }
}
