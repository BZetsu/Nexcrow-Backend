# 🧪 Local Testing Setup

## ✅ Completed Steps:
1. ✅ Installed `crypto-js` and `@types/crypto-js`
2. ✅ Generated encryption key: `5eed58a1a84e1c7e2f6d13f4ba79e598ac7371f3dc4c366b0ec30b0c16bb08a8`
3. ✅ Updated `escrow.module.ts` with new services
4. ✅ Updated `escrow.controller.ts` with storage endpoint

## 🔧 Environment Variables Setup

### Option 1: Create .env file (Recommended for local testing)

Create `/home/jbzetsu/New Zee/New-Nexus-Platform-Backend/.env`:

```env
# Encryption for durable approvals
ENCRYPTION_KEY=5eed58a1a84e1c7e2f6d13f4ba79e598ac7371f3dc4c366b0ec30b0c16bb08a8

# Solana RPC (use devnet for testing)
SOLANA_RPC_URL=https://api.devnet.solana.com

# MongoDB (your existing connection)
MONGODB_URI=your-mongodb-uri-here

# JWT Secret (your existing secret)
JWT_SECRET=your-jwt-secret-here

# Upstash Redis (already configured)
UPSTASH_REDIS_REST_URL=your-upstash-url
UPSTASH_REDIS_REST_TOKEN=your-upstash-token
```

### Option 2: Export in Terminal (Quick test)

```bash
export ENCRYPTION_KEY=5eed58a1a84e1c7e2f6d13f4ba79e598ac7371f3dc4c366b0ec30b0c16bb08a8
export SOLANA_RPC_URL=https://api.devnet.solana.com
```

## 🚀 Start Backend Server

```bash
cd /home/jbzetsu/New\ Zee/New-Nexus-Platform-Backend
npm run start:dev
```

**Expected output:**
```
[Nest] INFO [NestApplication] Nest application successfully started
[Nest] INFO [UpstashCacheService] Upstash Redis client initialized successfully
✅ Backend running on http://localhost:3000
```

## 🎯 Start Frontend

```bash
cd /home/jbzetsu/New\ Zee/Nexus-Escrow
yarn dev
```

**Expected output:**
```
ready - started server on 0.0.0.0:3001
```

## 🧪 Testing Checklist

### Test 1: Backend Health Check
```bash
curl http://localhost:3000/api/v1/
```

### Test 2: Create Direct Contract
1. Open http://localhost:3001/escrow
2. Connect wallet (use devnet)
3. Click "Create Contract"
4. Fill form:
   - Contract Name: "Test Direct Contract"
   - Amount: 10
   - Token: USDC
   - Deadline: Tomorrow
   - **Recipient:** (enter a wallet address or username)
   - Description: "Testing durable approval"
5. Submit

**Expected logs (Frontend console):**
```
🔐 Creating direct contract with durable approval...
✅ Escrow created: [address]
✅ Nonce account created: [address]
✍️  Pre-signing approval transaction...
✅ Pre-signed approval created
✅ Direct contract created with instant approval capability!
```

**Expected logs (Backend console):**
```
✅ Stored durable approval for [applicationAddress]
```

### Test 3: Verify Backend Storage

Check MongoDB or use backend API:
```bash
# Get escrow
curl http://localhost:3000/api/v1/escrow/[escrow-address]

# Should return escrow with recipientAddress
```

### Test 4: Freelancer Acceptance (Instant Approval)
1. Open contract as freelancer
2. Click "Accept"
3. Enter Telegram username
4. Submit

**Expected:**
- ✅ Backend decrypts pre-signed transaction
- ✅ Submits to Solana blockchain
- ✅ Nonce consumed
- ✅ Contract status → "active"
- ✅ Response: "Contract started instantly!"

## 🐛 Troubleshooting

### Backend won't start
- Check MongoDB connection
- Check environment variables
- Run: `npm install` again

### "EncryptionService not found"
- Make sure `escrow.module.ts` imports `EncryptionService`
- Restart backend server

### "ENCRYPTION_KEY not found"
- Check `.env` file exists
- Check environment variable is set
- Restart backend server

### Frontend errors
- Check backend is running
- Check console for specific errors
- Verify wallet is connected to devnet

## 📊 Success Criteria

- ✅ Backend starts without errors
- ✅ Frontend starts without errors
- ✅ Direct contract creates with nonce
- ✅ Pre-signed transaction stored (encrypted)
- ✅ Freelancer can accept
- ✅ Auto-approval triggers
- ✅ Contract goes active instantly

## 🔐 Security Checks

- ✅ Encrypted transaction is gibberish in MongoDB
- ✅ Cannot replay transaction (nonce consumed)
- ✅ Unauthorized users cannot access stored transactions
- ✅ Transaction never exposed in API responses

## 🎉 Ready for Production

After successful local testing:
1. Push to GitHub
2. Deploy backend to Render (add ENCRYPTION_KEY env var)
3. Deploy frontend to Vercel
4. Test on mainnet with small amount
5. Monitor first few transactions
6. Document any issues

---

**Current Status:** ✅ Backend configured, ready to start testing!
