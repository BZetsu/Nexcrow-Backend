import { Test, TestingModule } from '@nestjs/testing';
import { NexusUserController } from './nexus-user.controller';
import { NexusUserService } from './nexus-user.service';

describe('NexusUserController', () => {
  let controller: NexusUserController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [NexusUserController],
      providers: [NexusUserService],
    }).compile();

    controller = module.get<NexusUserController>(NexusUserController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
