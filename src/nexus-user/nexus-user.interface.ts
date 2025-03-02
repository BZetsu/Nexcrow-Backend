import { Document } from 'mongoose';

export interface INexusUser {
  email: string;
  name: string;
  image: string;
  category: string;
  roles: string[];
  levelOfExpertise: string;
  paymentRatePerHour: string; // use BigInt to handle large numbers
  profileOverview: string;
  others: string;
  negotiation: string;
  portfolio?: string;
  resume?: string;
  tosp?: string;
  timeZone: string;
  country: string;
  twitter?: string;
  address: string; // from anchorWallet.publicKey.toBase58()
  userId: string; // from user.toBase58()
  linkedin?: string; // added in update_user
  discordId?: string;
  telegramId?: string;
  website?: string;

  isTwitterVerified: boolean;

  checked: boolean;
  signature: string;

  points: number;
}

export interface INexusUserDocument extends INexusUser, Document {}
