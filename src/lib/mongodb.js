import mongoose from "mongoose";

const MONGODB_URI = "mongodb://Shadow:Shadowdomain2026@ac-wtwdi9t-shard-00-00.3yoflc1.mongodb.net:27017,ac-wtwdi9t-shard-00-01.3yoflc1.mongodb.net:27017,ac-wtwdi9t-shard-00-02.3yoflc1.mongodb.net:27017/?ssl=true&replicaSet=atlas-clec76-shard-0&authSource=admin&appName=cluster-anzhu";

if (!MONGODB_URI) {
  throw new Error("Please add your Mongo URI");
}

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

async function connectDB() {

  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {

    cached.promise = mongoose.connect(MONGODB_URI).then((mongoose) => {
      return mongoose;
    });

  }

  cached.conn = await cached.promise;

  return cached.conn;
}

export default connectDB;