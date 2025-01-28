import { Module } from '@nestjs/common';
import { EscrowService } from './escrow.service';
import { EscrowController } from './escrow.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Escrow, escrowSchema } from './escrow.schema';
import { Freelancer, freelancerSchema } from './freelancer.schema';
import { FreelancerService } from './freelancer.service';
import { FreelancerController } from './freelancer.controller';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Escrow.name, schema: escrowSchema },
      { name: Freelancer.name, schema: freelancerSchema },
    ]),
  ],
  controllers: [EscrowController, FreelancerController],
  providers: [EscrowService, FreelancerService],
  exports: [EscrowService, FreelancerService],
})
export class EscrowModule {}
