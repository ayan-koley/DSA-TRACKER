import 'dotenv/config';
import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
    } catch (e) {
        console.error("Error connecting to MongoDB:", e.message);
        process.exit(1);
    }
}
