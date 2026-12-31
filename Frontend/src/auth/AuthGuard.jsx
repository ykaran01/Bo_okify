import { Navigate } from "react-router-dom";
import { useAuth } from "./useAuth";

export function RequireAuth({ children }) {
    const { isLoaded, isSignedIn } = useAuth();
    if (!isLoaded) return <div className="text-white text-center mt-10">Loading...</div>;
    return isSignedIn ? children : <Navigate to="/signin" replace />;
}

export function RequireAdmin({ children }) {
    const { isLoaded, user } = useAuth();
    if (!isLoaded) return <div className="text-white text-center mt-10">Loading...</div>;
    if (!user) return <Navigate to="/signin" replace />;
    return user.role === "admin" ? children : <Navigate to="/" replace />;
}
