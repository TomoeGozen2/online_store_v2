
import { useAuth } from "../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";


export default function Dashboard() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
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
        </div>
    );
}