import express from "express";
import mongoose from "mongoose";

import Order from "../models/Order.js";
import Product from "../models/Product.js";

import {
    protect,
    adminOnly
} from "../middleware/authMiddleware.js";

const router = express.Router();

// CUSTOMER: Place Order
router.post("/", protect, async (req, res) => {
    try {
        const {
            items,
            shippingAddress,
            paymentMethod
        } = req.body;

        if (!Array.isArray(items) || items.length === 0) {
            return res.status(400).json({
                message: "Cart is empty"
            });
        }

        const requiredFields = [
            "fullName",
            "phone",
            "address",
            "city",
            "state",
            "pincode"
        ];

        for (const field of requiredFields) {
            if (!shippingAddress?.[field]?.toString().trim()) {
                return res.status(400).json({
                    message: `${field} is required`
                });
            }
        }

        if (!["COD", "DEMO"].includes(paymentMethod)) {
            return res.status(400).json({
                message: "Invalid payment method"
            });
        }

        // Validate products and quantities
        const productMap = new Map();
        let totalAmount = 0;

        for (const item of items) {
            if (
                !mongoose.isValidObjectId(item.productId) ||
                !Number.isInteger(item.quantity) ||
                item.quantity < 1
            ) {
                return res.status(400).json({
                    message: "Invalid product or quantity"
                });
            }

            const product = await Product.findById(item.productId);

            if (!product) {
                return res.status(404).json({
                    message: "Product not found"
                });
            }

            if (product.stock < item.quantity) {
                return res.status(400).json({
                    message: `${product.name} has insufficient stock`
                });
            }

            productMap.set(item.productId, {
                product,
                quantity: item.quantity
            });

            totalAmount += product.price * item.quantity;
        }

        const orderItems = Array.from(productMap.values()).map(
            ({ product, quantity }) => ({
                product: product._id,
                name: product.name,
                price: product.price,
                quantity
            })
        );

        // Save order
        const order = await Order.create({
            user: req.user.id,
            items: orderItems,
            shippingAddress,
            totalAmount,
            paymentMethod,
            paymentStatus:
                paymentMethod === "DEMO" ? "Demo Only" : "Pending"
        });

        // Reduce stock after successful order creation
        for (const { product, quantity } of productMap.values()) {
            product.stock -= quantity;
            await product.save();
        }

        res.status(201).json({
            message: "Order placed successfully",
            order
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// CUSTOMER: Get My Orders
router.get("/my", protect, async (req, res) => {
    try {
        const orders = await Order.find({
            user: req.user.id
        }).sort({ createdAt: -1 });

        res.json(orders);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// ADMIN: Get All Orders
router.get("/admin/all", protect, adminOnly, async (req, res) => {
    try {
        const orders = await Order.find()
            .populate("user", "name email")
            .sort({ createdAt: -1 });

        res.json(orders);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// ADMIN: Update Order Status
router.patch(
    "/admin/:id/status",
    protect,
    adminOnly,
    async (req, res) => {
        try {
            const allowedStatuses = [
                "Pending",
                "Processing",
                "Shipped",
                "Delivered",
                "Cancelled"
            ];

            const { status } = req.body;

            if (!allowedStatuses.includes(status)) {
                return res.status(400).json({
                    message: "Invalid order status"
                });
            }

            const order = await Order.findByIdAndUpdate(
                req.params.id,
                { orderStatus: status },
                { new: true, runValidators: true }
            );

            if (!order) {
                return res.status(404).json({
                    message: "Order not found"
                });
            }

            res.json({
                message: "Order status updated",
                order
            });

        } catch (error) {
            res.status(500).json({
                message: error.message
            });
        }
    }
);

export default router;