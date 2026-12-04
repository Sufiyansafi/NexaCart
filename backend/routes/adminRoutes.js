import express from "express";
import Product from "../models/Product.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// सभी Admin APIs सुरक्षित रहेंगी
router.use(protect, adminOnly);

// Add Product
router.post("/products", async (req, res) => {
    try {
        const product = await Product.create(req.body);

        res.status(201).json({
            message: "Product Added Successfully",
            product
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// Edit Product
router.put("/products/:id", async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!product) {
            return res.status(404).json({
                message: "Product Not Found"
            });
        }

        res.json({
            message: "Product Updated Successfully",
            product
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// Delete Product
router.delete("/products/:id", async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product Not Found"
            });
        }

        res.json({
            message: "Product Deleted Successfully"
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

export default router;