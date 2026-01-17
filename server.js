import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

// load env variables
dotenv.config();



const app = express();

// middleware
app.use(cors());
app.use(express.json());

// test route
app.get("/", (req, res) => {
    res.send("Backend server running successfully 🚀");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    // connect database
    connectDB();
    console.log(`Server running on http://localhost:${PORT}`);
});