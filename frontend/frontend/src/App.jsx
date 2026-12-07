
import { useEffect, useState } from "react";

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
        <div>
            {items.map(item => (
                <p key={item._id}>
                    {item.name}, {item.description}
                </p>
            ))}
        </div>
    );
}
