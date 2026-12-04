import dns from 'dns';
dns.setServers(['8.8.8.8', '8.8.4.4']);

import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import connectDB from "../config/db.js";
import User from "../models/User.js";

const createAdmin = async () => {
  try {
    if (
      !process.env.ADMIN_EMAIL ||
      !process.env.ADMIN_PASSWORD ||
      !process.env.JWT_SECRET
    ) {
      throw new Error(
        "ADMIN_EMAIL, ADMIN_PASSWORD or JWT_SECRET missing in .env"
      );
    }

    await connectDB();

    const email = process.env.ADMIN_EMAIL.trim().toLowerCase();

    const hashedPassword = await bcrypt.hash(
      process.env.ADMIN_PASSWORD,
      10
    );

    let admin = await User.findOne({ email });

    if (admin) {
      admin.name =
        process.env.ADMIN_NAME || "NexaCart Admin";

      admin.password = hashedPassword;
      admin.role = "admin";

      await admin.save();

      console.log("Existing Admin Updated Successfully");
    } else {
      admin = await User.create({
        name: process.env.ADMIN_NAME || "NexaCart Admin",
        email,
        password: hashedPassword,
        role: "admin",
      });

      console.log("Admin Created Successfully");
    }

    console.log("Admin Email:", admin.email);
    console.log("Admin Role:", admin.role);

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.log("Create Admin Error:", error.message);

    await mongoose.disconnect().catch(() => {});
    process.exit(1);
  }
};

createAdmin();