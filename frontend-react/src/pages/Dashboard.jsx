import { useEffect, useState } from 'react';
import axiosClient from '../api/axios';
import MapComponent from '../components/MapComponent';
import ReportForm from '../components/ReportForm'; // Imported here
import { AlertTriangle, LogOut } from 'lucide-react';
import { useOutletContext, Navigate } from 'react-router-dom';
import { useAuthContext } from '../context/AuthContext';

export default function Dashboard() {
    const [centers, setCenters] = useState([]);
    const [alerts, setAlerts] = useState([]);
    const [userLocation, setUserLocation] = useState(null);
    const [nearest, setNearest] = useState(null);
    const { logout } = useOutletContext();
    const { user } = useAuthContext();

    // Guard: If user is an admin (role 0), redirect to admin dashboard
    if (user && user.role === 0) {
        return <Navigate to="/admin/dashboard" />;
    }

    useEffect(() => {
        // 1. Get Data
        axiosClient.get('/evacuation-centers').then(res => setCenters(res.data));
        axiosClient.get('/alerts').then(res => setAlerts(res.data));

        // 2. Get Location
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(pos => {
                const { latitude, longitude } = pos.coords;
                setUserLocation([latitude, longitude]);
                
                // 3. Find Nearest
                axiosClient.get(`/nearest-center?lat=${latitude}&lng=${longitude}`)
                    .then(res => setNearest(res.data[0]));
            });
        }
    }, []);

    const handleLogout = (e) => {
        logout(e);
    };

    return (
        <div className="min-h-screen bg-gray-100 pb-10">
            {/* Navbar */}
            <nav className="bg-blue-800 p-4 text-white font-bold flex justify-between items-center shadow-md">
                <span className="text-lg">Bongabong Disaster Alert</span>
                <button 
                    onClick={handleLogout} 
                    className="flex items-center gap-2 text-sm bg-blue-700 hover:bg-blue-600 px-3 py-2 rounded transition"
                >
                    <LogOut size={16} /> Logout
                </button>
            </nav>

            <div className="p-6 max-w-7xl mx-auto">
                {/* Alerts Section */}
                <div className="mb-8">
                    <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-gray-800">
                        <AlertTriangle className="text-red-600" /> Active Alerts
                    </h2>
                    {alerts.length === 0 ? (
                        <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 rounded">
                            <p className="font-bold">No active threats.</p>
                            <p className="text-sm">Conditions are currently safe.</p>
                        </div>
                    ) : (
                        <div className="grid gap-4">
                            {alerts.map(alert => (
                                <div key={alert.id} className={`border-l-4 p-4 rounded shadow bg-white ${
                                    alert.severity === 'critical' ? 'border-red-600 bg-red-50' :
                                    alert.severity === 'medium' ? 'border-orange-500 bg-orange-50' :
                                    'border-yellow-500 bg-yellow-50'
                                }`}>
                                    <h3 className="font-bold text-lg uppercase">{alert.title}</h3>
                                    <p className="text-gray-800 mt-1">{alert.message}</p>
                                    <span className="text-xs font-semibold text-gray-500 mt-2 block">Severity: {alert.severity}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Main Content Grid */}
                <div className="grid md:grid-cols-3 gap-6">
                    
                    {/* Left Column: Map */}
                    <div className="md:col-span-2 bg-white p-4 rounded shadow h-fit">
                        <h2 className="font-bold mb-4 text-gray-700">Evacuation Map</h2>
                        <div className="border rounded overflow-hidden">
                            <MapComponent centers={centers} userLocation={userLocation} />
                        </div>
                        <p className="text-xs text-gray-500 mt-2 text-center">
                            Map shows all registered evacuation centers in Bongabong.
                        </p>
                    </div>

                    {/* Right Column: Nearest Center & Report Form */}
                    <div className="h-fit space-y-6">
                        
                        {/* 1. Nearest Center Box */}
                        <div className="bg-white p-4 rounded shadow">
                            <h2 className="font-bold mb-4 text-blue-800 border-b pb-2">Your Nearest Safe Zone</h2>
                            {nearest ? (
                                <div className="space-y-3">
                                    <div className="p-4 bg-blue-50 rounded border border-blue-100">
                                        <p className="text-xl font-bold text-blue-900">{nearest.name}</p>
                                        <p className="text-gray-600">Barangay: {nearest.barangay}</p>
                                        <p className="text-sm font-semibold mt-2 text-gray-500">
                                            Capacity: {nearest.capacity} pax
                                        </p>
                                        <p className="text-sm font-semibold text-gray-500">
                                            Contact: {nearest.contact_number || 'N/A'}
                                        </p>
                                    </div>
                                    <a 
                                        href={`https://www.google.com/maps/dir/?api=1&destination=${nearest.latitude},${nearest.longitude}`}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="block w-full text-center bg-green-600 text-white py-3 rounded font-bold hover:bg-green-700 transition shadow"
                                    >
                                        Get Directions
                                    </a>
                                </div>
                            ) : (
                                <div className="text-center py-6 bg-gray-50 rounded border border-dashed border-gray-300">
                                    <p className="text-gray-500 italic mb-2">Locating nearest center...</p>
                                    <p className="text-xs text-gray-400">Please enable GPS/Location Services.</p>
                                </div>
                            )}
                        </div>

                        {/* 2. Report Form (New Addition) */}
                        <ReportForm />
                        
                    </div>
                </div>
            </div>
        </div>
    );
}