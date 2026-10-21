import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";

const ProtectedRoute = () => {
  const { isAuthenticated, logout } = useAuthStore();
  const location = useLocation();
  let hasStoredSession = false;

  try {
    const storedAuth = localStorage.getItem("auth-storage");

    if (storedAuth) {
      const parsedAuth = JSON.parse(storedAuth);
      hasStoredSession = Boolean(parsedAuth.state?.token);
    }
  } catch {
    hasStoredSession = false;
  }

  if (!isAuthenticated || !hasStoredSession) {
    if (isAuthenticated && !hasStoredSession) {
      logout();
    }

    if (location.pathname === "/") {
      return <Navigate to="/welcome" replace />;
    }

    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
