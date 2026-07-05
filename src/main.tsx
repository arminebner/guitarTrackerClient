import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import App from './App.tsx'
import {BrowserRouter, Route, Routes} from "react-router";
import RegisterForm from "./authentication/components/RegisterForm.tsx";
import LoginForm from "./authentication/components/LoginForm.tsx";
import {AuthProvider} from "./context/AuthProvider.tsx";
import {Dashboard} from "./dashboard/components/Dashboard.tsx";
import {ProtectedRoute} from "./authentication/components/ProtectedRoute.tsx";
import {PersistLogin} from "./authentication/components/PersistLogin.tsx";

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<App/>}/>
                    <Route path="/register" element={<RegisterForm/>}/>
                    <Route path="/login" element={<LoginForm/>}/>
                    <Route element={<PersistLogin/>}>
                        <Route element={<ProtectedRoute/>}>
                            <Route path="/dashboard" element={<Dashboard/>}/>
                        </Route>
                    </Route>
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    </StrictMode>,
)
