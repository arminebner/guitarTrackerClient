import {useEffect, useState} from "react";
import useRefreshToken from "../../hooks/useRefreshToken.tsx";
import {useAuth} from "../../hooks/useAuth.tsx";
import {Outlet} from "react-router";

const PersistLogin = () => {
    const {auth} = useAuth();
    const [isLoading, setIsLoading] = useState(!auth?.accessToken);
    const {refreshToken} = useRefreshToken();

    useEffect(() => {
        const verifyRefreshToken = async () => {
            try {
                await refreshToken(); // re-hydrates auth.accessToken & email
            } catch (err) {
                console.error(err);
            } finally {
                setIsLoading(false);
            }
        };
        if (!auth?.accessToken) {
            verifyRefreshToken();
        }
        
    }, []);

    return isLoading ? <span>Loading...</span> : <Outlet/>;
};

export {PersistLogin}