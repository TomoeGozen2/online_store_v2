import { createContext, useContext, useState } from "react";
const API = "http://localhost:3000/api/auth";

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [token, setToken] = useState(localStorage.getItem("token"));
    const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));

    async function send(path, body) {
        const res = await fetch(`${API}${path}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message)
        return data;
    }
    const register = (username, email, password) =>
        send("/register", { username, email, password });
    async function login(email, password) {
        const data = await send("/login", { email, password });
        async function login(email, password) {
            const data = await send("/login", { email, password });
            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data.user));
            setToken(data.token);
            setUser(data.user);
        }
        function logout() {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            setToken(null);
            setUser(null);
        }
        return (
            <AuthContext.Provider value={{ user, token, register, login, logout }}>
                {children}
            </AuthContext.Provider>
        );
    }


}
export function useAuth() {
    return useContext(AuthContext);
}
