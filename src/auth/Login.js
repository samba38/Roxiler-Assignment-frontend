import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";
import { AuthContext } from "../context/AuthContext";
import Signup from "./Signup";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showSignup, setShowSignup] = useState(false);

  const { setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/login", { email, password });
      const { token, role } = res.data;

      const user = { email, role };
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));
      setUser(user);

      if (role === "admin") navigate("/admin");
      else if (role === "owner") navigate("/owner");
      else navigate("/user");

    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  // 🔹 SHOW SIGNUP IN SAME PAGE
  if (showSignup) {
    return (
      <>
        <Signup />
        <p style={{ cursor: "pointer", color: "blue" }}
           onClick={() => setShowSignup(false)}>
          Already have an account? Login
        </p>
      </>
    );
  }

  return (
    <form onSubmit={handleLogin}>
      <h2>Login</h2>

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <button type="submit">Login</button>

      <p style={{ cursor: "pointer", color: "blue" }}
         onClick={() => setShowSignup(true)}>
        New user? Sign up
      </p>
    </form>
  );
};

export default Login;
