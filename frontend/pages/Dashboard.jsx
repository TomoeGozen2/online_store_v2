
import { useState, useEffect } from "react";

// gets info from AuthContext.Provider
import { useAuth } from "../context/AuthContext.jsx";

// react router lets you navigate between routes
import { useNavigate } from "react-router-dom";
const API = import.meta.env.VITE_API_URL;

export default function Dashboard() {

    // gives this info to useAuth
    const { user, logout, token } = useAuth();

    // to navigate the user to different places
    const navigate = useNavigate();

    // stores clothing items
    const [items, setItems] = useState([]);
    const [totalPrice, setTotalPrice] = useState(0);
    const [cart, setCart] = useState([]);

    // fetches clothing items from backend
    useEffect(() => {
        const fetchData = async () => {
            const res = await fetch("http://localhost:3000/");
            const data = await res.json();

            console.log(data);
            setItems(data);
        };

        fetchData();
    }, []);

    // fetches the user's cart from the backend
    async function fetchCart() {
        try {
            const res = await fetch("http://localhost:3000/api/cart", {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message);
            }

            setCart(data.cart?.items || []);
            setTotalPrice(data.totalPrice || 0);

        } catch (error) {
            console.error("Error fetching cart:", error.message);
        }
    }

    // fetches the cart when the token changes
    useEffect(() => {
        if (token) {
            fetchCart();
        }
    }, [token]);

    // adds an item to the cart
    async function handleAddToCart(productId) {
        try {
            const res = await fetch("http://localhost:3000/api/cart/add", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify({ productId })
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message);
            }

            console.log("Added to cart:", data);

            // refreshes the cart after adding an item
            await fetchCart();

        } catch (error) {
            console.error("Error adding to cart:", error.message);
        }
    }
    // removes an item from the cart
async function handleRemoveFromCart(productId) {
    try {
        const res = await fetch("http://localhost:3000/api/cart/remove", {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({ productId })
        });

        const data = await res.json();

        if (!res.ok) {
            throw new Error(data.message);
        }

        console.log("Removed from cart:", data);

        // refreshes the cart after removing an item
        await fetchCart();

    } catch (error) {
        console.error("Error removing item:", error.message);
    }
}

    // if user logs out, navigate to login route
    function handleLogout() {
        logout();
        navigate("/login");
    }

    return (
        <div>
            <h1>You are logged in!</h1>

            <p>Welcome, {user?.username}!</p>

            <button onClick={handleLogout}>
                Logout
            </button>

            <h2>Your Clothing Items</h2>

            <div className="card_text">
                {items.map(item => (
                    <div key={item._id}>
                        <h3>{item.name}</h3>
                        <p>{item.description}</p>
                        <p>${item.price}</p>
                        <button onClick={() => handleAddToCart(item._id)}>
                            Add to Cart
                        </button>
                        
                    </div>
                ))}
            </div>

            <h2>Your Shopping Cart</h2>

<div className="cart">
    {cart.length === 0 ? (
        <p>Your cart is empty.</p>
    ) : (
        cart.map(cartItem => (
            <div key={cartItem._id}>
                <h3>{cartItem.product.name}</h3>

                <p>{cartItem.product.description}</p>

                <p>Price: ${cartItem.product.price}</p>

                <p>Quantity: {cartItem.quantity}</p>

                <p>
                    Subtotal: $
                    {cartItem.product.price * cartItem.quantity}
                </p>

                <button onClick={() => handleRemoveFromCart(cartItem.product._id)}>
                    Remove from Cart
                </button>
            </div>
        ))
    )}

    <h3>Total: ${totalPrice}</h3>
</div>
        </div>
    );
}
