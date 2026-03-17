import { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
    return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null); // null means not logged in
    const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

    const login = async () => {
        // Simulate a network request
        return new Promise((resolve) => {
            setTimeout(() => {
                setUser({ name: "Utente Test", initial: "U" });
                setIsLoginModalOpen(false);
                resolve();
            }, 1500);
        });
    };

    const logout = () => setUser(null);

    const openLogin = () => setIsLoginModalOpen(true);
    const closeLogin = () => setIsLoginModalOpen(false);

    return (
        <AuthContext.Provider value={{
            user,
            login,
            logout,
            isLoginModalOpen,
            openLogin,
            closeLogin
        }}>
            {children}
        </AuthContext.Provider>
    );
};
