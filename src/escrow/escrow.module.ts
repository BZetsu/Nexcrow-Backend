import { Module } from '@nestjs/common';
import { EscrowService } from './escrow.service';
import { EscrowController } from './escrow.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Escrow, escrowSchema } from './escrow.schema';

@Module({
  imports: [MongooseModule.forFeature([{ name: Escrow.name, schema: escrowSchema }])],
  controllers: [EscrowController],
  providers: [EscrowService],
})
export class EscrowModule {}
