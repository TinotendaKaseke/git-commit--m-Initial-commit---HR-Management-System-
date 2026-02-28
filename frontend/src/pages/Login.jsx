import { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
  e.preventDefault();

  try {
    const response = await API.post("/login", {
      email,
      password,
    });

    localStorage.setItem("token", response.data.token);

    alert("Login successful!");
    window.location.href = "/dashboard";

  } catch (error) {
    alert("Login failed");
    console.error(error);
  }
};

  return (
    <div style={{ padding: "50px" }}>
      <h2>HR Login</h2>

      <input
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <br /><br />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <br /><br />

      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;