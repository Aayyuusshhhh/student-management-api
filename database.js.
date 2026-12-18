
const mongoose = require("mongoose");

async function connectDB() {
    const mongoURI = process.env.MONGODB_URI;

    if (!mongoURI) {
        throw new Error("MONGODB_URI is not found!");
    }

    try {
        await mongoose.connect(mongoURI, {
            serverSelectionTimeoutMS: 10000
        });

        console.log("MongoDB connected successfully!!");
        console.log("Database", mongoose.connection.name);
        console.log("Host", mongoose.connection.host);

    } catch (error) {
        console.error("MongoDB connection failed!!");
        console.error("Reason:", error.message);
        throw error;
    }
}

mongoose.connection.on("disconnected", () => {
    console.error("MongoDB Disconnected!!");
});

module.exports = connectDB;
