import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

import {
    removeFromCart,
    increaseQuantity,
    decreaseQuantity
} from "../redux/shopSlice";

function Cart() {
    const dispatch = useDispatch();

    const cart = useSelector(
        (state) => state.shop.cart
    );

    const total = cart.reduce(
        (sum, item) => sum + Number(item.price) * item.quantity,
        0
    );

    return (
        <section className="cart-section">

            <h1>My Shopping Cart</h1>

            {cart.length === 0 ? (
                <>
                    <h2>Your Cart is Empty!</h2>

                    <Link to="/products">
                        Continue Shopping
                    </Link>
                </>
            ) : (
                <>
                    {cart.map((item) => (
                        <div className="cart-item" key={item.id}>

                            <h3>
                                {item.icon || "🛍️"} {item.name}
                            </h3>

                            <p>Price: ₹{item.price}</p>

                            <div className="quantity-controls">

                                <button
                                    onClick={() =>
                                        dispatch(decreaseQuantity(item.id))
                                    }
                                >
                                    -
                                </button>

                                <span>{item.quantity}</span>

                                <button
                                    onClick={() =>
                                        dispatch(increaseQuantity(item.id))
                                    }
                                >
                                    +
                                </button>

                            </div>

                            <p>
                                Subtotal: ₹
                                {Number(item.price) * item.quantity}
                            </p>

                            <button
                                className="remove-btn"
                                onClick={() =>
                                    dispatch(removeFromCart(item.id))
                                }
                            >
                                Remove
                            </button>

                        </div>
                    ))}

                    <h2 className="cart-total">
                        Total: ₹{total}
                    </h2>

                    <Link
                        to="/checkout"
                        className="checkout-btn"
                    >
                        Proceed to Checkout
                    </Link>
                </>
            )}

        </section>
    );
}

export default Cart;