import { Test, TestingModule } from '@nestjs/testing';
import { NexusUserService } from './nexus-user.service';

describe('NexusUserService', () => {
  let service: NexusUserService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [NexusUserService],
    }).compile();

    service = module.get<NexusUserService>(NexusUserService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
