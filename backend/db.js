
import dns from "node:dns";
import mongoose from "mongoose";

dns.setServers(["1.1.1.1", "8.8.8.8"]);

export async function connectDB() {
    console.log("Connecting to MongoDB...");

    const uri = process.env.MONGODB_URI;

    await mongoose.connect(uri, { dbName: "EBD-BnB" });

    console.log("Connected to MongoDB");
}
