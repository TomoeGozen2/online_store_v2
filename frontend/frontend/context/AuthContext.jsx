
//createContext lets you share info between componets
import { createContext, useContext, useState } from "react";

const API = "http://localhost:3000/api/auth";

const AuthContext = createContext();
//children are a prop for every react component inside Authprovider
//they are in main
export function AuthProvider({ children }) {
    //creates state variable for the token
    //token is the key to prve the user is real
    //this also sets the token state variable to the token if it is there
    //local sotrage saves the browsers information even if you refresh

    const [token, setToken] = useState(localStorage.getItem("token"));
    const [user, setUser] = useState(
        //local stoarage so we can save this info in the browser
        //if local storage contains the user string use it
        //json data needs to be translated into javascript language or the other way around actually
        //also if if the local strorage dosent reuthen the rihgth thing use null
        JSON.parse(localStorage.getItem("user") || "null")
    );
    //send sends post requests to the backend
    //path is the endpoint and body is the info being sent to the backend
    //ergo send the info to the backend

    async function send(path, body) {
        //fetch sends http request to the backend
        //http request is when a user asks for info from a server
        //tjos also smashes them togther
        //so this is "http://localhost:3000/api/auth" + the path to wherever
        const res = await fetch(`${API}${path}`, {
            //POST again thing to send info to a server
            method: "POST",
            //headers info about the http request
            //content-type is the format the request body uses were sending json data
            headers: { "Content-Type": "application/json" },
            //the info we want to send. Again need to stringify it cause thats
            //what works with json wrapping it in "" and such
            body: JSON.stringify(body),
        });
        //data stores the response from json
        //should contain the data from the request to the server
        const data = await res.json();
        console.log(data)
        //response.ok means if the response was...okay as in it worked
        //but this checks if it was not succcessful
        if (!res.ok) throw new Error(data.message);

        return data;
    }

    const register = (username, email, password) =>
        send("/register", { username, email, password });

    async function login(email, password) {
        //data stores backedn response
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

export function useAuth() {
    return useContext(AuthContext);
}
