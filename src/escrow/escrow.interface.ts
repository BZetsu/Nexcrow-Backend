import { Document } from 'mongoose';

export interface IEscrow {
  contactName: string; // from init_escrow
  deadline: number; // i64 in Rust, mapped to number
  amount: string; // u64 in Rust, use BigInt for large numbers
  telegramLink: string;
  materials?: string; // will be added later
  description: string;
  escrowAddress: string; // from anchorWallet.publicKey.toBase58()
  freelancerAddress?: string; // from freelancerApply (accepted freelancer)
  recipientAddress?: string; // 🎯 Direct contract: Intended recipient (set at creation)
  private?: boolean; // boolean, will be added later
  submission: string;

  checked: boolean;
  signature: string;

  status: string;
  startedAt?: Date; // Timestamp when escrow was started
}

export enum EscrowStatus {
  Expired = 'expired',
  Terminated = 'terminated',
  Disputed = 'disputed',
  Pending = 'pending',
  Done = 'done',
  InProgress = 'in_progress',
}

export interface IEscrowDocument extends IEscrow, Document {}
