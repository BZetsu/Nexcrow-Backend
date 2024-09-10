import { Module } from '@nestjs/common';
import { NexusUserService } from './nexus-user.service';
import { NexusUserController } from './nexus-user.controller';

@Module({
  controllers: [NexusUserController],
  providers: [NexusUserService],
})
export class NexusUserModule {}
