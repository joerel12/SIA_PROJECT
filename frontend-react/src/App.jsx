import {
    BrowserRouter as Router,
    Routes,
    Route,
    Navigate
} from "react-router-dom";
import DefaultLayout from "./components/layout/DefaultLayout.jsx";
import GuestLayout from "./components/layout/GuestLayout";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";
import EvacuationCenters from "./pages/EvacuationCenters"; 
// NEW IMPORTS: Placeholder pages for Alerts and User Management
import AdminAlerts from "./pages/AdminAlerts.jsx";
import AdminUsers from "./pages/AdminUsers.jsx"; 
import AdminLayout from "./components/layout/AdminLayout.jsx"; 

function App() {
    return (
        <Router>
            <Routes>
                {/* ----------------- AUTHENTICATED ROUTES (Citizen) ----------------- */}
                <Route element={<DefaultLayout />}>
                    <Route path="/dashboard" element={<Dashboard />} />
                </Route>

                {/* ----------------- ADMIN AUTHENTICATED ROUTES ----------------- */}
                <Route element={<DefaultLayout />}>
                    <Route path="/admin" element={<AdminLayout />}>
                        <Route path="dashboard" element={<AdminDashboard />} />
                        <Route path="centers" element={<EvacuationCenters />} /> 
                        {/* NEW ROUTES ADDED */}
                        <Route path="alerts" element={<AdminAlerts />} /> 
                        <Route path="users" element={<AdminUsers />} /> 
                        <Route index element={<Navigate to="dashboard" />} />
                    </Route>
                </Route>

                {/* ----------------- GUEST ROUTES ----------------- */}
                <Route element={<GuestLayout />}>
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                </Route>

                {/* ----------------- FALLBACK ----------------- */}
                <Route path="/" element={<Navigate to="/dashboard" />} />
                <Route path="*" element={<p className="text-center p-10">404 Not Found</p>} />
            </Routes>
        </Router>
    );
}

export default App;