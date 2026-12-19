import { createContext, useContext, useState } from "react";
import { getSessionUser, loginUser, registerUser, logoutUser } from "../utils/auth";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(getSessionUser());

    const login = async (data) => {
        const u = await loginUser(data);
        setUser(u);
        return u;
    };

    const register = async (data) => {
        const u = await registerUser(data);
        setUser(u);
        return u;
    };

    const logout = () => {
        logoutUser();
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);