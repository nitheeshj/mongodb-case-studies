import { MongoClient, ObjectId } from "mongodb";

const uri = "mongodb://127.0.0.1:27017";
const client = new MongoClient(uri);

async function refundPayment(transactionId: string) {
  await client.connect();

  const db = client.db("fintrust");
  const users = db.collection("users");
  const transactions = db.collection("transactions");

  const session = client.startSession();

  try {
    // START TRANSACTION
    session.startTransaction();

    // 1. Fetch original transaction
    const originalTx = await transactions.findOne(
      { _id: new ObjectId(transactionId) },
      { session }
    );

    if (!originalTx) {
      throw new Error("Transaction not found");
    }

    // 2. Validate status
    if (originalTx.status === "refunded") {
      throw new Error("Already refunded");
    }

    const { from, to, amount } = originalTx;

    // 3. Fetch users
    const alice = await users.findOne({ _id: from }, { session });
    const bob = await users.findOne({ _id: to }, { session });

    if (!alice || !bob) {
      throw new Error("User not found");
    }

    // 4. Check Bob balance
    if (bob.balance < amount) {
      throw new Error("Insufficient balance for refund");
    }

    // 5. Update balances
    await users.updateOne(
      { _id: from },
      { $inc: { balance: amount } },
      { session }
    );

    await users.updateOne(
      { _id: to },
      { $inc: { balance: -amount } },
      { session }
    );

    // 6. Update original transaction
    await transactions.updateOne(
      { _id: originalTx._id },
      { $set: { status: "refunded" } },
      { session }
    );

    // 7. Insert refund transaction
    await transactions.insertOne(
      {
        from: to, // Bob → Alice
        to: from,
        amount,
        type: "refund",
        status: "completed",
        createdAt: new Date(),
      },
      { session }
    );

    // COMMIT
    await session.commitTransaction();
    console.log("Refund successful");
  } catch (error) {
    // ROLLBACK
    await session.abortTransaction();
    console.error("Refund failed:", (error as Error).message);
  } finally {
    // CLEANUP
    await session.endSession();
    await client.close();
  }
}

// 🔁 Call function (replace with real transaction ID)
refundPayment("665f4d7e8b3e6c1e24a7b3e9");