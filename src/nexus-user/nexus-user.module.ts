import { Module } from '@nestjs/common';
import { NexusUserService } from './nexus-user.service';
import { NexusUserController } from './nexus-user.controller';
import { NexusUser, nexusUserSchema } from './nexus-user.schema';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [MongooseModule.forFeature([{ name: NexusUser.name, schema: nexusUserSchema }])],
  controllers: [NexusUserController],
  providers: [NexusUserService],
  exports: [NexusUserService],
})
export class NexusUserModule {}
