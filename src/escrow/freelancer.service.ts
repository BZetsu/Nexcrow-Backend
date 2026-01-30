import { Injectable, Logger } from '@nestjs/common';
import { GenericService } from 'src/common/providers/generic.service';
import { IFreelancerDocument } from './freelancer.interface';
import { Freelancer } from './freelancer.schema';
import { InjectModel } from '@nestjs/mongoose';
import { FilterQuery, Model } from 'mongoose';
import { UpstashCacheService } from '../common/providers/upstash-cache.service';

@Injectable()
export class FreelancerService extends GenericService<IFreelancerDocument> {
  private readonly logger = new Logger(FreelancerService.name);

  constructor(
    @InjectModel(Freelancer.name) private freelanceModel: Model<IFreelancerDocument>,
    private cacheService: UpstashCacheService,
  ) {
    super(freelanceModel);
  }

  // Override findAll to add caching for freelancer application listings
  override async findAll(filter: FilterQuery<IFreelancerDocument>): Promise<any> {
    const cacheKey = `freelancer:list:${JSON.stringify(filter)}`;

    // Check cache
    const cached = await this.cacheService.get(cacheKey);
    if (cached) {
      this.logger.log(`✅ Cache hit: ${cacheKey}`);
      return cached;
    }

    // Cache miss - query database
    const result = await super.findAll(filter);

    // Cache for 1 minute
    if (result) {
      await this.cacheService.set(cacheKey, result, 60);
      this.logger.log(`💾 Cached freelancer list: ${cacheKey}`);
    }

    return result;
  }

  async getAllFreelancerApplyWithCheckedFalse() {
    return await this.freelanceModel.find({ checked: false }).sort({ createdAt: 'desc' });
  }

  async updateFreelancerApplyCheckedFalseToTrue() {
    return await this.freelanceModel.updateMany({ checked: false }, { checked: true });
  }

  async deleteFreelancerApplyWithCheckedFalse() {
    return await this.freelanceModel.deleteMany({ checked: false });
  }
}
