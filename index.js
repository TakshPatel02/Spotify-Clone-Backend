import 'dotenv/config';
import express from "express";
import cookieParser from 'cookie-parser';
import connectDB from "./connection.js";
import authRoutes from './routes/auth.routes.js';

const app = express();
const PORT = process.env.PORT;

// Start the server after connecting to the database
const startServer = async () => {
    await connectDB(process.env.MONGO_URI);
    app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
}

// Middleware
app.use(express.json());
app.use(cookieParser());

app.get("/", (req, res) => {
    res.send("Hello World!");
});

// Routes
app.use("/api/auth", authRoutes);

startServer();