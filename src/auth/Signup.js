import { useState } from "react";
import API from "../api/api";
import "./Signup.css";

function Signup() {
  const [form, setForm] = useState({});

  const signup = async () => {
    await API.post("/auth/signup", form);
    alert("Registered successfully");
    window.location = "/";
  };

  return (
    <div className="signup">
      <h2>Signup</h2>
      <input placeholder="Name" onChange={e => setForm({...form, name: e.target.value})} />
      <input placeholder="Email" onChange={e => setForm({...form, email: e.target.value})} />
      <input placeholder="Address" onChange={e => setForm({...form, address: e.target.value})} />
      <input type="password" placeholder="Password" onChange={e => setForm({...form, password: e.target.value})} />
      <button onClick={signup}>Signup</button>
    </div>
  );
}

export default Signup;
