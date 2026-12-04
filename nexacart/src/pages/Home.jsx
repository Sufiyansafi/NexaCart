import { Link } from "react-router-dom";

function Home() {
    return (
        <section className="hero">

            <div className="hero-content">

                <p className="tagline">
                    WELCOME TO NEXACART
                </p>

                <h1>
                    Discover Your
                    <span> Perfect Style</span>
                </h1>

                <p className="hero-text">
                    Explore amazing products, enjoy smart shopping
                    and discover something special every day.
                </p>

                <Link to="/products" className="shop-btn">
                    Explore Products →
                </Link>

            </div>

            <div className="hero-image">

                <div className="hero-card">
                    <h2>Smart Shopping</h2>
                    <p>Everything you need, in one place.</p>
                </div>

            </div>

        </section>
    );
}

export default Home;