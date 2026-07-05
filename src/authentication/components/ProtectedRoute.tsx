import {useAuth} from "../../hooks/useAuth.tsx";
import {Navigate, Outlet, useLocation} from "react-router";

const ProtectedRoute = () => {
    const {auth} = useAuth()
    const location = useLocation()

    return (
        auth.accessToken
            ? <Outlet/>
            : <Navigate to={"/login"} state={{ from: location }} replace />
    )
}

export {ProtectedRoute}