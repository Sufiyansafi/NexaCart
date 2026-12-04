import { useEffect, useState } from "react";
import API from "../services/api";

function MyOrders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadOrders = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await API.get("/orders/my", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                setOrders(response.data);

            } catch (error) {
                alert(
                    error.response?.data?.message ||
                    "Orders load nahi ho paaye"
                );

            } finally {
                setLoading(false);
            }
        };

        loadOrders();
    }, []);

    if (loading) {
        return <h2>Loading Orders...</h2>;
    }

    return (
        <div className="my-orders">

            <h1>My Orders</h1>

            {orders.length === 0 ? (
                <p>You have not placed any orders yet.</p>
            ) : (
                orders.map((order) => (
                    <div className="order-card" key={order._id}>

                        <h3>Order ID: {order._id}</h3>

                        <p>
                            Date: {new Date(order.createdAt).toLocaleDateString()}
                        </p>

                        <p>
                            Total: ₹{order.totalAmount}
                        </p>

                        <p>
                            Payment: {order.paymentMethod}
                        </p>

                        <p>
                            Payment Status: {order.paymentStatus}
                        </p>

                        <h3>
                            Order Status: {order.orderStatus}
                        </h3>

                        <h4>Products</h4>

                        {order.items.map((item, index) => (
                            <p key={index}>
                                {item.name} × {item.quantity} – ₹
                                {item.price * item.quantity}
                            </p>
                        ))}

                        <h4>Delivery Address</h4>

                        <p>
                            {order.shippingAddress.fullName},
                            {" "}{order.shippingAddress.address},
                            {" "}{order.shippingAddress.city},
                            {" "}{order.shippingAddress.state},
                            {" "}{order.shippingAddress.pincode}
                        </p>

                    </div>
                ))
            )}

        </div>
    );
}

export default MyOrders;