import e from "express";
import mongoose from "mongoose";

const connectDB = async (uri) => {
    try {
        await mongoose.connect(uri);
        console.log("MongoDB connected successfully");

    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

export default connectDB;