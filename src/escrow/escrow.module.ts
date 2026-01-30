import { Module } from '@nestjs/common';
import { EscrowService } from './escrow.service';
import { EscrowController } from './escrow.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Escrow, escrowSchema } from './escrow.schema';
import { Freelancer, freelancerSchema } from './freelancer.schema';
import { DurableApproval, durableApprovalSchema } from './durable-approval.schema';
import { FreelancerService } from './freelancer.service';
import { FreelancerController } from './freelancer.controller';
import { DurableApprovalService } from './durable-approval.service';
import { EncryptionService } from '../common/providers/encryption.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Escrow.name, schema: escrowSchema },
      { name: Freelancer.name, schema: freelancerSchema },
      { name: DurableApproval.name, schema: durableApprovalSchema },
    ]),
  ],
  controllers: [EscrowController, FreelancerController],
  providers: [EscrowService, FreelancerService, DurableApprovalService, EncryptionService],
  exports: [EscrowService, FreelancerService, DurableApprovalService],
})
export class EscrowModule {}
