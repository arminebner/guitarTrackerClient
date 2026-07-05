import {useNavigate} from "react-router";
import useSecuredAxiosInstance from "../../hooks/useSecuredAxiosInstance.tsx";

const Logout = () => {
    const navigate = useNavigate();
    const securedAxiosInstance = useSecuredAxiosInstance()

    const handleClick = () => {
        securedAxiosInstance.post('/api/auth/logout', {}, {withCredentials: true})
            .then(() => {
                navigate('/login');
            })
            .catch((error) => {
                console.error('Logout failed:', error)
            })
    }

    return (
        <button onClick={handleClick}>Logout</button>

    )
}

export {Logout}