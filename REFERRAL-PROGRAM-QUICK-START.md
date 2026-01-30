# 🚀 Referral & Affiliate Program - Quick Start Guide

## TL;DR

**Two-tier reward system for the MAIN ESCROW PLATFORM:**
1. **Regular users**: Earn points (NexScore) for referring escrow users
2. **Affiliates (selected)**: Earn 30% of escrow platform fees from referrals

**Important**: Tracks actual escrow creation/completion, NOT profile views or browsing.

---

## Quick Setup (For Developers)

### Step 1: Database Schemas (15 min)

Create 3 new entities:

```bash
# Generate modules
nest g module referral
nest g module affiliate

# Generate services and controllers
nest g service referral
nest g controller referral
nest g service affiliate
nest g controller affiliate
```

Copy schemas from `REFERRAL-AFFILIATE-PROGRAM.md` sections:
- Referral Entity
- Affiliate Entity  
- ReferralTransaction Entity

### Step 2: Update NexusUser (5 min)

Add to `nexus-user.schema.ts`:

```typescript
@Prop({ default: null })
referralCode: string; // Generated on first escrow use

@Prop({ default: null })
referredBy: string; // Set when user creates first escrow

@Prop({ default: false })
isAffiliate: boolean;

@Prop({ default: 0 })
escrowReferralCount: number; // Only escrow referrals count

@Prop({ default: 0 })
pointsFromEscrowReferrals: number; // Points from escrow activity only
```

### Step 3: Generate Referral Codes (10 min)

```typescript
// In nexus-user.service.ts
private generateReferralCode(address: string): string {
  return `NEXCROW-${address.slice(0,4)}-${crypto.randomBytes(4).toString('hex')}`.toUpperCase();
}

// Add to createNexusUser()
referralCode: this.generateReferralCode(data.address),
referredByCode: data.referredByCode || null,
```

### Step 4: Track Referral Signups (15 min)

```typescript
// In referral.service.ts
async trackSignup(referredByCode: string, newUser: NexusUser) {
  const referrer = await this.findByCode(referredByCode);
  if (!referrer) return;

  // Create referral record
  await this.referralModel.create({
    referrerAddress: referrer.address,
    referredAddress: newUser.address,
    status: 'active',
    hasSignedUp: true,
  });

  // Award 100 points to referrer
  await this.awardPoints(referrer.address, 100);
}
```

### Step 5: Track Transactions (20 min)

Hook into escrow completion:

```typescript
// In escrow.service.ts (or wherever escrow completes)
async onEscrowComplete(escrowAddress: string) {
  // ... existing logic ...

  // Add referral tracking
  await this.referralService.trackTransaction({
    escrowAddress,
    userAddress: escrow.founder,
    amount: escrow.amount,
    platformFee: this.calculateFee(escrow.amount),
  });
}
```

### Step 6: API Endpoints (10 min)

```typescript
// referral.controller.ts
@Get('my-code')
getMyCode(@User() user) {
  return { code: user.referralCode, link: `https://nexcrow.com?ref=${user.referralCode}` };
}

@Get('stats')
getStats(@User() user) {
  return this.referralService.getStats(user.address);
}
```

### Step 7: Frontend Integration (30 min)

```typescript
// 1. Capture referral code from URL
const ref = new URLSearchParams(window.location.search).get('ref');
if (ref) localStorage.setItem('ref', ref);

// 2. Include in signup
const referralCode = localStorage.getItem('ref');
await api.post('/nexus-user/create', {
  ...signupData,
  referredByCode: referralCode,
});

// 3. Show user their referral link
const { referralCode } = await api.get('/referral/my-code');
// Display: https://nexcrow.com?ref={referralCode}
```

---

## Point Structure (Regular Users)

| Action | Points | Trigger |
|--------|--------|---------|
| Wallet connected | 50 | First wallet connection |
| First escrow created | 500 | When escrow contract created |
| First escrow completed | 1,000 | When escrow successfully completes |
| Active user bonus | 500/month | 3+ escrows completed |
| High-value contract | 2,000 | Escrow >$1,000 |

**All points based on ESCROW activity, not profile browsing.**

---

## Affiliate Program (30% Commission)

### Requirements:
- ✅ 10+ successful referrals
- ✅ 5,000+ NexScore points
- ✅ Good standing
- ✅ Admin approval

### How It Works:
1. User applies via `/affiliate/apply`
2. Admin reviews and approves
3. User upgraded to affiliate status
4. Earns 30% of platform fees from all referrals (lifetime)
5. Monthly payouts ($50 minimum) in SOL/USDC

---

## Database Schema Summary

```
NexusUser {
  referralCode: "NEXCROW-ABC123"
  referredBy: "wallet_address"
  isAffiliate: false
  totalReferrals: 0
  pointsFromReferrals: 0
}

Referral {
  referrerAddress: "..."
  referredAddress: "..."
  status: "active"
  hasCompletedFirstTransaction: false
  totalPointsEarned: 100
  totalRevenueGenerated: 0
}

Affiliate {
  userAddress: "..."
  status: "active"
  commissionRate: 30
  totalCommissionEarned: 0
  pendingCommission: 0
  payoutWallet: "..."
}

ReferralTransaction {
  escrowAddress: "..."
  referredUserAddress: "..."
  platformFee: 1000 // cents
  commissionAmount: 300 // 30% of fee
  pointsAwarded: 500
}
```

---

## Testing Checklist

```bash
# 1. Generate referral code on signup
POST /nexus-user/create → Check user has referralCode

# 2. Sign up with referral code
POST /nexus-user/create { referredByCode: "NEXCROW-ABC123" }
→ Check Referral record created
→ Check referrer got 100 points

# 3. Complete first escrow
POST /escrow/complete
→ Check referrer got 500 points
→ Check Referral.hasCompletedFirstTransaction = true

# 4. Apply for affiliate
POST /affiliate/apply → Check requirements
Admin: POST /affiliate/:id/approve

# 5. Complete escrow as affiliate referral
→ Check commission calculated (30% of fee)
→ Check pendingCommission updated

# 6. Process payout
Cron job or manual: processAffiliatePayouts()
→ Check payment sent to wallet
→ Check pendingCommission = 0
```

---

## API Endpoints Quick Reference

```
GET  /referral/my-code           - Get user's referral code & link
GET  /referral/stats              - Get referral statistics
GET  /referral/my-referrals      - List all referrals
GET  /referral/validate/:code    - Validate a referral code

POST /affiliate/apply            - Apply for affiliate program
GET  /affiliate/dashboard        - Get affiliate stats & earnings
POST /affiliate/payout/request   - Request payout

# Admin only
POST /affiliate/:id/approve      - Approve affiliate application
GET  /affiliate/admin/pending    - Get pending applications
```

---

## Security Notes

1. **Rate Limiting**: Max 5 referrals from same IP per day
2. **Validation**: Require real transactions, not just signups
3. **Fraud Detection**: Monitor for suspicious patterns
4. **Commission Delay**: Hold commission for 7 days (dispute window)
5. **Payout Verification**: Verify wallet ownership before sending

---

## Timeline

- **Week 1**: Core referral system (tracking, points)
- **Week 2**: Affiliate system (applications, commissions)
- **Week 3**: API endpoints and admin panel
- **Week 4**: Frontend integration
- **Week 5**: Testing and security audit
- **Week 6**: Soft launch

---

## Next Steps

1. Review full documentation: `REFERRAL-AFFILIATE-PROGRAM.md`
2. Create database schemas
3. Implement referral code generation
4. Add referral tracking to signup
5. Build API endpoints
6. Integrate frontend
7. Test thoroughly
8. Launch! 🚀

---

**Questions?** See full documentation for detailed implementation guides, code examples, and security considerations.
