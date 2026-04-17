import { MongoClient } from "mongodb";

type Dish = {
  name: string;
  price: number;
  tags: string[];
  available: boolean;
};

async function run() {
  const client = new MongoClient("mongodb://localhost:27017");

  try {
    await client.connect();
    console.log("Connected to MongoDB");

    const db = client.db("fastbite");
    const dishes = db.collection<Dish>("dishes");
    const orders = db.collection("orders");

    // -------- TASK 1: INSERT --------
    await dishes.insertMany([
      { name: "dosa", price: 40, tags: ["spicy"], available: true },
      { name: "idli", price: 30, tags: ["soft"], available: true },
      { name: "puri", price: 50, tags: ["fried"], available: true },
      {
        name: "Tofu Buddha Bowl",
        price: 9.5,
        tags: ["vegan", "gluten-free"],
        available: true
      }
    ]);
    console.log("Inserted dishes");

    // -------- TASK 2: FIND --------
    const availableDishes = await dishes.find({ available: true }).toArray();
    console.log("Available dishes:", availableDishes);

    const cheapDishes = await dishes
      .find({ price: { $lt: 50 } })
      .toArray();
    console.log("Cheap dishes:", cheapDishes);

    const veganDishes = await dishes
      .find({ tags: "vegan" })
      .toArray();
    console.log("Vegan dishes:", veganDishes);

    const projected = await dishes
      .find({}, { projection: { name: 1, price: 1, _id: 0 } })
      .toArray();
    console.log("Projection:", projected);

    // -------- TASK 3: UPDATE --------
    await dishes.updateOne(
      { name: "dosa" },
      { $inc: { price: 10 } }
    );

    await dishes.updateOne(
      { name: "idli" },
      { $set: { available: false } }
    );

    await dishes.updateOne(
      { name: "dosa" },
      { $push: { tags: "popular" } }
    );

    console.log("Updated dishes");

    // -------- TASK 4: DELETE --------
    await dishes.deleteMany({ available: false });
    await dishes.deleteOne({ name: "puri" });

    console.log("Deleted dishes");

    // -------- TASK 5: ORDERS --------
    const orderResult = await orders.insertOne({
      items: [
        { name: "dosa", quantity: 2 },
        { name: "idli", quantity: 1 }
      ],
      status: "preparing"
    });

    console.log("Order created:", orderResult.insertedId);

    await orders.updateOne(
      { _id: orderResult.insertedId },
      { $set: { status: "delivered" } }
    );

    const deliveredOrders = await orders
      .find({ status: "delivered" })
      .toArray();

    console.log("Delivered orders:", deliveredOrders);

  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
  }
}

run();