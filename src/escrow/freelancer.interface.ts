import { Document } from 'mongoose';

export interface IFreelancer {
  contactName: string; // from init_escrow
  createdAtUTC: number; // i64 in Rust, mapped to number
  amount: string; // u64 in Rust, use BigInt for large numbers
  // telegramLink: string;
  // materials?: string; // will be added later
  description: string;
  escrowAddress: string; // from anchorWallet.publicKey.toBase58()
  freelancerAddress?: string; // from freelancerApply
  applicationAddress: string; //unique application address
  // private?: boolean; // boolean, will be added later
  status: string;
  deadline: number;
  timeZone: string;

  checked: boolean;
  signature: string;
  approvedAt?: Date; // Timestamp when application was approved
}

export interface IFreelancerDocument extends IFreelancer, Document {}
