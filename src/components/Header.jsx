import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../AuthContext";

function Header() {
  const { role, logout, username } = useContext(AuthContext);

  return (
    <header className="site-header">
      <ul className="site-nav">
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/products">Products</Link>
        </li>
        {role === "admin" && (
          <li>
            <Link to="/users">Users</Link>
          </li>
        )}
        {role === "user" && (
          <>
            <li>
              <Link to="/cart">Cart</Link>
            </li>
            <li>
              <Link to="/orders">My Orders</Link>
            </li>
          </>
        )}
        {role === "admin" && (
          <li>
            <Link to="/admin/orders">Orders</Link>
          </li>
        )}

        {role ? (
          <>
            <li>
              <button onClick={logout} className="link-button">
                Logout
              </button>
            </li>
            <li>
              <span className="role-badge">{role.toUpperCase()} {username ? `• ${username}` : ""}</span>
            </li>
          </>
        ) : (
          <li>
            <Link to="/login">Login</Link>
          </li>
        )}
      </ul>
    </header>
  );
}

export default Header;
