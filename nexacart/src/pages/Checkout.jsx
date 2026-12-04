import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import { clearCart } from "../redux/shopSlice";

function Checkout() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const cart = useSelector((state) => state.shop.cart);

    const [formData, setFormData] = useState({
        fullName: "",
        phone: "",
        address: "",
        city: "",
        state: "",
        pincode: ""
    });

    const [paymentMethod, setPaymentMethod] = useState("COD");
    const [loading, setLoading] = useState(false);

    const total = cart.reduce(
        (sum, item) => sum + Number(item.price) * item.quantity,
        0
    );

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    const handlePlaceOrder = async (e) => {
        e.preventDefault();

        if (cart.length === 0) {
            alert("Your cart is empty!");
            navigate("/products");
            return;
        }

        const token = localStorage.getItem("token");

        if (!token) {
            alert("Please login before checkout.");
            navigate("/login");
            return;
        }

        try {
            setLoading(true);

            const orderData = {
                items: cart.map((item) => ({
                    productId: item._id || item.id,
                    quantity: item.quantity
                })),

                shippingAddress: formData,
                paymentMethod
            };

            await API.post("/orders", orderData, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            dispatch(clearCart());

            alert("Order Placed Successfully!");

            navigate("/my-orders");

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Order could not be placed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    if (cart.length === 0) {
        return (
            <section className="checkout-page">
                <h1>Your Cart is Empty!</h1>
                <button onClick={() => navigate("/products")}>
                    Continue Shopping
                </button>
            </section>
        );
    }

    return (
        <section className="checkout-page">

            <h1>Checkout</h1>
            <p>Complete your delivery details to place your order.</p>

            <div className="checkout-summary">
                <h2>Order Summary</h2>

                {cart.map((item) => (
                    <div key={item.id}>
                        <p>
                            {item.name} × {item.quantity}
                            {" — "}
                            ₹{item.price * item.quantity}
                        </p>
                    </div>
                ))}

                <h3>Total Amount: ₹{total}</h3>
            </div>

            <form onSubmit={handlePlaceOrder}>

                <h2>Shipping Address</h2>

                <input
                    type="text"
                    name="fullName"
                    placeholder="Full Name"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                />

                <input
                    type="tel"
                    name="phone"
                    placeholder="10 Digit Mobile Number"
                    value={formData.phone}
                    onChange={handleChange}
                    pattern="[0-9]{10}"
                    maxLength="10"
                    required
                />

                <textarea
                    name="address"
                    placeholder="Full Address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="city"
                    placeholder="City"
                    value={formData.city}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="state"
                    placeholder="State"
                    value={formData.state}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="pincode"
                    placeholder="6 Digit PIN Code"
                    value={formData.pincode}
                    onChange={handleChange}
                    pattern="[0-9]{6}"
                    maxLength="6"
                    required
                />

                <h2>Payment Method</h2>

                <label>
                    <input
                        type="radio"
                        name="paymentMethod"
                        value="COD"
                        checked={paymentMethod === "COD"}
                        onChange={(e) =>
                            setPaymentMethod(e.target.value)
                        }
                    />
                    Cash on Delivery
                </label>

                <label>
                    <input
                        type="radio"
                        name="paymentMethod"
                        value="DEMO"
                        checked={paymentMethod === "DEMO"}
                        onChange={(e) =>
                            setPaymentMethod(e.target.value)
                        }
                    />
                    Demo Payment
                </label>

                <button type="submit" disabled={loading}>
                    {loading ? "Placing Order..." : "Place Order"}
                </button>

            </form>

        </section>
    );
}

export default Checkout;