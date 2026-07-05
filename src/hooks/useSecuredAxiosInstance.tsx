import useRefreshToken from "./useRefreshToken.tsx";
import {useAuth} from "./useAuth.tsx";
import {useEffect} from "react";
import {securedAxiosInstance} from "../api/axios.ts";

const useSecuredAxiosInstance = () => {

    const {refreshToken} = useRefreshToken()
    const {auth} = useAuth()

    useEffect(() => {
        // Add a request interceptor
        const requestInterceptor = securedAxiosInstance.interceptors.request.use(
            config => {
                if (!config.headers['Authorization']) {
                    config.headers['Authorization'] = `Bearer ${auth.accessToken}`;
                }
                return config;
            },
            error => Promise.reject(error)
        );

        // Add a response interceptor
        const responseInterceptor = securedAxiosInstance.interceptors.response.use(
            response => response,
            async error => {
                const prevRequest = error?.config;
                if ((error?.response?.status === 403) && !prevRequest?.sent) {
                    prevRequest.sent = true;
                    const newAccessToken = await refreshToken();
                    prevRequest.headers['Authorization'] = `Bearer ${newAccessToken}`;
                    return securedAxiosInstance(prevRequest);
                }
                return Promise.reject(error);
            }
        );


        return () => {
            securedAxiosInstance.interceptors.request.eject(requestInterceptor);
            securedAxiosInstance.interceptors.response.eject(responseInterceptor);
        }
    }, [refreshToken, auth])

    return securedAxiosInstance
}

export default useSecuredAxiosInstance;