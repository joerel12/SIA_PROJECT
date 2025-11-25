import { Outlet, Link, useOutletContext } from "react-router-dom";
import { useAuthContext } from "../../context/AuthContext";
import { useState } from "react";
// Icons from Lucide React
import { Home, MapPin, AlertTriangle, Users, Settings, LogOut, Menu } from "lucide-react";

export default function AdminLayout() {
    // Get the logout function from DefaultLayout
    const { logout } = useOutletContext(); 
    // user is fetched from the AuthContext. Use optional chaining for safe access.
    const { user } = useAuthContext();
    const [sidebarOpen, setSidebarOpen] = useState(true);

    const navItems = [
        { name: "Dashboard", path: "/admin/dashboard", icon: Home },
        { name: "Evac. Centers", path: "/admin/centers", icon: MapPin },
        { name: "Manage Alerts", path: "/admin/alerts", icon: AlertTriangle },
        { name: "User Management", path: "/admin/users", icon: Users },
    ];

    return (
        <div className="flex h-screen bg-gray-100">
            {/* -------------------- SIDEBAR -------------------- */}
            <aside 
                className={`bg-gray-800 text-white flex-shrink-0 transition-all duration-300 ease-in-out ${
                    sidebarOpen ? 'w-64' : 'w-20'
                } hidden md:block`}
            >
                <div className="flex items-center justify-center h-16 bg-red-700">
                    <h1 className={`text-xl font-bold transition-opacity duration-300 ${sidebarOpen ? 'opacity-100' : 'opacity-0'}`}>
                        Bongabong Admin
                    </h1>
                    <h1 className={`text-xl font-bold transition-opacity duration-300 ${!sidebarOpen ? 'opacity-100' : 'opacity-0'} absolute`}>
                        BA
                    </h1>
                </div>

                <nav className="mt-6">
                    <ul>
                        {navItems.map((item) => {
                            const Icon = item.icon;
                            return (
                                <li key={item.name}>
                                    <Link
                                        to={item.path}
                                        className={`flex items-center p-4 hover:bg-red-600 transition-colors duration-150 ${
                                            location.pathname.startsWith(item.path) ? 'bg-red-700' : ''
                                        }`}
                                    >
                                        <Icon className="h-6 w-6 flex-shrink-0" />
                                        <span className={`ml-3 transition-opacity duration-300 ${sidebarOpen ? 'opacity-100' : 'opacity-0 absolute left-full'}`}>
                                            {item.name}
                                        </span>
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </nav>
                <div className="absolute bottom-0 w-full p-4">
                    <button
                        onClick={logout}
                        className="flex items-center w-full p-4 text-left text-red-300 hover:text-white hover:bg-red-800 rounded-lg transition-colors duration-150"
                    >
                        <LogOut className="h-6 w-6 flex-shrink-0" />
                        <span className={`ml-3 transition-opacity duration-300 ${sidebarOpen ? 'opacity-100' : 'opacity-0 absolute left-full'}`}>
                            Logout
                        </span>
                    </button>
                </div>
            </aside>

            {/* -------------------- MAIN CONTENT AREA -------------------- */}
            <div className="flex flex-col flex-1 overflow-hidden">
                {/* Header/Top Bar */}
                <header className="flex items-center justify-between h-16 bg-white border-b border-gray-200 px-4 shadow-sm">
                    <button 
                        className="p-2 rounded-md text-gray-500 hover:text-gray-700 md:hidden"
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                    >
                        <Menu className="h-6 w-6" />
                    </button>
                    
                    <h2 className="text-xl font-semibold text-gray-700 hidden md:block">
                        Bongabong Emergency Management
                    </h2>

                    <div className="flex items-center space-x-4">
                        <span className="text-sm text-gray-600">
                            Logged in as: <span className="font-medium text-red-600">{user?.name}</span>
                        </span>
                        <button
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                            className="p-2 rounded-md text-gray-500 hover:text-gray-700 hidden md:block"
                        >
                            <Menu className="h-6 w-6" />
                        </button>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-6">
                    {/* The Outlet renders the component based on the sub-route (e.g., AdminDashboard or EvacuationCenters) */}
                    <Outlet />
                </main>
            </div>
        </div>
    );
}