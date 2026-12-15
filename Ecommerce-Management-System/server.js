
const express = require("express");
const path = require("path");

require("dotenv").config({
    path: path.join(__dirname, ".env")
});

const connectDB = require("./config/db");
const productRoutes = require("./routes/productRoutes");

const app = express();

app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("E-Commerce API is running!");
});

// Product Routes
app.use("/api/products", productRoutes);

const PORT = process.env.PORT || 3005;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();
