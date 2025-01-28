import { Injectable } from '@nestjs/common';
import { GenericService } from 'src/common/providers/generic.service';
import { IFreelancerDocument } from './freelancer.interface';
import { Freelancer } from './freelancer.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

@Injectable()
export class FreelancerService extends GenericService<IFreelancerDocument> {
  constructor(@InjectModel(Freelancer.name) private freelanceModel: Model<IFreelancerDocument>) {
    super(freelanceModel); // Pass the model to the GenericService constructor
  }

  async getAllFreelancerApplyWithCheckedFalse() {
    return await this.freelanceModel.find({ checked: false }).sort({ createdAt: 'desc' });
  }

  async updateFreelancerApplyCheckedFalseToTrue() {
    return await this.freelanceModel.updateMany(
      { checked: false },
      { checked: true },
      { new: true },
    );
  }

  async deleteFreelancerApplyWithCheckedFalse() {
    return await this.freelanceModel.deleteMany({ checked: false });
  }
}
