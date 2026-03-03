import { useAppContext } from "@/context/AppContext";
import { useInternetIdentity } from "@/hooks/useInternetIdentity";
import { Navigate } from "@tanstack/react-router";
import { Loader2 } from "lucide-react";
import type { ReactNode } from "react";

interface ProtectedRouteProps {
  children: ReactNode;
  adminOnly?: boolean;
}

export default function ProtectedRoute({
  children,
  adminOnly = false,
}: ProtectedRouteProps) {
  const { identity, isInitializing } = useInternetIdentity();
  const { isLoadingProfile, isAuthenticated, isAdmin, userProfile } =
    useAppContext();

  if (isInitializing || isLoadingProfile) {
    return (
      <div
        className="flex min-h-screen items-center justify-center"
        data-ocid="nav.loading_state"
      >
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-sm text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!identity) {
    return <Navigate to="/login" />;
  }

  // Identity exists but no profile yet — redirect to register
  if (identity && !userProfile && !isLoadingProfile) {
    return <Navigate to="/register" />;
  }

  if (adminOnly && !isAdmin) {
    return <Navigate to="/dashboard" />;
  }

  if (isAuthenticated || userProfile) {
    return <>{children}</>;
  }

  return <Navigate to="/login" />;
}
