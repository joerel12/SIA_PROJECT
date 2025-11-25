import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axiosClient from '../api/axios';
import { useAuthContext } from '../context/AuthContext.jsx';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState(null);
    const { setUser, setToken } = useAuthContext();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        setErrors(null);

        axiosClient.post('/login', {
            email,
            password,
        })
        .then(({ data }) => {
            setUser(data.user);
            setToken(data.token);

            // --- START ROLE-BASED REDIRECTION LOGIC ---
            if (data.user && data.user.role === 0) {
                // Role 0 is Admin
                navigate('/admin/dashboard');
            } else {
                // Role 1 is Citizen (default)
                navigate('/dashboard');
            }
            // --- END ROLE-BASED REDIRECTION LOGIC ---
        })
        .catch(err => {
            if (err.response && err.response.status === 422) {
                setErrors(err.response.data.errors);
            } else if (err.response && err.response.status === 401) {
                // Handle invalid credentials specifically
                setErrors({ email: [err.response.data.message] });
            }
        });
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-blue-50">
            <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-2xl">
                <h1 className="text-2xl font-bold text-center text-blue-800 mb-6">Bongabong Alert</h1>

                {/* Display Errors */}
                {errors && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4" role="alert">
                        {Object.keys(errors).map(key => (
                            <p key={key} className="text-sm">{errors[key][0]}</p>
                        ))}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>
                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-150"
                    >
                        Login
                    </button>
                </form>

                <p className="mt-6 text-center text-sm text-gray-600">
                    Not registered?{' '}
                    <Link to="/register" className="font-medium text-blue-600 hover:text-blue-500">
                        Register here
                    </Link>
                </p>
            </div>
        </div>
    );
}