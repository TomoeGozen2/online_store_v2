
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
    //accepts the username, email, password parameters
    const register = (username, email, password) =>
        //creates post request to http://localhost:3000/api/auth/register
    //its then put into req.body ie the thing in postman to store the info
        send("/register", { username, email, password });
    //basically what happens when u login
    //takes emaila and password as parameters
    async function login(email, password) {
        //data stores backedn response
        //sends it to the login path http://localhost:3000/api/auth/login
        const data = await send("/login", { email, password });
        //saves jsasonwebtoken into local stoarage
        localStorage.setItem("token", data.token);
        //saves user into local storage
        localStorage.setItem("user", JSON.stringify(data.user));


        //staors this info so we can use it in the state variables
        setToken(data.token);
        setUser(data.user);
    }
    //logout user
    function logout() {
        //remove token and user
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        setToken(null);
        setUser(null);
    }

    return (
        //.Provider takes the info in the value and gives it to the children
        <AuthContext.Provider value={{ user, token, register, login, logout }}>
            {/* //children renders the stuff in the .App/ component if we check main*/}
            {children}
        </AuthContext.Provider>
    );
}
//custom hook retrieves value from AuthContext.Provider
export function useAuth() {
    return useContext(AuthContext);
}
//token eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2YjE5OTNhMDQzZTkyODc5MGYyNmNlYWMiLCJ1c2VybmFtZSI6ImNhcnR0ZXN0ZXIyIiwiaWF0IjoxNzk2ODM4NTk4LCJleHAiOjE3OTY4NDU3OTh9.MFtZS25t9vj-dyCIaAChVTYPKP1wLwMumVIa2UU2DVs