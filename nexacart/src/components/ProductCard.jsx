import { useDispatch, useSelector } from "react-redux";

import {
    addToCart,
    toggleWishlist
} from "../redux/shopSlice";

function ProductCard({ product }) {

    const dispatch = useDispatch();

    const wishlist = useSelector(
        (state) => state.shop.wishlist
    );

    const isFavorite = wishlist.some(
        (item) => item.id === product.id
    );

    return (
        <div className="product-card">

            <div className="product-visual">

                <span className="product-badge">
                    {product.badge}
                </span>

                <button
                    className="wishlist-btn"
                    onClick={() => dispatch(toggleWishlist(product))}
                >
                    {isFavorite ? "❤️" : "🤍"}
                </button>

                <span className="product-icon">
                    {product.icon}
                </span>

            </div>

            <div className="product-info">

                <p className="product-category">
                    {product.category}
                </p>

                <h3>{product.name}</h3>

                <p className="product-rating">
                    ⭐ {product.rating} / 5
                </p>

                <div className="product-prices">
                    <strong>₹{product.price}</strong>
                    <del>₹{product.oldPrice}</del>
                </div>

                <p className="stock-status">
                    {product.stock > 0
                        ? `In Stock: ${product.stock}`
                        : "Out of Stock"}
                </p>

                <button
                    className="add-cart-btn"
                    disabled={product.stock === 0}
                    onClick={() => dispatch(addToCart(product))}
                >
                    {product.stock > 0
                        ? "Add to Cart"
                        : "Unavailable"}
                </button>

            </div>

        </div>
    );
}

export default ProductCard;