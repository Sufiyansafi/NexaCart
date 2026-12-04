import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    cart: [],
    wishlist: []
};

const shopSlice = createSlice({
    name: "shop",
    initialState,

    reducers: {
        // Add product to cart
        addToCart: (state, action) => {
            const product = action.payload;

            const existing = state.cart.find(
                (item) => item.id === product.id
            );

            if (existing) {
                existing.quantity += 1;
            } else {
                state.cart.push({
                    ...product,
                    quantity: 1
                });
            }
        },

        // Remove product from cart
        removeFromCart: (state, action) => {
            state.cart = state.cart.filter(
                (item) => item.id !== action.payload
            );
        },

        // Increase quantity
        increaseQuantity: (state, action) => {
            const item = state.cart.find(
                (item) => item.id === action.payload
            );

            if (item) {
                item.quantity += 1;
            }
        },

        // Decrease quantity
        decreaseQuantity: (state, action) => {
            const item = state.cart.find(
                (item) => item.id === action.payload
            );

            if (item && item.quantity > 1) {
                item.quantity -= 1;
            }
        },

        // Clear complete cart after successful order
        clearCart: (state) => {
            state.cart = [];
        },

        // Add or remove wishlist product
        toggleWishlist: (state, action) => {
            const product = action.payload;

            const existing = state.wishlist.find(
                (item) => item.id === product.id
            );

            if (existing) {
                state.wishlist = state.wishlist.filter(
                    (item) => item.id !== product.id
                );
            } else {
                state.wishlist.push(product);
            }
        }
    }
});

export const {
    addToCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    toggleWishlist
} = shopSlice.actions;

export default shopSlice.reducer;