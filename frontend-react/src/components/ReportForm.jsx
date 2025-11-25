import { useState } from 'react';
import axiosClient from '../api/axios';

export default function ReportForm() {
    const [form, setForm] = useState({ type: 'Flood', location_text: '', description: '' });
    const [message, setMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axiosClient.post('/reports', form);
            setMessage('Report sent successfully!');
            setForm({ type: 'Flood', location_text: '', description: '' }); // Reset form
        } catch (error) {
            setMessage('Failed to send report.');
        }
    };

    return (
        <div className="bg-white p-4 rounded shadow mt-6">
            <h2 className="font-bold text-lg mb-4 text-red-600">Report an Incident</h2>
            {message && <p className="mb-2 text-sm font-bold text-green-600">{message}</p>}
            
            <form onSubmit={handleSubmit} className="space-y-3">
                <select 
                    className="w-full border p-2 rounded"
                    value={form.type}
                    onChange={e => setForm({...form, type: e.target.value})}
                >
                    <option value="Flood">Flood</option>
                    <option value="Landslide">Landslide</option>
                    <option value="Road Accident">Road Accident</option>
                    <option value="Fire">Fire</option>
                </select>

                <input 
                    type="text" 
                    placeholder="Specific Location (e.g., Near Public Market)" 
                    className="w-full border p-2 rounded"
                    value={form.location_text}
                    onChange={e => setForm({...form, location_text: e.target.value})}
                    required
                />

                <textarea 
                    placeholder="Describe the situation..." 
                    className="w-full border p-2 rounded"
                    rows="3"
                    value={form.description}
                    onChange={e => setForm({...form, description: e.target.value})}
                    required
                ></textarea>

                <button className="w-full bg-red-600 text-white py-2 rounded font-bold hover:bg-red-700">
                    Submit Report
                </button>
            </form>
        </div>
    );
}