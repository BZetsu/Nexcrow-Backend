import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { DurableApproval } from './durable-approval.schema';
import { IDurableApprovalDocument } from './durable-approval.schema';
import { EncryptionService } from '../common/providers/encryption.service';

export interface StoreDurableApprovalDto {
  escrowAddress: string;
  applicationAddress: string;
  nonceAccount: string;
  serializedTransaction: string;
  clientAddress: string;
}

@Injectable()
export class DurableApprovalService {
  constructor(
    @InjectModel(DurableApproval.name)
    private durableApprovalModel: Model<IDurableApprovalDocument>,
    private encryptionService: EncryptionService,
  ) {}

  async storeDurableApproval(dto: StoreDurableApprovalDto): Promise<IDurableApprovalDocument> {
    // Encrypt the transaction before storing
    const encryptedTransaction = this.encryptionService.encrypt(dto.serializedTransaction);

    const durableApproval = new this.durableApprovalModel({
      escrowAddress: dto.escrowAddress,
      applicationAddress: dto.applicationAddress,
      nonceAccount: dto.nonceAccount,
      encryptedTransaction,
      clientAddress: dto.clientAddress,
      used: false,
      createdAt: new Date(),
    });

    return await durableApproval.save();
  }

  async findByApplicationAddress(applicationAddress: string): Promise<IDurableApprovalDocument | null> {
    return await this.durableApprovalModel.findOne({ applicationAddress, used: false });
  }

  async markAsUsed(applicationAddress: string): Promise<void> {
    await this.durableApprovalModel.updateOne(
      { applicationAddress },
      { used: true, usedAt: new Date() },
    );
  }

  async getDecryptedTransaction(applicationAddress: string): Promise<string | null> {
    const approval = await this.findByApplicationAddress(applicationAddress);
    if (!approval) return null;

    // Decrypt and return the transaction
    return this.encryptionService.decrypt(approval.encryptedTransaction);
  }
}
