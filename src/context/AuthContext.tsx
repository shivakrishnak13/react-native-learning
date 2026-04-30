import { Children, createContext, useState } from "react";
import { AuthContextType } from "../types/context";

export const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode}) {
    const [user, setUser] = useState<string>('');

    const login = (name: string) => {
        setUser(name);
    }

    const logout = () => {
        setUser('');
    }


    return (
        <AuthContext.Provider value={ {user, login, logout} }>
            {children}
        </AuthContext.Provider>
    )
}