import { INexusUserDocument } from './nexus-user.interface';
import { Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { NexusUser } from './nexus-user.schema';
import { InjectModel } from '@nestjs/mongoose';
import { GenericService } from 'src/common/providers/generic.service';

@Injectable()
export class NexusUserService extends GenericService<INexusUserDocument> {
  constructor(@InjectModel(NexusUser.name) nexusUserModel: Model<INexusUserDocument>) {
    super(nexusUserModel); // Pass the model to the GenericService constructor
  }
}
