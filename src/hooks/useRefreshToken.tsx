import {securedAxiosInstance} from "../api/axios.ts";
import {useAuth} from "./useAuth.tsx";

type UseRefreshToken = {
    refreshToken: () => Promise<string>
}

const useRefreshToken = (): UseRefreshToken => {
    const {setAuth} = useAuth()

    const refreshToken = async () => {
        const response = await securedAxiosInstance.post('/api/auth/refresh-token')
        setAuth(prev => {
            return {...prev, accessToken: response.data.accessToken}
        })
        return response.data.accessToken
    }

    return {refreshToken}

}
export default useRefreshToken