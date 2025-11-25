import React from 'react';
import { BellRing } from 'lucide-react';

export default function AdminAlerts() {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-700">Manage Emergency Alerts</h1>
            <div className="bg-white p-8 rounded-xl shadow-lg border-l-4 border-red-500">
                <div className="flex items-center text-red-700 mb-4">
                    <BellRing className="h-6 w-6 mr-2 animate-pulse" />
                    <h2 className="text-xl font-semibold">Alert Management</h2>
                </div>
                <p className="text-gray-600">This page will contain the form to issue new emergency alerts and a table to view, edit, and retract existing active alerts.</p>
                <div className="mt-4 p-4 border rounded-lg bg-red-50 text-red-600">
                    <p>Feature development priority: Low (after Evacuation Centers CRUD).</p>
                </div>
            </div>
        </div>
    );
}