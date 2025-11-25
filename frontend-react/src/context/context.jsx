// This file is often used to export all providers in one go.

import { AuthContextProvider } from "./AuthContext.jsx";

const AppContext = ({ children }) => {
    return (
        <AuthContextProvider>
            {children}
        </AuthContextProvider>
    );
};

export default AppContext;