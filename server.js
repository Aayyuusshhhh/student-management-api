
require('dotenv').config();

const express = require("express");
const connectDB = require("./database");
const studentRoutes = require("./routes/studentRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).send("Student API is running!!");
});

app.use("/api/students", studentRoutes);

async function startServer() {
    try {
        await connectDB();
        app.listen(PORT, () => {
            console.log(`Server is running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('Error in starting the server', error.message);
        process.exit(1);
    }
}

startServer();
