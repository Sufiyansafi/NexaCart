import { useParams } from "react-router-dom";
import { useState } from "react";
import products from "../data/products";

function ProductDetails() {
    const { id } = useParams();

    const product = products.find(
        (item) => item.id === Number(id)
    );

    const [rating, setRating] = useState(5);
    const [review, setReview] = useState("");

    if (!product) {
        return <h2>Product Not Found</h2>;
    }

    return (
        <div className="product-details">
            <div className="details-image">
                <span>{product.icon}</span>
            </div>

            <div className="details-info">
                <h1>{product.name}</h1>

                <p>Category: {product.category}</p>

                <h2>₹{product.price}</h2>

                <p>⭐ {product.rating} / 5</p>

                <p>Available Stock: {product.stock}</p>

                <h3>Customer Reviews</h3>

                <select
                    value={rating}
                    onChange={(e) => setRating(Number(e.target.value))}
                >
                    <option value="5">5 Stars</option>
                    <option value="4">4 Stars</option>
                    <option value="3">3 Stars</option>
                    <option value="2">2 Stars</option>
                    <option value="1">1 Star</option>
                </select>

                <textarea
                    placeholder="Write your review..."
                    value={review}
                    onChange={(e) => setReview(e.target.value)}
                />

                <button
                    onClick={() => {
                        if (!review.trim()) {
                            alert("Please write a review");
                            return;
                        }

                        alert(`Review submitted: ${rating} Stars`);
                        setReview("");
                    }}
                >
                    Submit Review
                </button>
            </div>
        </div>
    );
}

export default ProductDetails;