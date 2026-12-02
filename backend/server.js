
require("dotenv").config();

const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const cors = require("cors");

// =====================================
// IMPORT ROUTES
// =====================================
const laundryRoutes = require("./routes/laundry");
const bookingRoutes = require("./routes/bookings");
const haircutRoutes = require("./routes/haircut");
const cleaningRoutes = require("./routes/cleaning");
const adminRoutes = require("./routes/admin");
const paymentRoutes = require("./routes/payment");

const app = express();

// =====================================
// MIDDLEWARE
// =====================================
app.use(cors({
    origin: [
        "https://amehkingsley4-bot.github.io",
        "http://localhost:5500",
        "http://127.0.0.1:5500"
    ],
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// =====================================
// API ROUTES
// =====================================
app.use("/api/bookings", bookingRoutes);
app.use("/api/bookings/laundry", laundryRoutes);

app.use("/api/bookings/haircut", haircutRoutes);
app.use("/api/bookings/cleaning", cleaningRoutes);

app.use("/api/admin", adminRoutes);
app.use("/api/payment", paymentRoutes);

// =====================================
// FRONTEND
// =====================================
const frontendPath = path.join(__dirname, "..", "frontend");

console.log("Serving frontend from:", frontendPath);

app.use(express.static(frontendPath));

// =====================================
// HOMEPAGE
// =====================================
app.get("/", (req, res) => {
    res.sendFile(path.join(frontendPath, "index.html"));
});

// =====================================
// CONNECT TO MONGODB ATLAS
// AND START SERVER
// =====================================
const PORT = process.env.PORT || 5000;

async function startServer() {
    try {
        // Check MongoDB connection variable
        if (!process.env.MONGODB_URI) {
            throw new Error(
                "MONGODB_URI is missing from environment variables."
            );
        }

        // Connect to MongoDB Atlas
        await mongoose.connect(process.env.MONGODB_URI);

        console.log("MongoDB connected successfully");

        // Start Express server
        app.listen(PORT, "0.0.0.0", () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
        process.exit(1);
    }
}

startServer();
