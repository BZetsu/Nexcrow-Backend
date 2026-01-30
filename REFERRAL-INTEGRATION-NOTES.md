# 🎯 Referral Program - Integration Notes

## Critical: Main Escrow Product Only

**DO NOT integrate referrals with:**
- ❌ Nexus viewer/profile pages
- ❌ Profile browsing or viewing
- ❌ Social features
- ❌ Portfolio viewing

**DO integrate referrals with:**
- ✅ Escrow contract creation
- ✅ Escrow contract completion
- ✅ Platform fee collection
- ✅ Main escrow dashboard

---

## User Flow

### 1. Referral Link Sharing
```
User A (Referrer) shares: https://nexcrow.com?ref=NEXCROW-ABC123
↓
User B clicks link and lands on main Nexcrow homepage
↓
Referral code stored in localStorage (30 day expiry)
↓
User B connects wallet to use escrow platform
↓
User B creates first escrow contract
↓
Backend tracks: "User B was referred by User A"
↓
User A earns 500 points
```

### 2. Escrow Completion (Revenue Event)
```
User B's escrow completes successfully
↓
Platform collects 2% fee ($100 on $5,000 escrow)
↓
Backend checks: Was User B referred?
↓
Yes → User A gets 1,000 points (first completion bonus)
↓
If User A is affiliate → User A earns $30 commission (30% of $100 fee)
↓
Monthly payout processed to User A's wallet
```

---

## Backend Integration Points

### 1. Escrow Creation Hook

```typescript
// In escrow.service.ts or wherever escrow is created

async createEscrow(data: CreateEscrowDto, walletAddress: string) {
  // Create escrow on blockchain
  const escrow = await this.blockchainService.createEscrow(data);
  
  // ✅ ADD THIS: Track referral
  await this.referralService.trackEscrowCreation({
    escrowAddress: escrow.address,
    creatorAddress: walletAddress,
    amount: data.amount,
    token: data.token,
    referralCode: data.referralCode, // From frontend
  });
  
  return escrow;
}
```

### 2. Escrow Completion Hook

```typescript
// In escrow.service.ts or wherever escrow completes

async completeEscrow(escrowAddress: string) {
  // Complete escrow on blockchain
  await this.blockchainService.completeEscrow(escrowAddress);
  
  // Get escrow details
  const escrow = await this.getEscrowDetails(escrowAddress);
  
  // Calculate platform fee (2% or whatever your fee is)
  const platformFee = Math.floor(escrow.amount * 0.02); // 2% fee in cents
  
  // ✅ ADD THIS: Track completion for referral points & affiliate commission
  await this.referralService.trackEscrowCompletion({
    escrowAddress: escrow.address,
    userAddress: escrow.creator,
    amount: escrow.amount,
    platformFee: platformFee,
    token: escrow.token,
  });
  
  return escrow;
}
```

### 3. API Endpoint for Frontend Tracking

```typescript
// src/referral/referral.controller.ts

@Post('track-escrow-creation')
@UseGuards(JwtAuthGuard)
async trackEscrowCreation(
  @Body() data: {
    escrowAddress: string;
    creatorAddress: string;
    amount: number;
    token: string;
    referralCode?: string;
  },
  @User() user: any
) {
  // Verify the request is from the actual escrow creator
  if (user.walletAddress !== data.creatorAddress) {
    throw new ForbiddenException('Unauthorized');
  }
  
  return this.referralService.trackEscrowCreation(data);
}
```

---

## Frontend Integration Points

### 1. Capture Referral Code on Landing

```typescript
// app/layout.tsx or main landing page

useEffect(() => {
  const params = new URLSearchParams(window.location.search);
  const ref = params.get('ref');
  
  if (ref) {
    // Validate and store
    fetch(`/api/referral/validate/${ref}`)
      .then(res => res.json())
      .then(({ valid }) => {
        if (valid) {
          localStorage.setItem('referralCode', ref);
          localStorage.setItem('referralCodeExpiry', (Date.now() + 30 * 24 * 60 * 60 * 1000).toString());
        }
      });
  }
}, []);
```

### 2. Include Referral Code in Escrow Creation

```typescript
// components/wallet/EscrowManagementModal.tsx
// In handleCreateContract function

const referralCode = localStorage.getItem('referralCode');
const expiry = localStorage.getItem('referralCodeExpiry');

// Create escrow
const result = await initEscrow({
  ...formData,
  wallet: activeWallet,
});

// Track referral (if code is valid and not expired)
if (referralCode && expiry && Date.now() < parseInt(expiry)) {
  try {
    await fetch('/api/referral/track-escrow-creation', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${authToken}`,
      },
      body: JSON.stringify({
        escrowAddress: result.address,
        creatorAddress: activeWallet.publicKey.toString(),
        amount: formData.amount * 100, // Convert to cents
        token: formData.token,
        referralCode,
      }),
    });
    
    // Clear referral code after first escrow (already attributed)
    localStorage.removeItem('referralCode');
    localStorage.removeItem('referralCodeExpiry');
  } catch (error) {
    // Non-critical, just log
    console.warn('Failed to track referral:', error);
  }
}
```

### 3. Show Referral Dashboard in Wallet

```typescript
// components/wallet/WalletHomepage.tsx
// Add referral section alongside Escrow, Payrolls, Debit Card

import ReferralDashboard from './ReferralDashboard';

// In render:
<AccordionSection title="Refer & Earn" icon={<FaGift />}>
  <ReferralDashboard />
</AccordionSection>
```

---

## What NOT to Do

### ❌ Don't Track on Profile Pages
```typescript
// DON'T DO THIS:
// In profile page component
useEffect(() => {
  if (referralCode) {
    trackProfileView(referralCode); // ❌ WRONG
  }
}, []);
```

### ❌ Don't Track on Browse/View
```typescript
// DON'T DO THIS:
// When viewing contracts list
useEffect(() => {
  trackUserViewed(referralCode); // ❌ WRONG
}, []);
```

### ✅ Only Track on Real Escrow Activity
```typescript
// DO THIS:
// On escrow creation
await trackEscrowCreation(escrowData, referralCode); // ✅ CORRECT

// On escrow completion
await trackEscrowCompletion(escrowData); // ✅ CORRECT
```

---

## Testing Checklist

```bash
# 1. Generate referral code for User A
GET /referral/my-code
→ Returns: { code: "NEXCROW-ABC123", link: "https://nexcrow.com?ref=..." }

# 2. User B visits referral link
Visit: https://nexcrow.com?ref=NEXCROW-ABC123
→ Code stored in localStorage

# 3. User B creates escrow
POST /escrow/create + POST /referral/track-escrow-creation
→ Verify User A gets 500 points
→ Verify Referral record created in database

# 4. User B completes escrow
POST /escrow/complete
→ Verify User A gets 1,000 points (first completion)
→ Verify ReferralTransaction created with platformFee

# 5. If User A is affiliate
→ Verify commission calculated (30% of platformFee)
→ Verify pendingCommission updated

# 6. Monthly affiliate payout
Cron job: processAffiliatePayouts()
→ Verify User A receives SOL/USDC payment
→ Verify payoutHistory updated
```

---

## Database Queries for Verification

```mongodb
// Find all referrals for a user
db.referrals.find({ referrerAddress: "WALLET_ADDRESS" })

// Find affiliate record
db.affiliates.findOne({ userAddress: "WALLET_ADDRESS" })

// Find all transactions from a referral
db.referraltransactions.find({ referrerAddress: "WALLET_ADDRESS" })

// Check total commission earned
db.affiliates.findOne(
  { userAddress: "WALLET_ADDRESS" },
  { totalCommissionEarned: 1, pendingCommission: 1 }
)
```

---

## Key Metrics to Track

1. **Referral Conversion**: How many referred users create escrows?
2. **Escrow Completion Rate**: How many created escrows complete?
3. **Average Escrow Value**: What's the typical escrow size?
4. **Platform Fee Revenue**: Total fees collected from referred users
5. **Affiliate ROI**: Revenue generated vs. commission paid out

---

## Next Steps

1. ✅ Review this document
2. ✅ Review main documentation: `REFERRAL-AFFILIATE-PROGRAM.md`
3. ⏳ Create database schemas
4. ⏳ Add hooks to escrow creation/completion
5. ⏳ Update frontend to track referrals
6. ⏳ Build admin panel for affiliate approvals
7. ⏳ Test thoroughly before launch

---

**Remember**: This is for the MAIN ESCROW PRODUCT. All tracking happens around real escrow transactions, not profile views or social features.
