import { selectAuth, setLogin } from "@/store/slices/authSlice";
import type { User } from "@/type/user.types";
import { createContext, useContext, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

type AuthContextType = {
    user: User | null;
    login: (token: string, userData: User) => void;
    logout: () => void;
    isAuthenticated: boolean;
    isInitializing: boolean;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const { user } = useSelector(selectAuth);
    const dispatch = useDispatch();
    const [isInitializing, setIsInitializing] = useState(true);

    // Load user from localStorage (or check cookie) on startup
    useEffect(() => {
        const savedUser = localStorage.getItem("user");
        if (savedUser) {
            dispatch(setLogin(JSON.parse(savedUser)));
        }
        setIsInitializing(false);
    }, []);

    const login = (token: string, userData: User) => {
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(userData));
        dispatch(setLogin(userData));
    };

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        dispatch(setLogin(null));
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                login,
                logout,
                isAuthenticated: !!user,
                isInitializing,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

// Hook for consuming context
export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within AuthProvider");
    }
    return context;
}
