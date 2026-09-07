import mongoose from 'mongoose';

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

export default async function connectToDatabase() {
  if (cached.conn) return cached.conn;

  const mongodbUri = process.env.MONGODB_URI;
  if (!mongodbUri) throw new Error('Please define MONGODB_URI in .env.local');

  if (!cached.promise) {
    cached.promise = mongoose.connect(mongodbUri, { bufferCommands: false });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}