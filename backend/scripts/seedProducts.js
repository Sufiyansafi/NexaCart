import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Product from "../models/Product.js";

dotenv.config();

const demoProducts = [
    {
        name: "HP Laptop",
        description: "HP laptop for daily work and study.",
        price: 45000,
        category: "Laptop",
        image: "https://placehold.co/600x400?text=HP+Laptop",
        stock: 10,
        rating: 4.5,
    },
    {
        name: "Wireless Mouse",
        description: "Wireless mouse with comfortable design.",
        price: 799,
        category: "Accessories",
        image: "https://placehold.co/600x400?text=Wireless+Mouse",
        stock: 20,
        rating: 4.3,
    },
    {
        name: "Mechanical Keyboard",
        description: "Mechanical keyboard for work and gaming.",
        price: 2499,
        category: "Accessories",
        image: "https://placehold.co/600x400?text=Keyboard",
        stock: 15,
        rating: 4.7,
    },
];

const seedProducts = async () => {
    try {
        await connectDB();

        // Existing products delete nahi honge.
        // Same demo names dobara insert nahi honge.
        for (const item of demoProducts) {
            const exists = await Product.findOne({
                name: item.name,
            });

            if (!exists) {
                await Product.create(item);
                console.log(`Added: ${item.name}`);
            } else {
                console.log(`Already exists: ${item.name}`);
            }
        }

        const count = await Product.countDocuments();

        console.log("Total Products:", count);
        process.exit(0);
    } catch (error) {
        console.log("Seed Error:", error.message);
        process.exit(1);
    }
};

seedProducts();