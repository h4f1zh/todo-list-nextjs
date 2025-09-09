// src/lib/mongoose.ts
import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/todoapp';

if (!MONGODB_URI) {
  throw new Error('Please define the MONGODB_URI environment variable');
}

// Definisikan interface untuk cached connection
interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

// Deklarasi global dengan type yang tepat
declare global {
  // eslint-disable-next-line no-var
  var mongoose: MongooseCache | undefined;
}

// Inisialisasi cached dengan nilai dari global mongoose atau objek baru
const globalWithMongoose = global as typeof globalThis & {
  mongoose?: MongooseCache;
};

// Inisialisasi cached object
let cached: MongooseCache = globalWithMongoose.mongoose || {
  conn: null,
  promise: null,
};

// Jika tidak ada di global, simpan ke global
if (!globalWithMongoose.mongoose) {
  globalWithMongoose.mongoose = cached;
}

async function connectToDatabase(): Promise<typeof mongoose> {
  // Jika sudah terhubung, kembalikan koneksi yang ada
  if (cached.conn) {
    return cached.conn;
  }

  // Jika belum ada promise koneksi, buat promise baru
  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
      serverSelectionTimeoutMS: 5000, // Timeout setelah 5 detik
      socketTimeoutMS: 45000, // Close sockets setelah 45 detik inactivity
    };

    cached.promise = mongoose.connect(MONGODB_URI, opts)
      .then((mongooseInstance) => {
        console.log('✅ MongoDB connected successfully');
        return mongooseInstance;
      })
      .catch((error) => {
        console.error('❌ MongoDB connection error:', error);
        // Reset promise pada error
        cached.promise = null;
        throw error;
      });
  }

  try {
    // Tunggu promise koneksi terselesaikan
    cached.conn = await cached.promise;
  } catch (error) {
    // Reset promise jika terjadi error
    cached.promise = null;
    throw error;
  }

  return cached.conn;
}

export default connectToDatabase;