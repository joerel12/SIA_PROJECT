import { Navigate, Outlet } from "react-router-dom";
import { useAuthContext } from "../../context/AuthContext.jsx";

export default function GuestLayout() {
    const { token } = useAuthContext();

    // If a token exists (user is logged in), redirect them away from login/register pages
    if (token) {
        return <Navigate to="/dashboard" />;
    }

    return (
        <div className="guest-layout">
            <main>
                <Outlet /> {/* Renders the Login or Register component */}
            </main>
        </div>
    );
}