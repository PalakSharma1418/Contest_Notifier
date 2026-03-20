import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";
import { AuthContext } from "../../context/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/login", { email, password });
      console.log("RAW LOGIN RESPONSE:", res.data);

      // 🔥 HANDLE ALL POSSIBLE BACKEND FORMATS
      const token =
        res.data.token ||
        res.data.data?.token ||
        res.data.accessToken;

      const user =
        res.data.user ||
        res.data.data?.user;

      if (!token || !user) {
        alert("Backend login response format mismatch");
        return;
      }

      // ✅ SAVE AUTH
      login({ token, user });

      // ✅ REDIRECT
      navigate("/dashboard", { replace: true });

    } catch (err) {
      console.error("LOGIN ERROR:", err.response?.data || err.message);
      alert("Invalid credentials");
    }
  };

  return (
    <div style={{ padding: 40 }}>
      <h2>Login</h2>

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br /><br />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br /><br />

      <button onClick={handleLogin}>Login</button>
    </div>
  );
}
