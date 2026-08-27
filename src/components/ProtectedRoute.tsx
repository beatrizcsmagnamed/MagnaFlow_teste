import { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { isAuthenticated, isEmployeeAuthenticated } from "@/lib/auth";

interface ProtectedRouteProps {
  children: ReactNode;
  authType?: "employee" | "client";
}

const ProtectedRoute = ({ children, authType = "employee" }: ProtectedRouteProps) => {
  const location = useLocation();
  const authenticated = authType === "client"
    ? isAuthenticated()
    : isEmployeeAuthenticated();

  if (!authenticated) {
    const loginPath = authType === "client" ? "/login" : "/login-funcionario";
    return <Navigate to={`${loginPath}?redirectTo=${encodeURIComponent(location.pathname)}`} replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
