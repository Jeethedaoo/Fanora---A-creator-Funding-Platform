
import mongoose from "mongoose";

const MONGODB_URI =
    process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/fanora";

// Reuse the connection during Next.js development and hot reloads.
let cached = global.mongoose;

if (!cached) {
    cached = global.mongoose = {
        conn: null,
        promise: null,
    };
}

const connectDB = async () => {
    if (cached.conn) {
        return cached.conn;
    }

    if (!cached.promise) {
        cached.promise = mongoose
            .connect(MONGODB_URI)
            .then((mongooseInstance) => mongooseInstance)
            .catch((error) => {
                cached.promise = null;
                throw error;
            });
    }

    try {
        cached.conn = await cached.promise;

        console.log(
            `MongoDB Connected: ${cached.conn.connection.host}`
        );

        return cached.conn;
    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
        throw error;
    }
};

export default connectDB;