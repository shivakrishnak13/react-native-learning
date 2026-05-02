import { Children, createContext, useEffect, useState } from "react";
import { AuthContextType } from "../types/context";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const AuthContext = createContext<AuthContextType | null>(null);


export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<string | null>('');

    useEffect(() => {
        const getUser = async () => {
            const usr = await AsyncStorage.getItem('user');
            setUser(usr)
        }

        getUser();
    }, [])

    const login = async (name: string) => {
        await AsyncStorage.setItem('user', name)
        setUser(name);
    }

    const logout = async () => {
        await AsyncStorage.removeItem('user')
        setUser(null);
    }

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}