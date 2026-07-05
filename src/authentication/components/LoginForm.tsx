import {axiosInstance} from "../../api/axios.ts";
import {useLocation, useNavigate} from "react-router";
import {useAuth} from "../../hooks/useAuth.tsx";
import * as React from "react";

const LoginForm = () => {
    const LOGIN_URL = '/api/auth/authenticate'
    const navigate = useNavigate();
    const location = useLocation();
    const {setAuth} = useAuth();
    const from = location.state?.from?.pathname || "/dashboard";

    const handleFormSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
        event.preventDefault()

        try {
            const target = event.currentTarget as HTMLFormElement;
            const response = await axiosInstance.post(LOGIN_URL, {
                    email: (target.email).value,
                    password: (target.password).value,
                },
                {withCredentials: true})

            const accessToken = response.data.accessToken
            setAuth({email: (target.email).value, accessToken})

            navigate(from, {replace: true})
        } catch (e) {
            console.error(e)
        }

        (event.target as HTMLFormElement).reset()
    }

    return (
        <>
            <h1>Login</h1>
            <form onSubmit={handleFormSubmit}>
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email"/>
                <label htmlFor="password">Password</label>
                <input type="password" id="password" name="password"/>
                <button>Login</button>
            </form>
        </>
    )
}

export default LoginForm