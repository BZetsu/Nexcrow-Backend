import { Injectable, Logger } from '@nestjs/common';
import { GenericService } from 'src/common/providers/generic.service';
import { IEscrowDocument } from './escrow.interface';
import { Escrow } from './escrow.schema';
import { InjectModel } from '@nestjs/mongoose';
import { FilterQuery, Model } from 'mongoose';
import { UpstashCacheService } from '../common/providers/upstash-cache.service';

@Injectable()
export class EscrowService extends GenericService<IEscrowDocument> {
  private readonly logger = new Logger(EscrowService.name);

  constructor(
    @InjectModel(Escrow.name) private escrowModel: Model<IEscrowDocument>,
    private cacheService: UpstashCacheService,
  ) {
    super(escrowModel);
  }

  // Override findAll to add caching for escrow listings
  override async findAll(filter: FilterQuery<IEscrowDocument>): Promise<any> {
    const cacheKey = `escrow:list:${JSON.stringify(filter)}`;

    // Check cache
    const cached = await this.cacheService.get(cacheKey);
    if (cached) {
      this.logger.log(`✅ Cache hit: ${cacheKey}`);
      return cached;
    }

    // Cache miss - query database
    const result = await super.findAll(filter);

    // Cache for 1 minute (escrows update frequently)
    if (result) {
      await this.cacheService.set(cacheKey, result, 60);
      this.logger.log(`💾 Cached escrow list: ${cacheKey}`);
    }

    return result;
  }

  // Override findOne to add caching for individual escrow lookups
  override async findOne(filter: FilterQuery<IEscrowDocument>): Promise<any> {
    const cacheKey = `escrow:${filter.escrowAddress || JSON.stringify(filter)}`;

    // Check cache
    const cached = await this.cacheService.get(cacheKey);
    if (cached) {
      this.logger.log(`✅ Cache hit: ${cacheKey}`);
      return cached;
    }

    // Cache miss - query database
    const escrow = await super.findOne(filter);

    // Cache for 2 minutes
    if (escrow) {
      await this.cacheService.set(cacheKey, escrow, 120);
      this.logger.log(`💾 Cached escrow: ${cacheKey}`);
    }

    return escrow;
  }

  // Override update to invalidate cache
  override async update(id: string, updateDto: Partial<IEscrowDocument>) {
    const updated = await super.update(id, updateDto);

    if (updated) {
      // Invalidate individual escrow cache
      const cacheKey = `escrow:${(updated as unknown as IEscrowDocument).escrowAddress}`;
      await this.cacheService.del(cacheKey);
      this.logger.log(`🗑️ Cache invalidated: ${cacheKey}`);

      // Note: List caches will expire naturally within 1 minute
    }

    return updated;
  }

  async getAllEscrowWithCheckedFalse() {
    return await this.escrowModel.find({ checked: false }).sort({ createdAt: 'desc' });
  }

  async updateEscrowCheckedFalseToTrue() {
    return await this.escrowModel.updateMany({ checked: false }, { checked: true });
  }

  async deleteEscrowWithCheckedFalse() {
    return await this.escrowModel.deleteMany({ checked: false });
  }
}
