import { useDispatch, useSelector } from "react-redux";

import { toggleWishlist } from "../redux/shopSlice";

function Wishlist() {

    const dispatch = useDispatch();

    const wishlist = useSelector(
        (state) => state.shop.wishlist
    );

    return (
        <section className="cart-section">

            <h1>My Wishlist ❤️</h1>

            {wishlist.length === 0 ? (

                <h2>Your Wishlist is Empty!</h2>

            ) : (

                wishlist.map((item) => (

                    <div className="cart-item" key={item.id}>

                        <h3>{item.icon} {item.name}</h3>

                        <p>Price: ₹{item.price}</p>

                        <button
                            className="remove-btn"
                            onClick={() => dispatch(toggleWishlist(item))}
                        >
                            Remove from Wishlist
                        </button>

                    </div>

                ))

            )}

        </section>
    );
}

export default Wishlist;