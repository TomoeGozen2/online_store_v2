
import { useState, useEffect } from "react";

// gets info from AuthContext.Provider
import { useAuth } from "../context/AuthContext.jsx";


// react router lets you navigate between routes
import { useNavigate } from "react-router-dom";

export default function Dashboard() {

    // gives this info to useAuth
    const { user, logout } = useAuth();
    

    // to navigate the user to different places
    const navigate = useNavigate();

    // stores clothing items
    const [items, setItems] = useState([]);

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
                    </div>
                ))}
            </div>
        </div>
    );
}
