import 'dotenv/config';
import express from "express";
import connectDB from "./connection.js";
import authRoutes from './routes/auth.routes.js';

const app = express();
const PORT = process.env.PORT;

// Start the server after connecting to the database
const startServer = async () => {
    try {
        await connectDB(process.env.MONGO_URI);

        app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));

    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

// Middleware
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Hello World!");
});

// Routes
app.use("/api/auth", authRoutes);

startServer();