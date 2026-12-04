import { Link } from "react-router-dom";

import {
    ShoppingCart,
    Heart,
    Search,
    User
} from "lucide-react";

import { useSelector } from "react-redux";

function Navbar() {

    // Redux Store से Cart Data लेना
    const cart = useSelector(
        (state) => state.shop.cart
    );

    // Cart में कुल Products की Quantity
    const cartCount = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    return (
        <nav className="navbar">

            {/* Logo */}
            <Link to="/" className="logo">
                Nexa<span>Cart</span>
            </Link>

            {/* Navigation Links */}
            <div className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/products">Products</Link>
                <Link to="/wishlist">Wishlist</Link>
            </div>

            {/* Search Bar */}
            <div className="search-box">
                <input
                    type="text"
                    placeholder="Search products..."
                />

                <Search size={20} />
            </div>

            {/* Navbar Icons */}
            <div className="nav-icons">

                <Link to="/login">
                    <User size={22} />
                </Link>

                <Link to="/wishlist">
                    <Heart size={22} />
                </Link>

                <Link to="/cart" className="cart-link">
                    <ShoppingCart size={22} />

                    <span className="cart-count">
                        {cartCount}
                    </span>
                </Link>

            </div>

        </nav>
    );
}

export default Navbar;