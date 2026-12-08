import {useState} from 'react'
import { useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext.jsx"

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

    const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [error, setError] = useState("");

  //When user types the change is tracked here. 
   function handleChange(e) {
    //... spread operator it takes the stuff from the form puts it inside setForm
    setForm({ ...form, [e.target.name]: e.target.value });
  }
    async function handleSubmit(e) {
    e.preventDefault();
      try {
      await register(form.username, form.email, form.password);
      navigate("/login");
    } catch (err) {
      setError(err.message);
    }
  }
   return (
    <form onSubmit={handleSubmit}>
      <h2>Register</h2>
      {error && <p>{error}</p>}
       <input name="username" placeholder="Username" value={form.username} onChange={handleChange} />
      <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
      <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} />
        <button type="submit">Register</button>
    </form>
  );
}
