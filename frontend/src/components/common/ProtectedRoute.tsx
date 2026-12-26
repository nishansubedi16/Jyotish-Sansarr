import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../../store/AuthContext.tsx";

/** Only logged-in people can open the page inside. Others go to Home. */
export default function ProtectedRoute({ children }: { children: ReactNode }) {
  const { user, ready } = useAuth();
  if (!ready) return null;
  return user ? <>{children}</> : <Navigate to="/" replace />;
}
