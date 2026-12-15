const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
//for frontend to backend communication
const cookieParser = require('cookie-parser');
// for parsing cookies, jwt token access.

const authRoutes = require("./routes/authRoutes");
dotenv.config();

const app = express();

app.use(express.json());

// Middleware to parse JSON request bodies

const connectDB = require('./config/db');
connectDB(); // Connect to MongoDB

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use(cookieParser());

app.use("/api/auth", authRoutes);
// url becomes http://localhost:5000/api/auth/register


// // Test route
// app.get("/", (req, res) => {
//     res.json({
//         success: true,
//         message: "CareerMate AI API is running 🚀"
//     });
// });

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});


