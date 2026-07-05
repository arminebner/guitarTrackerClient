import {createContext, type Dispatch, type ReactNode, type SetStateAction, useState} from "react";

interface AuthContextType {
    auth: { email: string; accessToken: string };
    setAuth: Dispatch<SetStateAction<{ email: string; accessToken: string }>>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider = ({children}: { children: ReactNode }) => {
    const [auth, setAuth] = useState({email: '', accessToken: ''})

    return (
        <AuthContext.Provider value={{auth, setAuth}}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthContext