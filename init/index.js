const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

(async function main() {
  try {
    await mongoose.connect(MONGO_URL);
    console.log("✅ Connected to MongoDB");

    await initDB();
  } catch (err) {
    console.log("❌ MongoDB connection error:", err);
  } finally {
    await mongoose.connection.close();
    console.log("🔌 MongoDB connection closed");
  }
})();

const initDB = async () => {
  try {
    await Listing.deleteMany({});
    
    initData.data = initData.data.map((obj) => ({
      ...obj,
      owner: "697dc40b6332458696408826" // default owner
    }));

    await Listing.insertMany(initData.data);
    console.log("📦 Database initialized with sample data");
  } catch (err) {
    console.log("❌ Error initializing DB:", err);
  }
};
