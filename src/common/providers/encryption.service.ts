import { Injectable } from '@nestjs/common';
import * as crypto from 'crypto';

@Injectable()
export class EncryptionService {
  private readonly algorithm = 'aes-256-gcm';
  private readonly key: Uint8Array;

  constructor() {
    // Use environment variable or generate a secure key
    // In production, this MUST be stored in environment variables
    const secret = process.env.ENCRYPTION_SECRET || 'default-secret-key-change-in-production-32chars!!';
    this.key = new Uint8Array(crypto.scryptSync(secret, 'salt', 32));
  }

  encrypt(text: string): string {
    const ivBuffer = crypto.randomBytes(16);
    const iv = new Uint8Array(ivBuffer);
    const cipher = crypto.createCipheriv(this.algorithm, this.key, iv);
    
    let encrypted = cipher.update(text, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    
    const authTag = cipher.getAuthTag();
    
    // Return IV + AuthTag + Encrypted data (all in hex)
    return ivBuffer.toString('hex') + ':' + authTag.toString('hex') + ':' + encrypted;
  }

  decrypt(encryptedData: string): string {
    const parts = encryptedData.split(':');
    const iv = new Uint8Array(Buffer.from(parts[0], 'hex'));
    const authTag = new Uint8Array(Buffer.from(parts[1], 'hex'));
    const encrypted = parts[2];
    
    const decipher = crypto.createDecipheriv(this.algorithm, this.key, iv);
    decipher.setAuthTag(authTag);
    
    let decrypted = decipher.update(encrypted, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    
    return decrypted;
  }
}
