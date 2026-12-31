import { useEffect, useState } from "react";
import axios from "axios";
import AuthContext from "./AuthContext";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_URL || "http://localhost:5000/api",
    withCredentials: true
});

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        api.get("/auth/me")
            .then(({ data }) => setUser(data.user))
            .catch((error) => {
                if (error.response?.status !== 401) {
                    console.error("Failed to load the current user:", error);
                }
                setUser(null);
            })
            .finally(() => setIsLoaded(true));
    }, []);

    const login = async (credentials) => {
        const { data } = await api.post("/auth/login", credentials);
        setUser(data.user);
        return data.user;
    };

    const signup = async (details) => {
        const { data } = await api.post("/auth/signup", details);
        setUser(data.user);
        return data.user;
    };

    const logout = async () => {
        await api.post("/auth/logout");
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, isLoaded, isSignedIn: Boolean(user), login, signup, logout }}>
            {children}
        </AuthContext.Provider>
    );
}
