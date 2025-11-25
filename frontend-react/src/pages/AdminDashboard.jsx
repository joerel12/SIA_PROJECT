import React from 'react';
// Removed: useOutletContext, useAuthContext, handleLogout, user (since they are now in AdminLayout)
import { AlertTriangle, MapPin, Users, Activity } from "lucide-react";
// We must re-import useAuthContext to safely access user for the Recent Activity Log
import { useAuthContext } from '../context/AuthContext';


export default function AdminDashboard() {
    // Get user from context (needed only for displaying name in placeholder)
    const { user } = useAuthContext();

    // Placeholder data for demonstration
    const totalReports = 45;
    const activeAlerts = 5;
    const pendingEvacuation = 120;
    
    // Function to render Stat Card
    const StatCard = ({ title, value, unit, icon: Icon, color }) => (
        <div className="bg-white p-6 rounded-xl shadow-lg border-t-4" style={{ borderColor: color }}>
            <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-500">{title}</h2>
                <Icon className={`h-6 w-6 text-${color.includes('red') ? 'red' : color.includes('blue') ? 'blue' : 'green'}-500`} style={{ color }} />
            </div>
            <p className="text-5xl font-extrabold mt-4 text-gray-800">{value}</p>
            <p className="text-sm text-gray-400 mt-1">{unit}</p>
        </div>
    );

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold text-gray-700 border-b pb-2">System Overview</h1>
            
            <main className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                
                <StatCard 
                    title="Active Alerts" 
                    value={activeAlerts} 
                    unit="Currently Live" 
                    icon={AlertTriangle} 
                    color="#ef4444" // red-500
                />
                <StatCard 
                    title="Evac. Centers" 
                    value={pendingEvacuation} 
                    unit="People Registered" 
                    icon={MapPin} 
                    color="#3b82f6" // blue-500
                />
                <StatCard 
                    title="Total Reports" 
                    value={totalReports} 
                    unit="Needs Review" 
                    icon={Activity} 
                    color="#f59e0b" // amber-500
                />
                <StatCard 
                    title="Active Users" 
                    value={1240} 
                    unit="Total Citizens" 
                    icon={Users} 
                    color="#10b981" // emerald-500
                />

            </main>

            {/* Placeholder for Recent Activity Tables (Matching design guide) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-lg">
                    <h2 className="text-xl font-semibold text-gray-700 mb-4">Quick Notifications</h2>
                    <div className="text-gray-500">
                        {/* Content for Quick Notifications panel goes here */}
                        <p>All-Hands Meeting - 9:00 AM</p>
                        <p>Network Disruption - Site 1</p>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-lg">
                    <h2 className="text-xl font-semibold text-gray-700 mb-4">Recent Activity Log</h2>
                    <div className="text-gray-500">
                        {/* Access user safely for placeholder text */}
                        <p>Alert issued by {user?.name}</p> 
                        <p>New Evac. Center added: City Hall Annex</p>
                    </div>
                </div>
            </div>
        </div>
    );
}