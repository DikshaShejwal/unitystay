import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

mongoose.connect(process.env.MONGO_URI, { dbName: "UnityStay" })
.then(() => {
  console.log("✅ Connected successfully!");
  process.exit(0);
})
.catch(err => {
  console.error("❌ Connection failed:", err.message);
  process.exit(1);
});
