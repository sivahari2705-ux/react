import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../AuthContext";
import "../styles/Login.css";

function Login() {
  const [searchParams] = useSearchParams();
  const defaultRole = searchParams.get("role") || "user";
  const [role, setRole] = useState(defaultRole);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  useEffect(() => {
    setRole(defaultRole);
  }, [defaultRole]);

  const submit = (e) => {
    e.preventDefault();
    const normalizedRole = role?.trim().toLowerCase();
    const trimmedUsername = username.trim();
    const trimmedPassword = password.trim();

    if (!normalizedRole) return alert("Invalid role selected");

    // Simple demo rules:
    // - user: any non-empty username is accepted when password === 'userpass'
    // - admin: only username 'admin' with password 'adminpass' is accepted
    if (normalizedRole === "user") {
      if (!trimmedUsername || trimmedPassword !== "userpass") {
        return alert("Invalid credentials for user");
      }
      login("user", trimmedUsername);
      navigate("/", { replace: true });
      return;
    }

    if (normalizedRole === "admin") {
      if (trimmedUsername.toLowerCase() === "admin" && trimmedPassword === "adminpass") {
        login("admin", "admin");
        navigate("/", { replace: true });
        return;
      }
      return alert("Invalid credentials for admin");
    }

    alert("Invalid role selected");
  };

  return (
    <section className="page-panel login-page">
      <h2>Login</h2>
      <form onSubmit={submit} className="login-form">
        <label>
          Role
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
        </label>

        <label>
          Username
          <input value={username} onChange={(e) => setUsername(e.target.value)} />
        </label>

        <label>
          Password
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>

        <div className="login-actions">
          <button type="submit">Login</button>
        </div>
      </form>
      <p className="login-note">
        Demo credentials: any username + userpass for users, and admin/adminpass for admin
      </p>
    </section>
  );
}

export default Login;
