import { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { isEmployeeAuthenticated } from "@/lib/auth";

interface ProtectedRouteProps {
  children: ReactNode;
}

const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const location = useLocation();

  if (!isEmployeeAuthenticated()) {
    return <Navigate to={`/login-funcionario?redirectTo=${encodeURIComponent(location.pathname)}`} replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
