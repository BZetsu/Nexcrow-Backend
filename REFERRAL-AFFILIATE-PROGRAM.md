# 🎁 Nexus Escrow - Referral & Affiliate Program

## Overview

A two-tier reward system designed to incentivize growth of the **main Nexus Escrow platform** (escrow transactions, contracts, and payments) and create revenue-sharing opportunities for top performers.

**Focus**: Main escrow product only - tracking real escrow contracts, transactions, and platform fees.

### Program Structure

1. **Tier 1: Regular Referral Program** - All users earn points for referring escrow users
2. **Tier 2: Affiliate Program** - Selected users earn 30% of escrow platform fees from referrals

---

## 📊 Program Tiers

### Tier 1: Regular Referral Program (All Users)

**Who**: Every Nexus user automatically participates  
**Reward**: Points (NexScore) for successful referrals  
**Benefits**: 
- Leaderboard rankings
- Platform perks/badges
- Qualification pathway to Affiliate Tier

**Point Structure** (Based on Escrow Activity):
- **Wallet Connection**: 50 points (when referred user connects wallet)
- **First Escrow Created**: 500 points (when referred user creates their first escrow contract)
- **First Escrow Completed**: 1,000 points (when referred user successfully completes an escrow)
- **Active User Bonus**: 500 points/month (if referred user completes 3+ escrows)
- **High-Value Contract**: 2,000 points (referred user creates escrow >$1,000)

**All points are tied to actual escrow platform usage - no points for profile views or browsing.**

### Tier 2: Affiliate Program (Selected Users)

**Who**: Users selected/approved for affiliate status  
**Reward**: 30% of platform revenue from referrals  
**Requirements**:
- Minimum 10 successful referrals
- Minimum 5,000 NexScore points
- Good standing (no disputes, violations)
- Manual approval by admin

**Revenue Share** (From Escrow Platform Fees Only):
- 30% of escrow platform fees from referred users' transactions
- Lifetime tracking (earnings continue as long as referred user uses escrow)
- Monthly payouts (minimum $50 threshold)
- Paid in SOL/USDC to registered wallet
- Only counts actual escrow transaction fees (contract creation, completion fees)

**Example**: 
- Referred user creates $5,000 escrow with 2% platform fee ($100)
- Affiliate earns $30 (30% of the $100 fee)
- No earnings from profile views, browsing, or non-transactional activity

---

## 🗄️ Database Schema Design

### 1. Referral Entity

```typescript
// src/referral/entities/referral.entity.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Referral {
  @Prop({ required: true })
  referralCode: string; // Unique code for each user (e.g., "NEXCROW-ABC123")

  @Prop({ required: true })
  referrerAddress: string; // Wallet address of person who referred

  @Prop({ required: true })
  referrerUserId: string; // MongoDB ObjectId of referrer

  @Prop({ required: true })
  referredAddress: string; // Wallet address of referred person

  @Prop()
  referredUserId?: string; // MongoDB ObjectId (set after signup)

  @Prop({ default: 'pending' })
  status: string; // pending, active, completed

  @Prop({ default: false })
  hasSignedUp: boolean;

  @Prop({ default: false })
  hasCompletedFirstTransaction: boolean;

  @Prop({ default: null })
  firstTransactionDate: Date;

  @Prop({ default: 0 })
  totalPointsEarned: number; // Points earned from this referral

  @Prop({ default: 0 })
  totalRevenueGenerated: number; // In USD cents

  @Prop({ default: 0 })
  totalCommissionEarned: number; // In USD cents (if affiliate)

  @Prop({ type: Object })
  metadata: {
    signupDate?: Date;
    source?: string; // Where referral came from (twitter, discord, etc)
    campaign?: string; // Marketing campaign name
  };
}

export type ReferralDocument = Referral & Document;
export const ReferralSchema = SchemaFactory.createForClass(Referral);
```

### 2. Affiliate Entity

```typescript
// src/affiliate/entities/affiliate.entity.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Affiliate {
  @Prop({ required: true, unique: true })
  userAddress: string; // Wallet address

  @Prop({ required: true })
  userId: string; // MongoDB ObjectId

  @Prop({ default: 'pending' })
  status: string; // pending, active, suspended, terminated

  @Prop({ required: true })
  affiliateCode: string; // Special affiliate tracking code

  @Prop({ default: 30 })
  commissionRate: number; // Percentage (30 = 30%)

  @Prop({ default: null })
  approvedBy: string; // Admin who approved

  @Prop({ default: null })
  approvedAt: Date;

  @Prop({ default: 0 })
  totalReferrals: number;

  @Prop({ default: 0 })
  totalRevenueGenerated: number; // In USD cents

  @Prop({ default: 0 })
  totalCommissionEarned: number; // In USD cents

  @Prop({ default: 0 })
  totalCommissionPaid: number; // In USD cents

  @Prop({ default: 0 })
  pendingCommission: number; // In USD cents (not yet paid out)

  @Prop()
  payoutWallet: string; // Solana wallet for commission payouts

  @Prop({ default: 'USDC' })
  preferredPayoutToken: string; // USDC, SOL, USDS

  @Prop({ type: [Object], default: [] })
  payoutHistory: Array<{
    amount: number; // In USD cents
    token: string;
    transactionHash: string;
    paidAt: Date;
    status: string; // completed, failed, pending
  }>;

  @Prop({ type: Object })
  analytics: {
    conversionRate: number; // % of clicks that become signups
    avgRevenuePerReferral: number; // In USD cents
    topPerformingSource: string;
  };

  @Prop({ type: [String], default: [] })
  customLinks: string[]; // Custom tracking URLs
}

export type AffiliateDocument = Affiliate & Document;
export const AffiliateSchema = SchemaFactory.createForClass(Affiliate);
```

### 3. Transaction Tracking Entity

```typescript
// src/referral/entities/referral-transaction.entity.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class ReferralTransaction {
  @Prop({ required: true })
  escrowAddress: string; // Blockchain escrow address

  @Prop({ required: true })
  referredUserAddress: string; // Who made the transaction

  @Prop({ required: true })
  referrerAddress: string; // Who gets credit

  @Prop({ required: true })
  transactionType: string; // escrow_created, escrow_completed, etc

  @Prop({ required: true })
  amount: number; // Transaction amount in USD cents

  @Prop({ required: true })
  platformFee: number; // Fee collected in USD cents

  @Prop({ default: 0 })
  commissionAmount: number; // Commission earned (if affiliate)

  @Prop({ default: 0 })
  pointsAwarded: number; // Points awarded for this transaction

  @Prop({ required: true })
  token: string; // USDC, SOL, USDS

  @Prop({ default: false })
  commissionPaid: boolean;

  @Prop({ type: Object })
  metadata: {
    escrowName: string;
    escrowStatus: string;
    completionDate?: Date;
  };
}

export type ReferralTransactionDocument = ReferralTransaction & Document;
export const ReferralTransactionSchema = SchemaFactory.createForClass(ReferralTransaction);
```

### 4. Update NexusUser Schema (Minimal Changes)

```typescript
// Add to src/nexus-user/nexus-user.schema.ts
// These fields support the escrow referral program

@Prop({ default: null })
referralCode: string; // User's unique referral code (generated on first escrow interaction)

@Prop({ default: null })
referredBy: string; // Who referred this user (set when they create first escrow)

@Prop({ default: false })
isAffiliate: boolean; // Upgraded to affiliate status

@Prop({ default: null })
affiliateId: string; // Reference to Affiliate document (if affiliate)

@Prop({ default: 0 })
escrowReferralCount: number; // Count of users who created escrows via referral

@Prop({ default: 0 })
pointsFromEscrowReferrals: number; // Points from actual escrow activity only
```

**Note**: No tracking of profile views or social activity. All referral data is tied to escrow transactions.

---

## 🔧 Implementation Plan

### Phase 1: Core Referral System (Week 1)

#### 1.1 Generate Referral Codes on First Escrow Interaction

**Track referrals on the main escrow platform, not profile pages.**

```typescript
// src/referral/referral.service.ts

private generateReferralCode(address: string): string {
  const prefix = 'NEXCROW';
  const random = crypto.randomBytes(4).toString('hex').toUpperCase();
  const addressShort = address.slice(0, 4).toUpperCase();
  return `${prefix}-${addressShort}${random}`;
}

async getOrCreateReferralCode(walletAddress: string): Promise<string> {
  // Check if user already has a referral code
  let user = await this.nexusUserModel.findOne({ address: walletAddress });
  
  if (!user || !user.referralCode) {
    const referralCode = this.generateReferralCode(walletAddress);
    
    if (user) {
      // Update existing user
      await this.nexusUserModel.updateOne(
        { address: walletAddress },
        { referralCode }
      );
    } else {
      // Create minimal user record for referral tracking
      user = await this.nexusUserModel.create({
        address: walletAddress,
        referralCode,
        name: `User ${walletAddress.slice(0, 4)}`,
      });
    }
    
    return referralCode;
  }
  
  return user.referralCode;
}

// Call this when user first interacts with escrow platform
async trackEscrowUserReferral(walletAddress: string, referralCode?: string) {
  // Ensure user has a referral code
  await this.getOrCreateReferralCode(walletAddress);
  
  // If they came via a referral, track it
  if (referralCode) {
    await this.createReferralRecord(referralCode, walletAddress);
  }
}
```

#### 1.2 Track Escrow Creation (Main Trigger)

**Referral tracking happens when someone creates an escrow, not on profile signup.**

```typescript
// src/referral/referral.service.ts

async trackEscrowCreation(escrowData: {
  escrowAddress: string;
  creatorAddress: string;
  amount: number;
  token: string;
  referralCode?: string; // From URL or localStorage
}) {
  // If no referral code, nothing to track
  if (!escrowData.referralCode) return;

  // Find referrer by code
  const referrer = await this.nexusUserModel.findOne({ 
    referralCode: escrowData.referralCode 
  });
  
  if (!referrer) {
    this.logger.warn(`Invalid referral code: ${escrowData.referralCode}`);
    return;
  }

  // Check if this is a self-referral (can't refer yourself)
  if (referrer.address === escrowData.creatorAddress) {
    this.logger.warn('Self-referral attempted');
    return;
  }

  // Check if referral record already exists
  let referral = await this.referralModel.findOne({
    referrerAddress: referrer.address,
    referredAddress: escrowData.creatorAddress,
  });

  if (!referral) {
    // Create NEW referral record (first escrow from this user)
    referral = await this.referralModel.create({
      referralCode: escrowData.referralCode,
      referrerAddress: referrer.address,
      referrerUserId: referrer.id,
      referredAddress: escrowData.creatorAddress,
      status: 'active',
      hasSignedUp: true, // They "signed up" by using escrow
      metadata: {
        signupDate: new Date(),
        firstEscrowAddress: escrowData.escrowAddress,
      },
    });

    // Award points for first escrow creation (500 points)
    await this.awardPoints(
      referrer.address, 
      500, 
      'REFERRAL_FIRST_ESCROW_CREATED'
    );

    // Update referrer stats
    await this.nexusUserModel.updateOne(
      { address: referrer.address },
      { 
        $inc: { 
          escrowReferralCount: 1,
          pointsFromEscrowReferrals: 500
        }
      }
    );

    this.logger.log(
      `New escrow referral: ${escrowData.creatorAddress} via ${referrer.address}`
    );
  }

  // Track this specific escrow transaction
  await this.referralTransactionModel.create({
    escrowAddress: escrowData.escrowAddress,
    referredUserAddress: escrowData.creatorAddress,
    referrerAddress: referrer.address,
    transactionType: 'escrow_created',
    amount: escrowData.amount,
    token: escrowData.token,
    pointsAwarded: referral.hasCompletedFirstTransaction ? 0 : 500,
  });
}

async awardPoints(
  userAddress: string, 
  points: number, 
  reason: string
) {
  await this.nexusUserModel.updateOne(
    { address: userAddress },
    { $inc: { points } }
  );

  this.logger.log(`✅ Awarded ${points} points to ${userAddress} for ${reason}`);
}
```

#### 1.3 Track Escrow Completion (Revenue Generation)

**This is where affiliates earn commission - when escrows complete and platform fees are collected.**

```typescript
// src/referral/referral.service.ts

async trackEscrowCompletion(escrowData: {
  escrowAddress: string;
  userAddress: string;
  amount: number;
  platformFee: number; // Actual fee collected in USD cents
  token: string;
}) {
  // Find if this user was referred
  const referral = await this.referralModel.findOne({
    referredAddress: escrowData.userAddress,
    status: 'active',
  });

  if (!referral) return; // Not a referred user

  // Check if first completed escrow (not just created)
  if (!referral.hasCompletedFirstTransaction) {
    referral.hasCompletedFirstTransaction = true;
    referral.firstTransactionDate = new Date();
    referral.totalPointsEarned += 1000; // First completion bonus
    await referral.save();

    // Award 1,000 points to referrer (completion is more valuable than creation)
    await this.awardPoints(
      referral.referrerAddress, 
      1000, 
      'REFERRAL_FIRST_ESCROW_COMPLETED'
    );

    await this.nexusUserModel.updateOne(
      { address: referral.referrerAddress },
      { $inc: { pointsFromEscrowReferrals: 1000 } }
    );
  }

  // Create transaction record for tracking
  const transaction = await this.referralTransactionModel.create({
    escrowAddress: escrowData.escrowAddress,
    referredUserAddress: escrowData.userAddress,
    referrerAddress: referral.referrerAddress,
    transactionType: 'escrow_completed',
    amount: escrowData.amount,
    platformFee: escrowData.platformFee,
    token: escrowData.token,
    pointsAwarded: referral.hasCompletedFirstTransaction ? 0 : 1000,
  });

  // Update revenue tracking
  await this.referralModel.updateOne(
    { _id: referral._id },
    { $inc: { totalRevenueGenerated: escrowData.platformFee } }
  );

  // If referrer is affiliate, calculate commission (30% of platform fee)
  await this.calculateAffiliateCommission(referral, escrowData, transaction);

  this.logger.log(
    `📊 Escrow completed: $${escrowData.amount / 100} | Fee: $${escrowData.platformFee / 100} | Referrer: ${referral.referrerAddress.slice(0, 8)}`
  );
}
```

### Phase 2: Affiliate System (Week 2)

#### 2.1 Affiliate Application/Approval

```typescript
// src/affiliate/affiliate.service.ts

async applyForAffiliate(userAddress: string) {
  // Check eligibility
  const user = await this.nexusUserModel.findOne({ address: userAddress });
  
  if (!user) {
    throw new NotFoundException('User not found');
  }

  // Check requirements
  if (user.totalReferrals < 10) {
    throw new BadRequestException('Need at least 10 successful referrals');
  }

  if (user.points < 5000) {
    throw new BadRequestException('Need at least 5,000 NexScore points');
  }

  // Create affiliate application
  const affiliateCode = this.generateAffiliateCode(userAddress);
  
  const affiliate = await this.affiliateModel.create({
    userAddress,
    userId: user.id,
    status: 'pending',
    affiliateCode,
    payoutWallet: userAddress,
  });

  // Notify admins
  await this.notificationService.notifyAdmins({
    type: 'AFFILIATE_APPLICATION',
    userId: user.id,
    userName: user.name,
    stats: {
      totalReferrals: user.totalReferrals,
      points: user.points,
    },
  });

  return affiliate;
}

async approveAffiliate(affiliateId: string, adminId: string) {
  const affiliate = await this.affiliateModel.findById(affiliateId);
  
  if (!affiliate) {
    throw new NotFoundException('Affiliate application not found');
  }

  affiliate.status = 'active';
  affiliate.approvedBy = adminId;
  affiliate.approvedAt = new Date();
  await affiliate.save();

  // Update user record
  await this.nexusUserModel.updateOne(
    { address: affiliate.userAddress },
    { 
      isAffiliate: true,
      affiliateId: affiliate.id
    }
  );

  // Send notification
  await this.notificationService.create({
    address: affiliate.userAddress,
    type: 'AFFILIATE_APPROVED',
    title: '🎉 Affiliate Application Approved!',
    description: 'You can now earn 30% commission on all referral revenue.',
  });

  return affiliate;
}

private generateAffiliateCode(address: string): string {
  const random = crypto.randomBytes(6).toString('hex').toUpperCase();
  return `AFF-${random}`;
}
```

#### 2.2 Commission Calculation

```typescript
// src/affiliate/affiliate.service.ts

async calculateCommission(
  referral: ReferralDocument,
  transactionData: {
    platformFee: number;
    escrowAddress: string;
    amount: number;
    token: string;
  }
) {
  // Check if referrer is an affiliate
  const referrer = await this.nexusUserModel.findOne({ 
    address: referral.referrerAddress 
  });

  if (!referrer?.isAffiliate) return;

  const affiliate = await this.affiliateModel.findOne({
    userAddress: referrer.address,
    status: 'active',
  });

  if (!affiliate) return;

  // Calculate commission (30% of platform fee)
  const commission = Math.floor(
    (transactionData.platformFee * affiliate.commissionRate) / 100
  );

  // Update affiliate record
  await this.affiliateModel.updateOne(
    { _id: affiliate._id },
    {
      $inc: {
        totalRevenueGenerated: transactionData.platformFee,
        totalCommissionEarned: commission,
        pendingCommission: commission,
      },
    }
  );

  // Update referral transaction with commission
  await this.referralTransactionModel.updateOne(
    { 
      escrowAddress: transactionData.escrowAddress,
      referrerAddress: referral.referrerAddress
    },
    { commissionAmount: commission }
  );

  this.logger.log(
    `Affiliate ${referrer.address} earned $${commission / 100} commission`
  );
}
```

#### 2.3 Payout System

```typescript
// src/affiliate/affiliate.service.ts

async processAffiliatePayouts() {
  const MINIMUM_PAYOUT = 5000; // $50.00 in cents

  // Find affiliates with pending commission >= $50
  const affiliates = await this.affiliateModel.find({
    status: 'active',
    pendingCommission: { $gte: MINIMUM_PAYOUT },
  });

  for (const affiliate of affiliates) {
    try {
      await this.payoutCommission(affiliate);
    } catch (error) {
      this.logger.error(
        `Payout failed for affiliate ${affiliate.userAddress}:`,
        error
      );
    }
  }
}

private async payoutCommission(affiliate: AffiliateDocument) {
  const amountUSD = affiliate.pendingCommission / 100; // Convert cents to dollars
  const token = affiliate.preferredPayoutToken || 'USDC';

  // Send transaction on Solana
  const transaction = await this.solanaService.sendPayment({
    recipient: affiliate.payoutWallet,
    amount: amountUSD,
    token,
    memo: `Affiliate Commission - ${affiliate.affiliateCode}`,
  });

  // Update affiliate record
  await this.affiliateModel.updateOne(
    { _id: affiliate._id },
    {
      $inc: {
        totalCommissionPaid: affiliate.pendingCommission,
        pendingCommission: -affiliate.pendingCommission, // Zero out pending
      },
      $push: {
        payoutHistory: {
          amount: affiliate.pendingCommission,
          token,
          transactionHash: transaction.signature,
          paidAt: new Date(),
          status: 'completed',
        },
      },
    }
  );

  // Send notification
  await this.notificationService.create({
    address: affiliate.userAddress,
    type: 'AFFILIATE_PAYOUT',
    title: '💰 Commission Paid',
    description: `You received $${amountUSD.toFixed(2)} in ${token}`,
  });

  this.logger.log(
    `Paid $${amountUSD} to affiliate ${affiliate.userAddress}`
  );
}
```

### Phase 3: API Endpoints (Week 3)

```typescript
// src/referral/referral.controller.ts

@Controller('referral')
export class ReferralController {
  
  // Get user's referral code and stats
  @Get('my-code')
  @UseGuards(JwtAuthGuard)
  async getMyReferralCode(@User() user: any) {
    const nexusUser = await this.nexusUserService.findByAddress(user.walletAddress);
    
    const stats = await this.referralService.getReferralStats(nexusUser.address);
    
    return {
      referralCode: nexusUser.referralCode,
      referralLink: `https://nexcrow.com?ref=${nexusUser.referralCode}`,
      stats,
    };
  }

  // Get referral statistics
  @Get('stats')
  @UseGuards(JwtAuthGuard)
  async getReferralStats(@User() user: any) {
    return this.referralService.getReferralStats(user.walletAddress);
  }

  // Get list of referrals
  @Get('my-referrals')
  @UseGuards(JwtAuthGuard)
  async getMyReferrals(@User() user: any) {
    return this.referralService.getUserReferrals(user.walletAddress);
  }

  // Validate referral code
  @Get('validate/:code')
  async validateCode(@Param('code') code: string) {
    const isValid = await this.referralService.validateReferralCode(code);
    return { valid: isValid };
  }
}

// src/affiliate/affiliate.controller.ts

@Controller('affiliate')
export class AffiliateController {
  
  // Apply for affiliate program
  @Post('apply')
  @UseGuards(JwtAuthGuard)
  async apply(@User() user: any) {
    return this.affiliateService.applyForAffiliate(user.walletAddress);
  }

  // Get affiliate stats and earnings
  @Get('dashboard')
  @UseGuards(JwtAuthGuard)
  async getDashboard(@User() user: any) {
    const affiliate = await this.affiliateService.findByAddress(user.walletAddress);
    
    if (!affiliate) {
      throw new NotFoundException('Not an affiliate');
    }

    const stats = await this.affiliateService.getAffiliateStats(affiliate.id);
    
    return {
      ...affiliate.toJSON(),
      stats,
    };
  }

  // Request payout
  @Post('payout/request')
  @UseGuards(JwtAuthGuard)
  async requestPayout(@User() user: any) {
    return this.affiliateService.requestPayout(user.walletAddress);
  }

  // Admin: Approve affiliate application
  @Post(':id/approve')
  @UseGuards(JwtAuthGuard, AdminGuard)
  async approve(
    @Param('id') id: string,
    @User() admin: any
  ) {
    return this.affiliateService.approveAffiliate(id, admin.id);
  }

  // Admin: Get all pending applications
  @Get('admin/pending')
  @UseGuards(JwtAuthGuard, AdminGuard)
  async getPendingApplications() {
    return this.affiliateService.findPendingApplications();
  }
}
```

---

## 🎨 Frontend Integration

### Referral Dashboard Component (Wallet Homepage)

**Add to the main Nexus Escrow wallet interface, NOT the profile/viewer pages.**

```typescript
// components/wallet/ReferralDashboard.tsx
// Show this in WalletHomepage alongside Escrow, Payrolls, etc.

export function ReferralDashboard() {
  const wallet = useUnifiedWallet();
  const { referralCode, stats } = useReferralStats(wallet?.publicKey);
  
  const referralLink = `https://nexcrow.com?ref=${referralCode}`;

  return (
    <div className="referral-dashboard bg-white rounded-xl p-6">
      <div className="flex items-center gap-3 mb-4">
        <FaGift className="text-2xl text-purple-600" />
        <h2 className="text-xl font-bold">Refer & Earn</h2>
      </div>

      <div className="bg-purple-50 rounded-lg p-4 mb-6">
        <p className="text-sm text-gray-600 mb-2">Your Referral Link</p>
        <div className="flex items-center gap-2">
          <code className="flex-1 bg-white px-3 py-2 rounded text-sm">
            {referralLink}
          </code>
          <button 
            onClick={() => {
              navigator.clipboard.writeText(referralLink);
              toast.success('Copied to clipboard!');
            }}
            className="btn btn-sm btn-primary"
          >
            <FaCopy /> Copy
          </button>
        </div>
        <p className="text-xs text-purple-600 mt-2">
          Earn points when referred users create and complete escrows!
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <StatCard
          title="Escrow Referrals"
          value={stats.totalEscrowReferrals}
          subtitle="Users who created escrows"
          icon={<FaHandshake />}
        />
        <StatCard
          title="Points Earned"
          value={stats.pointsFromEscrowReferrals}
          subtitle="From escrow activity"
          icon={<FaStar />}
        />
        <StatCard
          title="Active Contracts"
          value={stats.activeEscrowContracts}
          subtitle="Currently running"
          icon={<FaCheckCircle />}
        />
      </div>

      {stats.canApplyForAffiliate && (
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg p-4 text-white">
          <h3 className="font-bold text-lg mb-2">
            🎉 You're Eligible for Affiliate Status!
          </h3>
          <p className="text-sm mb-3">
            Upgrade to earn 30% commission on all escrow fees from your referrals
          </p>
          <button 
            onClick={applyForAffiliate}
            className="btn btn-white"
          >
            Apply for Affiliate Program →
          </button>
        </div>
      )}

      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <h4 className="font-semibold mb-2">How It Works</h4>
        <ul className="text-sm space-y-2 text-gray-600">
          <li>✅ Share your link with freelancers & clients</li>
          <li>✅ Earn 500 points when they create their first escrow</li>
          <li>✅ Earn 1,000 points when they complete an escrow</li>
          <li>✅ Qualify for 30% revenue share as an affiliate</li>
        </ul>
      </div>
    </div>
  );
}
```

### Escrow Creation Flow with Referral Tracking

**Track referrals when users CREATE ESCROWS, not when they browse profiles.**

```typescript
// hooks/useReferralTracking.ts

export function useReferralTracking() {
  const [referralCode, setReferralCode] = useState<string | null>(null);

  useEffect(() => {
    // Check URL for referral code (e.g., https://nexcrow.com?ref=NEXCROW-ABC123)
    const params = new URLSearchParams(window.location.search);
    const refCode = params.get('ref');
    
    if (refCode) {
      // Validate code
      validateReferralCode(refCode).then(isValid => {
        if (isValid) {
          setReferralCode(refCode);
          // Store in localStorage for 30 days
          localStorage.setItem('referralCode', refCode);
          localStorage.setItem('referralCodeExpiry', (Date.now() + 30 * 24 * 60 * 60 * 1000).toString());
        }
      });
    } else {
      // Check localStorage (if user came via referral link previously)
      const stored = localStorage.getItem('referralCode');
      const expiry = localStorage.getItem('referralCodeExpiry');
      
      if (stored && expiry && Date.now() < parseInt(expiry)) {
        setReferralCode(stored);
      } else {
        // Expired, clear it
        localStorage.removeItem('referralCode');
        localStorage.removeItem('referralCodeExpiry');
      }
    }
  }, []);

  return { referralCode };
}

// In escrow creation flow (EscrowManagementModal or escrow creation page):
async function handleCreateEscrow(escrowData: CreateEscrowData) {
  const { referralCode } = useReferralTracking();
  const wallet = useUnifiedWallet();
  
  // Create escrow on blockchain
  const result = await initEscrow({
    ...escrowData,
    wallet: wallet.publicKey,
  });

  // Track referral in backend (THIS is when referral gets credit)
  if (referralCode && result.escrowAddress) {
    await api.post('/referral/track-escrow-creation', {
      escrowAddress: result.escrowAddress,
      creatorAddress: wallet.publicKey.toString(),
      amount: escrowData.amount,
      token: escrowData.token,
      referralCode, // Attribution
    });
    
    // Clear referral code after first escrow (already tracked)
    localStorage.removeItem('referralCode');
    localStorage.removeItem('referralCodeExpiry');
  }
}

// When escrow completes, track revenue for affiliate commissions:
async function handleEscrowCompletion(escrowAddress: string) {
  // Backend automatically tracks this via escrow completion webhook/event
  // No frontend action needed - backend sees the escrow completed and:
  // 1. Looks up if it's a referred user
  // 2. Awards completion points to referrer
  // 3. Calculates affiliate commission if applicable
}
```

**Key Point**: User connects wallet → Clicks referral link → Creates escrow → Referral tracked. No profile signup required.

---

## 📊 Analytics & Reporting

### Admin Dashboard Metrics

```typescript
// src/referral/referral.service.ts

async getSystemWideStats() {
  const totalReferrals = await this.referralModel.countDocuments();
  
  const totalAffiliates = await this.affiliateModel.countDocuments({
    status: 'active',
  });

  const totalRevenue = await this.referralTransactionModel.aggregate([
    { $group: { _id: null, total: { $sum: '$platformFee' } } },
  ]);

  const totalCommissions = await this.affiliateModel.aggregate([
    { $group: { _id: null, total: { $sum: '$totalCommissionEarned' } } },
  ]);

  const topReferrers = await this.nexusUserModel
    .find()
    .sort({ totalReferrals: -1 })
    .limit(10)
    .select('name address totalReferrals points');

  return {
    totalReferrals,
    totalAffiliates,
    totalRevenue: totalRevenue[0]?.total || 0,
    totalCommissions: totalCommissions[0]?.total || 0,
    topReferrers,
  };
}
```

---

## 🔐 Security Considerations

1. **Referral Code Uniqueness**: Ensure codes are unique and not guessable
2. **Fraud Prevention**: 
   - Rate limit referral signups from same IP
   - Require real transaction activity (not just signups)
   - Monitor for suspicious patterns
3. **Commission Protection**: 
   - Only pay commissions on completed escrows
   - Implement dispute resolution holding period
4. **Payout Security**:
   - Verify wallet ownership before payouts
   - Implement multi-sig for large payouts
   - Log all payout transactions

---

## 🚀 Deployment Checklist

### Phase 1 (Week 1-2)
- [ ] Create database schemas (Referral, Affiliate, ReferralTransaction)
- [ ] Update NexusUser schema with referral fields
- [ ] Implement referral code generation
- [ ] Build referral tracking service
- [ ] Create API endpoints
- [ ] Add referral code to signup flow

### Phase 2 (Week 3-4)
- [ ] Implement affiliate application system
- [ ] Build commission calculation logic
- [ ] Create payout system
- [ ] Add admin approval workflow
- [ ] Build analytics dashboard

### Phase 3 (Week 5)
- [ ] Create frontend referral dashboard
- [ ] Add affiliate dashboard
- [ ] Implement social sharing features
- [ ] Build admin panel for approvals

### Phase 4 (Week 6)
- [ ] Testing (unit, integration, E2E)
- [ ] Security audit
- [ ] Performance optimization
- [ ] Documentation
- [ ] Soft launch with beta testers

---

## 📈 Success Metrics

Track these KPIs:

1. **Referral Program**:
   - Total referrals per month
   - Conversion rate (signup → first transaction)
   - Average points earned per referrer
   - Viral coefficient (referrals per user)

2. **Affiliate Program**:
   - Number of active affiliates
   - Average commission per affiliate
   - Affiliate retention rate
   - ROI (revenue generated vs commission paid)

3. **Business Impact**:
   - % of new users from referrals
   - CAC (Customer Acquisition Cost) reduction
   - LTV (Lifetime Value) of referred users
   - Overall platform growth rate

---

## 💡 Future Enhancements

1. **Tiered Affiliate Levels**: 35% for top performers, 40% for enterprise partners
2. **Bonus Challenges**: Extra points for hitting milestones
3. **Leaderboard Rewards**: Monthly prizes for top referrers
4. **White-Label Affiliate Portal**: Custom branded pages for top affiliates
5. **NFT Badges**: On-chain badges for referral achievements
6. **Recurring Commissions**: Lifetime earnings model with tiers
7. **Team Building**: Multi-level marketing (MLM) structure for power users

---

**Implementation Start**: Ready to begin  
**Estimated Completion**: 6 weeks  
**Expected ROI**: 3-5x increase in user acquisition, 30% reduction in CAC

*Let's turn your users into growth partners!* 🚀
