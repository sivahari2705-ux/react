import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../AuthContext";

export default function ProtectedRoute({ allowed = [], children }) {
  const { role } = useContext(AuthContext);
  if (!role) {
    const target = allowed && allowed.length > 0 ? allowed[0] : "user";
    return <Navigate to={`/login?role=${target}`} replace />;
  }
  if (allowed.length > 0 && !allowed.includes(role)) return <Navigate to="/" replace />;
  return children;
}
