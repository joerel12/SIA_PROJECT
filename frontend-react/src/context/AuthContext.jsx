import { createContext, useContext, useState, useEffect } from "react";
import axiosClient from "../api/axios";

// 1. Create the Context object
const AuthContext = createContext({
    user: null,
    token: null,
    setUser: () => {},
    setToken: () => {},
});

// 2. Define the Provider component
export const AuthContextProvider = ({ children }) => {
    // Initialize token state from localStorage, if available
    const [token, _setToken] = useState(localStorage.getItem('TOKEN'));
    const [user, setUser] = useState(null);

    // Ensure axios has the Authorization header when the context mounts
    useEffect(() => {
        if (token) {
            axiosClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        }
    }, []);

    // 3. Custom setToken function to update both state and localStorage
    const setToken = (token) => {
        _setToken(token);
        if (token) {
            localStorage.setItem('TOKEN', token);
            // Set the token in Axios headers for all future requests
            axiosClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        } else {
            localStorage.removeItem('TOKEN');
            delete axiosClient.defaults.headers.common['Authorization'];
        }
    };

    // 4. Provide the state and setters to the component tree
    return (
        <AuthContext.Provider value={{
            user,
            token,
            setUser,
            setToken,
        }}>
            {children}
        </AuthContext.Provider>
    );
};

// 5. Custom Hook for easy access to the context
export const useAuthContext = () => useContext(AuthContext);