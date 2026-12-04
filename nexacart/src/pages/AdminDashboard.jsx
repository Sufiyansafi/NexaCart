import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function AdminDashboard() {
    const [products, setProducts] = useState([]);

    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [category, setCategory] = useState("");
    const [stock, setStock] = useState("");
    const [description, setDescription] = useState("");

    const [editingId, setEditingId] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const navigate = useNavigate();

    const token = localStorage.getItem("adminToken");

    const config = {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    };

    // LOAD PRODUCTS
    const loadProducts = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await API.get("/products");

            // API response se actual array nikalein
            const productList = response.data.products || response.data;

            if (!Array.isArray(productList)) {
                throw new Error("Products data format is incorrect");
            }

            setProducts(productList);

        } catch (error) {
            console.log("Products Loading Error:", error);

            setProducts([]);

            setError(
                error.response?.data?.message ||
                error.message ||
                "Products load nahi ho paaye."
            );
        } finally {
            setLoading(false);
        }
    };

    // CHECK ADMIN LOGIN
    useEffect(() => {
        if (!token) {
            navigate("/admin/login");
            return;
        }

        loadProducts();
    }, []);

    // RESET FORM
    const resetForm = () => {
        setName("");
        setPrice("");
        setCategory("");
        setStock("");
        setDescription("");
        setEditingId(null);
    };

    // ADD OR UPDATE PRODUCT
    const handleSubmit = async (e) => {
        e.preventDefault();

        const productData = {
            name: name.trim(),
            price: Number(price),
            category: category.trim(),
            stock: Number(stock),
            description: description.trim(),
        };

        try {
            if (editingId) {
                await API.put(
                    `/admin/products/${editingId}`,
                    productData,
                    config
                );

                alert("Product Updated Successfully!");
            } else {
                await API.post(
                    "/admin/products",
                    productData,
                    config
                );

                alert("Product Added Successfully!");
            }

            resetForm();
            await loadProducts();

        } catch (error) {
            console.log("Product Save Error:", error);

            alert(
                error.response?.data?.message ||
                "Product operation failed"
            );
        }
    };

    // EDIT PRODUCT
    const handleEdit = (product) => {
        setEditingId(product._id);
        setName(product.name || "");
        setPrice(String(product.price ?? ""));
        setCategory(product.category || "");
        setStock(String(product.stock ?? ""));
        setDescription(product.description || "");

        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    // DELETE PRODUCT
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (!confirmDelete) return;

        try {
            await API.delete(
                `/admin/products/${id}`,
                config
            );

            alert("Product Deleted Successfully!");

            await loadProducts();

        } catch (error) {
            console.log("Delete Error:", error);

            alert(
                error.response?.data?.message ||
                "Delete Failed"
            );
        }
    };

    // ADMIN LOGOUT
    const handleLogout = () => {
        localStorage.removeItem("adminToken");
        localStorage.removeItem("adminUser");

        navigate("/admin/login");
    };

    return (
        <div className="admin-dashboard">

            {/* ADMIN HEADER */}
            <div className="admin-header">

                <div>
                    <h1>NexaCart Admin Dashboard</h1>
                    <p>Manage your store products and orders</p>
                </div>

                <div className="admin-header-actions">

                    <button
                        type="button"
                        onClick={() => navigate("/admin/orders")}
                    >
                        Manage Orders
                    </button>

                    <button
                        type="button"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>

                </div>

            </div>

            {/* ADMIN STATS */}
            <div className="admin-stats">

                <div className="admin-stat-card">
                    <h3>Total Products</h3>
                    <h2>{products.length}</h2>
                </div>

            </div>

            {/* PRODUCT FORM */}
            <div className="admin-form-card">

                <h2>
                    {editingId ? "Edit Product" : "Add New Product"}
                </h2>

                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        placeholder="Product Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />

                    <input
                        type="number"
                        placeholder="Price"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        min="0"
                        required
                    />

                    <input
                        type="text"
                        placeholder="Category"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        required
                    />

                    <input
                        type="number"
                        placeholder="Stock"
                        value={stock}
                        onChange={(e) => setStock(e.target.value)}
                        min="0"
                        required
                    />

                    <textarea
                        placeholder="Product Description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        rows="4"
                    />

                    <button type="submit">
                        {editingId ? "Update Product" : "Add Product"}
                    </button>

                    {editingId && (
                        <button
                            type="button"
                            className="cancel-edit-btn"
                            onClick={resetForm}
                        >
                            Cancel Edit
                        </button>
                    )}

                </form>

            </div>

            {/* PRODUCTS LIST */}
            <div className="admin-products-section">

                <h2>Manage Products</h2>

                {loading ? (
                    <p>Loading Products...</p>

                ) : error ? (
                    <div>
                        <p>{error}</p>

                        <button onClick={loadProducts}>
                            Try Again
                        </button>
                    </div>

                ) : products.length === 0 ? (
                    <p>No Products Found. Please add a product.</p>

                ) : (
                    products.map((product) => (
                        <div
                            key={product._id}
                            className="admin-product"
                        >

                            <div>
                                <h3>{product.name}</h3>
                                <p>Category: {product.category}</p>
                                <p>Price: ₹{product.price}</p>
                                <p>Stock: {product.stock}</p>
                            </div>

                            <div className="admin-product-actions">

                                <button
                                    onClick={() => handleEdit(product)}
                                >
                                    Edit
                                </button>

                                <button
                                    className="delete-product-btn"
                                    onClick={() => handleDelete(product._id)}
                                >
                                    Delete
                                </button>

                            </div>

                        </div>
                    ))
                )}

            </div>

        </div>
    );
}

export default AdminDashboard;