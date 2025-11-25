import { Navigate, Outlet, useOutletContext } from "react-router-dom";
import { useAuthContext } from "../../context/AuthContext.jsx";
import axiosClient from "../../api/axios";

export default function DefaultLayout() {
    const { user, token, setUser, setToken } = useAuthContext();

    // 1. If no token, redirect to login
    if (!token) {
        return <Navigate to="/login" />;
    }

    // 2. Logout function
    const logout = (e) => {
        // Prevent default form submission or link action if 'e' is provided
        if (e && e.preventDefault) {
            e.preventDefault();
        }

        axiosClient.post('/logout')
            .finally(() => {
                // IMPORTANT: Clear local state regardless of API success/failure
                setUser(null);
                setToken(null);
            });
    };
    
    // NOTE: This layout doesn't need to render a sidebar/header if your dashboard pages
    // handle their own navigation and structure. This version is minimal.

    return (
        <div className="default-layout min-h-screen bg-gray-100">
            {/* The Outlet renders the component (Dashboard or AdminDashboard) */}
            {/* THIS IS THE CRITICAL CHANGE: passing 'logout' via context */}
            <Outlet context={{ logout }} /> 
        </div>
    );
}