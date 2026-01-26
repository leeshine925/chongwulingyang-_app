
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '../types';

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    login: (role?: 'adopter' | 'shelter_admin') => Promise<void>;
    logout: () => void;
    loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock Users
const MOCK_ADOPTER: User = {
    id: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380003',
    name: 'Alex Johnson',
    email: 'alex@example.com',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
    role: 'adopter'
};

const MOCK_ADMIN: User = {
    id: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380001',
    name: 'Sarah Jenkins',
    email: 'sarah@pawsitive.com',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAOUHd8aqGw51uCsEK-de1jkRDuh8YReTlhUpMvXtKG1SAxrk_MiLxpi4p3kDKU3NnX8O6usy2-6PxR5ivWOyMVQdDK6g56_nqJdy85C79EF85o2C7cXJdXuIL0c3xTEsrWu2Cl1416cKRXJLtpJgPyME3NasIK2pPlUEpaPh0Xqpi6PJaYvsG1kVjOl3SNRQ0Lu5dGYa_lu5l-_YTOxAf9ViHJA1w9HUge0uVIPussWw-QADk1Ur33yj9WwRnLBBtRtCpOJZV6L5g',
    role: 'shelter_admin',
    shelterId: 'b0eebc99-9c0b-4ef8-bb6d-6bb9bd380001'
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check local storage on mount
        const storedUser = localStorage.getItem('pawsitive_user');
        if (storedUser) {
            try {
                setUser(JSON.parse(storedUser));
            } catch (e) {
                console.error('Failed to parse user from local storage');
                localStorage.removeItem('pawsitive_user');
            }
        }
        setLoading(false);
    }, []);

    const login = async (role: 'adopter' | 'shelter_admin' = 'adopter') => {
        setLoading(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 800));

        const userToLogin = role === 'shelter_admin' ? MOCK_ADMIN : MOCK_ADOPTER;

        setUser(userToLogin);
        localStorage.setItem('pawsitive_user', JSON.stringify(userToLogin));
        localStorage.setItem('pawsitive_is_logged_in', 'true'); // Keep legacy key for compatibility if needed
        setLoading(false);
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('pawsitive_user');
        localStorage.removeItem('pawsitive_is_logged_in');
    };

    return (
        <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
