import { Injectable } from '@nestjs/common';
import { GenericService } from 'src/common/providers/generic.service';
import { IFreelancerDocument } from './freelancer.interface';
import { Freelancer } from './freelancer.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

@Injectable()
export class FreelancerService extends GenericService<IFreelancerDocument> {
  constructor(@InjectModel(Freelancer.name) bucketModel: Model<IFreelancerDocument>) {
    super(bucketModel); // Pass the model to the GenericService constructor
  }
}
