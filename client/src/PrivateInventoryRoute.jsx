import { Navigate } from "react-router-dom";
import { isInventoryAuthenticated } from "./routes/auth";

function PrivateInventoryRoute({ children }) {
  if (!isInventoryAuthenticated()) {
    return <Navigate to="/login-inventario" replace />;
  }
  return children;
}

export default PrivateInventoryRoute;