
import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Register from "../pages/Register";
import Login from "./Login";
import './App.css';
import Dashboard from "../pages/Dashboard"
export default function App() {
    const [items, setItems] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            const res = await fetch('http://localhost:3000/');
            const data = await res.json();

            console.log(data);
            setItems(data);
        };

        fetchData();
    }, []);

    return (
        
     <Routes>
            {/* Homepage: registration above clothing items */}
            <Route path="/" element={
                <div>
                    <Register />

                    <div className="card_text">
                        {items.map(item => (
                            <p key={item._id}>
                                {item.name}, {item.description}, {item.price}
                            </p>
                        ))}
                    </div>
                </div>
            } />
    
    {/* //if the url is register render the register component */}
    <Route path="/register" element={<Register />} />
    <Route path="/login" element={<Login />} />
    <Route path="/dashboard" element={<Dashboard />} />
</Routes>
    );
}
