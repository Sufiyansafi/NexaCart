import { useEffect, useState } from "react";
import API from "../services/api";
import ProductCard from "../components/ProductCard";

function Products() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchProducts = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await API.get("/products");

            const productList =
                response.data.products || response.data;

            if (!Array.isArray(productList)) {
                throw new Error("Products data format sahi nahi hai");
            }

            setProducts(
                productList.map((product) => ({
                    ...product,
                    id: product._id,
                }))
            );
        } catch (err) {
            console.log("Product Loading Error:", err);

            setError(
                err.response?.data?.message ||
                err.message ||
                "Products load nahi ho paye"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    if (loading) {
        return <h2>Loading Products...</h2>;
    }

    if (error) {
        return (
            <div>
                <h2>Product Loading Error</h2>
                <p>{error}</p>

                <button onClick={fetchProducts}>
                    Try Again
                </button>
            </div>
        );
    }

    return (
        <div className="products-page">
            <h1>Our Products</h1>

            {products.length === 0 ? (
                <h3>Abhi koi product available nahi hai.</h3>
            ) : (
                <div className="products-grid">
                    {products.map((product) => (
                        <ProductCard
                            key={product._id}
                            product={product}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

export default Products;