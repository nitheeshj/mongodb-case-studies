import { MongoClient, Db, Collection } from "mongodb";


// Define types
interface WatchHistory {
  movie: string;
  genre: string;
  country: string;
  views: number;
  rating: number;
  year: number;
}


//connection setup
const uri = "mongodb://localhost:27017";
const client = new MongoClient(uri);


//logic
async function run() {
  try {
    await client.connect();
    console.log("Connected to MongoDB");

    const db: Db = client.db("movieFlix");
    const collection: Collection<WatchHistory> = db.collection("watchHistory");

    const pipeline = [
      { $match: { year: 2024 } },
      {
        $group: {
          _id: "$genre",
          totalViews: { $sum: "$views" },
          avgRating: { $avg: "$rating" }
        }
      },
      {
        $match: {
          totalViews: { $gt: 10000 }
        }
      },
      {
        $project: {
          _id: 0,
          genre: "$_id",
          totalViews: 1,
          avgRating: { $round: ["$avgRating", 1] }
        }
      }
    ];

    const result = await collection.aggregate(pipeline).toArray();

    console.log("Result:");
    console.log(result);

  } catch (error) {
    console.error("Error:", error);
  } finally {
    await client.close();
  }
}

run();