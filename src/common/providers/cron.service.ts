import { Injectable } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { EscrowService } from 'src/escrow/escrow.service';
import { FreelancerService } from 'src/escrow/freelancer.service';
import { NexusUserService } from 'src/nexus-user/nexus-user.service';

@Injectable()
export class CronService {
  constructor(
    private readonly nexusUserService: NexusUserService,
    private readonly escrowService: EscrowService,
    private readonly freelancerApplyService: FreelancerService,
  ) {}
  // Run this task at 12 AM every day
  @Cron(CronExpression.EVERY_10_MINUTES)
  handleCron() {
    // this.nexusUserService.updateUsersCheckedFalseToTrue();
    // this.nexusUserService.deleteUsersWithCheckedFalse();
    // this.escrowService.updateEscrowStatus();
    // this.freelancerApplyService.getAllFreelancerApplyWithCheckedFalse();
    // this.freelancerApplyService.updateFreelancerApplyCheckedFalseToTrue();
    // this.freelancerApplyService.deleteFreelancerApplyWithCheckedFalse();
    // this.escrowService.updateEscrowCheckedFalseToTrue();
    // this.escrowService.deleteEscrowWithCheckedFalse();
    // this.escrowService.getAllEscrowWithCheckedFalse();
    // console.log('Running a task every 12 hours');
  }
}
