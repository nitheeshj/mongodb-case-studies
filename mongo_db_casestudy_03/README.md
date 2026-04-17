# MongoDB Transactions Case Study – FinTrust Wallet

## Task 1: Refund a Payment

### Objective

Implement a refund system where:

* Sender gets money back
* Receiver loses money
* Original transaction is marked as "refunded"
* A new refund transaction is recorded

---

### Implementation Steps

1. Start a MongoDB session
2. Start a transaction
3. Fetch the original transaction
4. Validate:

   * Transaction exists
   * Not already refunded
   * Receiver has sufficient balance
5. Update balances:

   * Add amount to sender
   * Deduct amount from receiver
6. Update original transaction → "refunded"
7. Insert new transaction → type: "refund"
8. Commit transaction
9. On error → rollback

---

## Task 2: Ensure ACID Compliance

### Atomicity

All operations succeed or none do (rollback on failure)

### Consistency

Balances and transaction history remain correct

### Isolation

Uncommitted changes are not visible to other operations

### Durability

Committed changes persist even after failure

---

## Testing

### Test 1: Successful Refund

* Alice: 500 → 600
* Bob: 300 → 200
* Transaction updated and refund recorded

---

### Test 2: Duplicate Refund

* Prevented using status check

---

### Test 3: Insufficient Balance

* Transaction aborted
* No changes applied (rollback confirmed)

---
## Data Setup

The sample data is provided in `sampleData.json`.

Note:

* ObjectIds in `sampleData.json` are represented as strings.
* They are converted to `ObjectId` when inserting into MongoDB.

Data was inserted manually using `mongosh` for testing.

---

## Conclusion

This implementation ensures:

* Safe multi-document updates
* Reliable financial operations
* Proper audit trail using transactions
