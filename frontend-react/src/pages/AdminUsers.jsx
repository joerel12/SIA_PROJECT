import React from 'react';
import { Users, UserPlus } from 'lucide-react';

export default function AdminUsers() {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-700">User Management</h1>
            <div className="bg-white p-8 rounded-xl shadow-lg border-l-4 border-blue-500">
                <div className="flex items-center text-blue-700 mb-4">
                    <Users className="h-6 w-6 mr-2" />
                    <h2 className="text-xl font-semibold">Citizen and Administrator Accounts</h2>
                </div>
                <p className="text-gray-600">This page will manage all system users, allowing you to view their details, change their roles (Citizen/Admin), and potentially disable accounts.</p>
                <div className="mt-4 p-4 border rounded-lg bg-blue-50 text-blue-600">
                    <p>Feature development priority: Low (after Evacuation Centers CRUD).</p>
                </div>
            </div>
        </div>
    );
}