import React, { useState, useEffect, useCallback } from 'react';
import { PlusCircle, Edit, Trash2, XCircle, Loader2 } from 'lucide-react';
import axiosClient from '../api/axios';

export default function EvacuationCenters() {
    const [centers, setCenters] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modalOpen, setModalOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [currentCenter, setCurrentCenter] = useState(null); // For editing
    
    // Initialize capacity as an empty string for consistent controlled input state
    const [formData, setFormData] = useState({
        name: '',
        location_address: '',
        capacity: '', 
        status: 'open', // Default status
    });
    const [errors, setErrors] = useState({});

    // --- 1. READ (Fetch Data) ---
    const getCenters = useCallback(() => {
        setLoading(true);
        axiosClient.get('/evacuation-centers')
            .then(({ data }) => {
                setCenters(data);
                setLoading(false);
            })
            .catch((error) => {
                console.error("Error fetching evacuation centers:", error);
                setLoading(false);
            });
    }, []);

    useEffect(() => {
        getCenters();
    }, [getCenters]);

    // --- Modal and Form Handlers ---

    const openModal = (center = null) => {
        setCurrentCenter(center);
        setErrors({});
        if (center) {
            // Edit mode: populate form with existing data
            setFormData({
                name: center.name,
                location_address: center.location_address,
                // Ensure capacity is always a string for the input element
                capacity: String(center.capacity), 
                status: center.status,
            });
        } else {
            // Create mode: reset form
            setFormData({
                name: '',
                location_address: '',
                capacity: '', // Set to empty string for clean creation
                status: 'open',
            });
        }
        setModalOpen(true);
    };

    const closeModal = () => {
        setModalOpen(false);
        setCurrentCenter(null);
        setErrors({});
    };

    const handleFormChange = (e) => {
        const { name, value } = e.target;
        // All inputs are controlled as strings now.
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    // --- 2. CREATE / UPDATE (Submit Logic) ---
    const handleFormSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setErrors({});

        // Prepare data for API: convert capacity back to a number before sending
        const dataToSend = {
            ...formData,
            // Convert to integer, defaulting to 0 if the field is empty
            capacity: parseInt(formData.capacity, 10) || 0 
        };

        // Use PATCH for updates (Laravel convention)
        const action = currentCenter 
            ? axiosClient.patch(`/evacuation-centers/${currentCenter.id}`, dataToSend)
            : axiosClient.post('/evacuation-centers', dataToSend);

        action
            .then(() => {
                closeModal();
                getCenters(); // Refresh the table data
            })
            .catch(error => {
                if (error.response && error.response.status === 422) {
                    setErrors(error.response.data.errors);
                } else {
                    // Log error to console for debugging the 404
                    console.error("Submission error:", error);
                }
            })
            .finally(() => {
                setIsSubmitting(false);
            });
    };

    // --- 3. DELETE ---
    const handleDelete = (id) => {
        // NOTE: In a production app, use a custom modal for confirmation instead of window.confirm
        if (window.confirm("Are you sure you want to delete this evacuation center? This action cannot be undone.")) {
            axiosClient.delete(`/evacuation-centers/${id}`)
                .then(() => {
                    getCenters(); // Refresh the data
                })
                .catch(error => {
                    console.error("Deletion error:", error);
                });
        }
    };

    // Helper to determine status styling
    const getStatusStyle = (status) => {
        switch (status) {
            case 'open':
                return 'bg-green-100 text-green-800';
            case 'full':
                return 'bg-red-100 text-red-800';
            case 'closed':
                return 'bg-gray-100 text-gray-800';
            default:
                return 'bg-yellow-100 text-yellow-800';
        }
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-700">Evacuation Center Management</h1>
            <div className="bg-white p-6 rounded-xl shadow-lg">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-semibold text-gray-700">All Registered Centers</h2>
                    <button
                        onClick={() => openModal()}
                        className="flex items-center px-4 py-2 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 transition duration-150 shadow-md"
                    >
                        <PlusCircle className="h-5 w-5 mr-2" />
                        Add New Center
                    </button>
                </div>
                
                {/* Management Table */}
                <div className="overflow-x-auto">
                    {loading ? (
                        <div className="flex justify-center items-center py-10 text-red-500">
                            <Loader2 className="h-8 w-8 animate-spin mr-3" />
                            Loading evacuation centers...
                        </div>
                    ) : (
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Address</th>
                                    <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Capacity</th>
                                    <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {centers.length > 0 ? (
                                    centers.map((center) => (
                                        <tr key={center.id} className="hover:bg-red-50 transition-colors">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{center.name}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{center.location_address}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-center text-gray-500">{center.capacity}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-center">
                                                <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusStyle(center.status)} capitalize`}>
                                                    {center.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                                                <button
                                                    onClick={() => openModal(center)}
                                                    className="text-blue-600 hover:text-blue-900 p-1 rounded-full hover:bg-blue-100 transition-colors"
                                                    title="Edit Center"
                                                >
                                                    <Edit className="h-5 w-5" />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(center.id)}
                                                    className="text-red-600 hover:text-red-900 p-1 rounded-full hover:bg-red-100 transition-colors"
                                                    title="Delete Center"
                                                >
                                                    <Trash2 className="h-5 w-5" />
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="5" className="px-6 py-8 text-center text-gray-500 text-lg">
                                            No evacuation centers registered yet.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>

            {/* --- CRUD Modal --- */}
            {modalOpen && (
                <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center z-50 p-4 transition-opacity duration-300">
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg p-6 relative">
                        <button
                            onClick={closeModal}
                            className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 transition-colors"
                        >
                            <XCircle className="h-6 w-6" />
                        </button>
                        
                        <h3 className="text-2xl font-bold text-gray-700 mb-6 border-b pb-2">
                            {currentCenter ? 'Edit Evacuation Center' : 'Add New Evacuation Center'}
                        </h3>

                        <form onSubmit={handleFormSubmit} className="space-y-4">
                            {/* Name */}
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Center Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleFormChange}
                                    className={`mt-1 block w-full border ${errors.name ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm p-2 focus:ring-red-500 focus:border-red-500`}
                                    required
                                />
                                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name[0]}</p>}
                            </div>

                            {/* Address */}
                            <div>
                                <label htmlFor="location_address" className="block text-sm font-medium text-gray-700">Location Address</label>
                                <input
                                    type="text"
                                    id="location_address"
                                    name="location_address"
                                    value={formData.location_address}
                                    onChange={handleFormChange}
                                    className={`mt-1 block w-full border ${errors.location_address ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm p-2 focus:ring-red-500 focus:border-red-500`}
                                    required
                                />
                                {errors.location_address && <p className="text-red-500 text-xs mt-1">{errors.location_address[0]}</p>}
                            </div>

                            {/* Capacity - Changed to type="text" to fix React warning */}
                            <div>
                                <label htmlFor="capacity" className="block text-sm font-medium text-gray-700">Capacity (People)</label>
                                <input
                                    type="text" // Changed from 'number' to 'text' for controlled input stability
                                    id="capacity"
                                    name="capacity"
                                    value={formData.capacity}
                                    onChange={handleFormChange}
                                    min="0"
                                    // Use pattern to ensure only digits are entered
                                    pattern="[0-9]*" 
                                    inputMode="numeric" 
                                    className={`mt-1 block w-full border ${errors.capacity ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm p-2 focus:ring-red-500 focus:border-red-500`}
                                    required
                                />
                                {errors.capacity && <p className="text-red-500 text-xs mt-1">{errors.capacity[0]}</p>}
                            </div>

                            {/* Status */}
                            <div>
                                <label htmlFor="status" className="block text-sm font-medium text-gray-700">Status</label>
                                <select
                                    id="status"
                                    name="status"
                                    value={formData.status}
                                    onChange={handleFormChange}
                                    className={`mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-red-500 focus:border-red-500`}
                                    required
                                >
                                    <option value="open">Open</option>
                                    <option value="full">Full</option>
                                    <option value="closed">Closed</option>
                                </select>
                            </div>

                            <div className="pt-4 flex justify-end space-x-3">
                                <button
                                    type="button"
                                    onClick={closeModal}
                                    className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className={`flex items-center px-4 py-2 rounded-lg text-white font-medium shadow-md transition-colors ${
                                        isSubmitting ? 'bg-gray-400 cursor-not-allowed' : 'bg-red-600 hover:bg-red-700'
                                    }`}
                                >
                                    {isSubmitting && <Loader2 className="h-5 w-5 mr-2 animate-spin" />}
                                    {currentCenter ? 'Save Changes' : 'Create Center'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}