import {useNavigate} from "react-router";
import {axiosInstance} from "../../api/axios";
import * as React from "react";

const RegisterForm = () => {
    const REGISTER_URL = '/api/auth/register'
    const navigate = useNavigate();

    const handleFormSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
        event.preventDefault()

        try {
            await axiosInstance.post(REGISTER_URL, {
                    email: event.target.email.value,
                    password: event.target.password.value,
                },
                {withCredentials: true}
            )
        } catch (error) {
            console.log(error)
        }

        event.target.reset()
        navigate('/login')
    }

    return (
        <>
            <h1>Register</h1>
            <form onSubmit={handleFormSubmit}>
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email"/>
                <label htmlFor="password">Password</label>
                <input type="password" id="password" name="password"/>
                <button>Create Account</button>
            </form>
        </>
    )
}

export default RegisterForm