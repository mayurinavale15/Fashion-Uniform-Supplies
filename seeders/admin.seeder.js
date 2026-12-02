// Run this once to create your admin account:
//   node src/seeders/admin.seeder.js

//Apis/seeders/seeder.js
import dotenv from "dotenv";
import "dotenv/config";
import mongoose from "mongoose";
import connectDB from "../db/connectDB.js";
import User from "../models/user.model.js";
import ROLES from "../constants/roles.js";

dotenv.config();

const seedAdmin = async () => {
  await connectDB();

  const name = process.env.ADMIN_NAME || "Mayuri Navale";
  const email = process.env.ADMIN_EMAIL || "mayurinavale15@gmail.com";
  // const password = process.env.ADMIN_PASSWORD || "admin@123";
const password = process.env.ADMIN_PASSWORD;

if (!password) {
  throw new Error("ADMIN_PASSWORD is required in .env");
}

  const existing = await User.findOne({ email });
  if (existing) {
    console.log(`⚠️  Admin already exists with email: ${email}`);
    return mongoose.connection.close();
  }

  const admin = await User.create({ name, email, password, role: ROLES.ADMIN });

  console.log(`✅ Admin created successfully: ${admin.email}`);
  mongoose.connection.close();
};

seedAdmin().catch((err) => {
  console.error("❌ Seeding failed:", err.message);
  process.exit(1);
});