"use client"

import Cookies from "js-cookie";
import { createContext, useState, useContext, useEffect } from "react"

interface AuthContextProps {
    isAuthenticated: boolean;
    token: string | null;
    userId: number | null;
    user: User | null;
    login: (token: string, userId: number, user:User) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextProps | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [token, setToken] = useState<string | null>(null);
    const [userId, setUserId] = useState<number | null>(null)
    const [user, setUser] = useState<User | null>(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {
        const storedToken = localStorage.getItem("token");
        const storedUserId = localStorage.getItem("userId");
        const storedUser = localStorage.getItem("user");



        if (storedToken && storedUserId && storedUser && storedUser !== "undefined") {
            setToken(storedToken);
            setUserId(Number(storedUserId));
            setUser(JSON.parse(storedUser));
            setIsAuthenticated(true);

        }
    }, []);

    const login = (newToken: string, newUserId: number,newUser: User) => {
        localStorage.setItem("token", newToken);
        localStorage.setItem("userId", newUserId.toString());
        localStorage.setItem("user", JSON.stringify(newUser));

        setToken(newToken);
        setUserId(newUserId);
        setUser(newUser);
        setIsAuthenticated(true);

        Cookies.set("token", newToken, {
            path: "/",
            sameSite: "lax"
        });
        Cookies.set("userId", newUserId.toString(), {
            path: "/",
            sameSite: "lax"
        });
    };

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("userId");
        localStorage.removeItem("user");


        setToken(null);
        setUserId(null);
        setUser(null);
        setIsAuthenticated(false);

        Cookies.remove("token");
        Cookies.remove("userId");
    };

    

    return (
        <AuthContext.Provider value={{ isAuthenticated, token, userId,user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );

}
export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) throw new Error("useAuth must be used inside AuthProvider");
    return context
}