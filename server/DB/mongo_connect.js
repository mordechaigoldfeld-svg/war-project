import {MongoClient} from "mongodb"
import "dotenv/config"

const MONGO_URI = process.env.MONGO_URI


const client = new MongoClient(MONGO_URI)



export async function connectDB() {
  try {
    await client.connect();
    console.log("MongoDB successfully connected...");
  } catch (err) {
    console.error("Failed to connect to MongoDB:", err);
    process.exit(1);
  }
}



// const db = client.db("war-game")


// export default db





// const users = db .collection("game")
