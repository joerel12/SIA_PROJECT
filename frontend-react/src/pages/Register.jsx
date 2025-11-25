import { useState } from 'react';
import axiosClient from '../api/axios';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthContext } from '../context/AuthContext.jsx';

export default function Register() {
    const [formData, setFormData] = useState({ name: '', email: '', password: '', password_confirmation: '' });
    const navigate = useNavigate();
    const { setUser, setToken } = useAuthContext();
    const [errors, setErrors] = useState(null);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            const { data } = await axiosClient.post('/register', formData);
            setUser(data.user || null);
            setToken(data.token);

            // Redirect based on role if provided
            if (data.user && data.user.role === 0) {
                navigate('/admin/dashboard');
            } else {
                navigate('/dashboard');
            }
        } catch (err) {
            if (err.response && err.response.data && err.response.data.errors) {
                setErrors(err.response.data.errors);
            } else if (err.response && err.response.data && err.response.data.message) {
                setErrors({ general: [err.response.data.message] });
            } else {
                setErrors({ general: ['Registration failed.'] });
            }
        }
    };

    return (
        <div className="h-screen flex items-center justify-center bg-blue-100">
            <form onSubmit={handleRegister} className="bg-white p-8 rounded shadow-lg w-96">
                <h2 className="text-2xl font-bold mb-4 text-center text-blue-800">Create Account</h2>
                
                {errors && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4" role="alert">
                        {Object.keys(errors).map(key => (
                            <p key={key} className="text-sm">{errors[key][0]}</p>
                        ))}
                    </div>
                )}

                <input name="name" placeholder="Full Name" onChange={handleChange} className="w-full border p-2 mb-3 rounded" required />
                <input name="email" type="email" placeholder="Email" onChange={handleChange} className="w-full border p-2 mb-3 rounded" required />
                <input name="password" type="password" placeholder="Password" onChange={handleChange} className="w-full border p-2 mb-3 rounded" required />
                <input name="password_confirmation" type="password" placeholder="Confirm Password" onChange={handleChange} className="w-full border p-2 mb-4 rounded" required />
                
                <button className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700">Register</button>
                
                <p className="mt-4 text-center text-sm">
                    Already have an account? <Link to="/login" className="text-blue-600 underline">Login here</Link>
                </p>
            </form>
        </div>
    );
}