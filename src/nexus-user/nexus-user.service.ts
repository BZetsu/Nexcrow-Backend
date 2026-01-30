import { INexusUserDocument } from './nexus-user.interface';
import { Injectable, Logger } from '@nestjs/common';
import { Model } from 'mongoose';
import { NexusUser } from './nexus-user.schema';
import { InjectModel } from '@nestjs/mongoose';
import { GenericService } from 'src/common/providers/generic.service';
import { UpstashCacheService } from '../common/providers/upstash-cache.service';

@Injectable()
export class NexusUserService extends GenericService<INexusUserDocument> {
  private readonly logger = new Logger(NexusUserService.name);

  constructor(
    @InjectModel(NexusUser.name) private nexusUserModel: Model<INexusUserDocument>,
    private cacheService: UpstashCacheService,
  ) {
    super(nexusUserModel); // Pass the model to the GenericService constructor
  }

  // Override findOne to add caching
  override async findOne(filter: Record<string, unknown>): Promise<any> {
    const cacheKey = `user:${filter.address || filter._id || JSON.stringify(filter)}`;

    // Check cache first
    const cached = await this.cacheService.get<INexusUserDocument>(cacheKey);
    if (cached) {
      this.logger.log(`✅ Cache hit: ${cacheKey}`);
      return cached;
    }

    // Not in cache, query database
    const user = await this.nexusUserModel.findOne(filter).lean();

    // Cache for 5 minutes (300 seconds)
    if (user) {
      await this.cacheService.set(cacheKey, user, 300);
      this.logger.log(`💾 Cached user: ${cacheKey}`);
    }

    return user;
  }

  // Clear cache when user is updated
  override async update(id: string, data: Partial<INexusUserDocument>) {
    const updated = await super.update(id, data);

    if (updated) {
      // Invalidate cache
      const cacheKey = `user:${(updated as unknown as INexusUserDocument).address}`;
      await this.cacheService.del(cacheKey);
      this.logger.log(`🗑️ Cache invalidated: ${cacheKey}`);
    }

    return updated;
  }

  async getAllUserWithCheckedFalse() {
    return await this.nexusUserModel.find({ checked: false }).sort({ createdAt: 'desc' });
  }

  async updateUsersCheckedFalseToTrue() {
    return await this.nexusUserModel.updateMany(
      { checked: false },
      { checked: true },
    );
  }

  async deleteUsersWithCheckedFalse() {
    return await this.nexusUserModel.deleteMany({ checked: false });
  }

  // 🏆 Leaderboard with caching
  async getLeaderboard(limit: number = 50) {
    const cacheKey = `leaderboard:top${limit}`;

    // Check cache
    const cached = await this.cacheService.get(cacheKey);
    if (cached) {
      this.logger.log(`✅ Cache hit: ${cacheKey}`);
      return cached;
    }

    // Expensive query - sort by points/reputation
    const leaderboard = await this.nexusUserModel
      .find()
      .sort({ points: -1, createdAt: -1 })
      .limit(limit)
      .lean();

    // Cache for 5 minutes
    await this.cacheService.set(cacheKey, leaderboard, 300);
    this.logger.log(`💾 Cached leaderboard: ${cacheKey}`);

    return leaderboard;
  }

  // Clear leaderboard cache when user data changes significantly
  private async invalidateLeaderboard() {
    await this.cacheService.del('leaderboard:top50');
    await this.cacheService.del('leaderboard:top100');
    this.logger.log('🗑️ Leaderboard cache invalidated');
  }
}
