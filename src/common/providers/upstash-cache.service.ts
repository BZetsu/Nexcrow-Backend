import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Redis } from '@upstash/redis';

@Injectable()
export class UpstashCacheService {
  private readonly logger = new Logger(UpstashCacheService.name);
  private redis: Redis | null = null;
  private enabled: boolean = false;

  constructor(private configService: ConfigService) {
    this.initializeRedis();
  }

  private initializeRedis() {
    const redisConfig = this.configService.get('redis');

    if (redisConfig?.type === 'upstash') {
      try {
        this.redis = new Redis({
          url: redisConfig.url,
          token: redisConfig.token,
        });
        this.enabled = true;
        this.logger.log('✅ Upstash Redis connected (FREE tier - Render optimized)');
      } catch (error) {
        this.logger.error(`❌ Upstash Redis connection failed: ${error.message}`);
      }
    } else {
      this.logger.warn('⚠️ Upstash not configured, caching disabled');
    }
  }

  async get<T>(key: string): Promise<T | null> {
    if (!this.enabled || !this.redis) return null;

    try {
      const value = await this.redis.get(key);
      if (!value) return null;
      
      // Upstash automatically parses JSON
      return value as T;
    } catch (error) {
      this.logger.error(`Redis GET error for ${key}: ${error.message}`);
      return null;
    }
  }

  async set(key: string, value: any, ttlSeconds?: number): Promise<boolean> {
    if (!this.enabled || !this.redis) return false;

    try {
      if (ttlSeconds) {
        await this.redis.setex(key, ttlSeconds, JSON.stringify(value));
      } else {
        await this.redis.set(key, JSON.stringify(value));
      }
      return true;
    } catch (error) {
      this.logger.error(`Redis SET error for ${key}: ${error.message}`);
      return false;
    }
  }

  async del(key: string): Promise<boolean> {
    if (!this.enabled || !this.redis) return false;

    try {
      await this.redis.del(key);
      return true;
    } catch (error) {
      this.logger.error(`Redis DEL error for ${key}: ${error.message}`);
      return false;
    }
  }

  async incr(key: string): Promise<number> {
    if (!this.enabled || !this.redis) return 0;

    try {
      return await this.redis.incr(key);
    } catch (error) {
      this.logger.error(`Redis INCR error for ${key}: ${error.message}`);
      return 0;
    }
  }

  async expire(key: string, seconds: number): Promise<boolean> {
    if (!this.enabled || !this.redis) return false;

    try {
      await this.redis.expire(key, seconds);
      return true;
    } catch (error) {
      this.logger.error(`Redis EXPIRE error for ${key}: ${error.message}`);
      return false;
    }
  }

  async exists(key: string): Promise<boolean> {
    if (!this.enabled || !this.redis) return false;

    try {
      const result = await this.redis.exists(key);
      return result === 1;
    } catch (error) {
      this.logger.error(`Redis EXISTS error for ${key}: ${error.message}`);
      return false;
    }
  }

  isEnabled(): boolean {
    return this.enabled;
  }
}
