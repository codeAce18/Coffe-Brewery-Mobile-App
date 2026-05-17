import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User } from '../constants/types';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isFirstLaunch: boolean | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  setOnboardingComplete: () => Promise<void>;
  updateProfile: (data: Partial<User>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isFirstLaunch, setIsFirstLaunch] = useState<boolean | null>(null);

  useEffect(() => {
    bootstrap();
  }, []);

  const bootstrap = async () => {
    try {
      const [userData, launched] = await Promise.all([
        AsyncStorage.getItem('@brewcraft_user'),
        AsyncStorage.getItem('@brewcraft_launched'),
      ]);
      if (userData) setUser(JSON.parse(userData));
      setIsFirstLaunch(!launched);
    } catch {
      setIsFirstLaunch(true);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email: string, password: string) => {
    if (!email.trim() || !password.trim()) {
      throw new Error('Please fill in all fields.');
    }
    if (!email.includes('@')) {
      throw new Error('Please enter a valid email address.');
    }
    if (password.length < 6) {
      throw new Error('Password must be at least 6 characters.');
    }

    // Mock auth — replace with real API call
    const mockUser: User = {
      id: 'user_' + Date.now(),
      name: email.split('@')[0].replace(/[._]/g, ' '),
      email: email.toLowerCase().trim(),
      avatar: '',
      phone: '',
    };

    await AsyncStorage.setItem('@brewcraft_user', JSON.stringify(mockUser));
    setUser(mockUser);
  };

  const signup = async (name: string, email: string, password: string) => {
    if (!name.trim() || !email.trim() || !password.trim()) {
      throw new Error('Please fill in all fields.');
    }
    if (!email.includes('@')) {
      throw new Error('Please enter a valid email address.');
    }
    if (password.length < 6) {
      throw new Error('Password must be at least 6 characters.');
    }

    const newUser: User = {
      id: 'user_' + Date.now(),
      name: name.trim(),
      email: email.toLowerCase().trim(),
      avatar: '',
      phone: '',
    };

    await AsyncStorage.setItem('@brewcraft_user', JSON.stringify(newUser));
    setUser(newUser);
  };

  const logout = async () => {
    await AsyncStorage.removeItem('@brewcraft_user');
    setUser(null);
  };

  const setOnboardingComplete = async () => {
    await AsyncStorage.setItem('@brewcraft_launched', 'true');
    setIsFirstLaunch(false);
  };

  const updateProfile = async (data: Partial<User>) => {
    if (!user) return;
    const updated = { ...user, ...data };
    await AsyncStorage.setItem('@brewcraft_user', JSON.stringify(updated));
    setUser(updated);
  };

  return (
    <AuthContext.Provider
      value={{ user, isLoading, isFirstLaunch, login, signup, logout, setOnboardingComplete, updateProfile }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};