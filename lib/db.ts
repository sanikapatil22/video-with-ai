// Goal: Avoid multiple MongoDB connections
// global.mongoose → cache (per server instance)
// conn → already connected
// promise → connection in progress

import mongoose from "mongoose";

const MONGODB_URL = process.env.MONGODB_URL!

if (!MONGODB_URL) {
    throw new Error("Please define the MONGODB_URL environment variable");
}

let cached = global.mongoose;

if (!cached) {
    cached = global.mongoose = { conn: null, promise: null };
} 
    
export async function connectToDatabase() {
    if (cached.conn) {
        return cached.conn;
    }

    if (!cached.promise) {
        const opts = {
            bufferCommands: false,
        };

        cached.promise = mongoose.connect(MONGODB_URL, opts).then((mongoose) => {
            return mongoose;
        });
    }
    cached.conn = await cached.promise;
    return cached.conn;
}


//global.mongoose; comes from typesd.ts
// 🧠 Why you didn’t import global

// Because global is built-in in Node.js.

// 👉 It’s like:

// console
// process

// You don’t import those either.

// ⚡ So this works directly
// let cached = global.mongoose;

// Because:

// global already exists in the Node environment