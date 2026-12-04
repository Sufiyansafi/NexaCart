import { useEffect, useState } from "react";
import API from "../services/api";

function AdminOrders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    const token = localStorage.getItem("adminToken");

    const config = {
        headers: {
            Authorization: `Bearer ${token}`
        }
    };

    const loadOrders = async () => {
        try {
            const response = await API.get(
                "/orders/admin/all",
                config
            );

            setOrders(response.data);

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Orders load failed"
            );

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadOrders();
    }, []);

    const updateStatus = async (orderId, status) => {
        try {
            await API.patch(
                `/orders/admin/${orderId}/status`,
                { status },
                config
            );

            alert("Order Status Updated!");

            loadOrders();

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Status update failed"
            );
        }
    };

    if (loading) {
        return <h2>Loading Orders...</h2>;
    }

    return (
        <div className="admin-orders">

            <h1>Manage Customer Orders</h1>

            {orders.length === 0 ? (
                <p>No Orders Found</p>
            ) : (
                orders.map((order) => (
                    <div className="order-card" key={order._id}>

                        <h3>Order ID: {order._id}</h3>

                        <p>
                            Customer: {order.user?.name || "Customer"}
                        </p>

                        <p>
                            Email: {order.user?.email || "Not Available"}
                        </p>

                        <p>Total: ₹{order.totalAmount}</p>

                        <p>Payment: {order.paymentMethod}</p>

                        <p>
                            Delivery: {order.shippingAddress.fullName},
                            {" "}{order.shippingAddress.city}
                        </p>

                        <h3>Status: {order.orderStatus}</h3>

                        <select
                            value={order.orderStatus}
                            onChange={(e) =>
                                updateStatus(order._id, e.target.value)
                            }
                        >
                            <option value="Pending">Pending</option>
                            <option value="Processing">Processing</option>
                            <option value="Shipped">Shipped</option>
                            <option value="Delivered">Delivered</option>
                            <option value="Cancelled">Cancelled</option>
                        </select>

                        <h4>Ordered Products</h4>

                        {order.items.map((item, index) => (
                            <p key={index}>
                                {item.name} × {item.quantity}
                            </p>
                        ))}

                    </div>
                ))
            )}

        </div>
    );
}

export default AdminOrders;