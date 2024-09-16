import { Module } from '@nestjs/common';
import { EscrowService } from './escrow.service';
import { EscrowController } from './escrow.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Escrow, escrowSchema } from './escrow.schema';
import { Freelancer, freelancerSchema } from './freelancer.schema';
import { FreelancerService } from './freelancer.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Escrow.name, schema: escrowSchema },
      { name: Freelancer.name, schema: freelancerSchema },
    ]),
  ],
  controllers: [EscrowController],
  providers: [EscrowService, FreelancerService],
})
export class EscrowModule {}
