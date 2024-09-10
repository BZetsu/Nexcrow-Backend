**Lib/NexusProgram/escrow/freelancerApply**  
- Store `description`
- Freelancer address: `anchorWallet.publicKey.toBase58()` as `freelancerAddress`
- Store `escrow` as `escrow.toBase58()`  

---

**Lib/NexusProgram/escrow/init_escrow**  
- Fields:
  - `contact_name`: `String`
  - `deadline`: `i64`
  - `amount`: `u64`
  - `telegram_link`: `String`
  - `materials`: `String` (To be added when freelancer submits work)
  - `description`: `String`
  - `private`: Boolean (will be added later)
- Store `escrow` as `escrow.toBase58()`
- Address: `anchorWallet.publicKey.toBase58()`

---

**Lib/NexusProgram/escrow/submit**  
- `materials`: This will now be added to the struct.

---

**Lib/NexusProgram/escrow/update_escrow**  
- Updates the struct above:
  - `deadline`
  - `telegram_link`
  - `private`

---

**Lib/NexusProgram/escrow/cancel_escrow**  
- Deletes the escrow struct.

---

**Lib/user/init_user**  
- Fields:
  - `name`
  - `image`
  - `category`
  - `roles`
  - `levelOfExpertise`
  - `paymentRatePerHour`: `new BN(payment_rate_per_hour)`
  - `profileOverview`
  - `others`
  - `negotiation`
  - `portfolio`
  - `resume`
  - `tosp`
  - `timezone`
  - `country`
  - `twitter`
- Address: `anchorWallet.publicKey.toBase58()`
- User: `user.toBase58()`

---

**Lib/user/update_user**  
- Updates the struct above:
  - `name`
  - `image`
  - `category`
  - `roles`
  - `levelOfExpertise`
  - `paymentRatePerHour`: `new BN(Number(payment_rate_per_hour))`
  - `profileOverview`
  - `negotiation`
  - `others`
  - `linkedin`
  - `twitter`
  - `website`
  - `discordId`
  - `telegramId`
  - `resume`
  - `portfolio`

---

**Lib/user/close_user**  
- Deletes the user struct.

---

Let me know if this works for you!