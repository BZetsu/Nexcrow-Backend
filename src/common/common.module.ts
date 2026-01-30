import { Global, Module } from '@nestjs/common';
import { UpstashCacheService } from './providers/upstash-cache.service';

@Global()
@Module({
  controllers: [],
  providers: [UpstashCacheService],
  exports: [UpstashCacheService],
})
export class CommonModule {}
