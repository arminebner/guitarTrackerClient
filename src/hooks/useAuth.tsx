import {useContext} from "react";
import AuthContext from "../context/AuthProvider.tsx";

const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
}

export {useAuth};