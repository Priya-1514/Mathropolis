import React, { createContext, useState, useEffect, ReactNode } from 'react';

export interface User {
  id: string;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'student' | 'teacher' | 'admin';
  grade?: string;
  school?: string;
  level: number;
  totalScore: number;
  achievements: string[];
  createdAt: string;
  lastLogin: string;
  preferences: {
    difficulty: 'easy' | 'medium' | 'hard';
    soundEnabled: boolean;
    animationsEnabled: boolean;
  };
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (userData: RegisterData) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => Promise<boolean>;
}

interface RegisterData {
  username: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: 'student' | 'teacher';
  grade?: string;
  school?: string;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing user session
    const savedUser = localStorage.getItem('mathtropolis_user');
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser);
        setUser(userData);
      } catch (error) {
        console.error('Error parsing saved user data:', error);
        localStorage.removeItem('mathtropolis_user');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const users = JSON.parse(localStorage.getItem('mathtropolis_users') || '[]');
      const existingUser = users.find((u: any) => u.email === email && u.password === password);
      
      if (existingUser) {
        const userProfile: User = {
          id: existingUser.id,
          username: existingUser.username,
          email: existingUser.email,
          firstName: existingUser.firstName,
          lastName: existingUser.lastName,
          role: existingUser.role,
          grade: existingUser.grade,
          school: existingUser.school,
          level: existingUser.level || 1,
          totalScore: existingUser.totalScore || 0,
          achievements: existingUser.achievements || [],
          createdAt: existingUser.createdAt,
          lastLogin: new Date().toISOString(),
          preferences: existingUser.preferences || {
            difficulty: 'medium',
            soundEnabled: true,
            animationsEnabled: true
          }
        };
        
        setUser(userProfile);
        localStorage.setItem('mathtropolis_user', JSON.stringify(userProfile));
        return { success: true };
      }
      
      return { success: false, error: 'Invalid email or password' };
    } catch (error) {
      return { success: false, error: 'Login failed. Please try again.' };
    }
  };

  const register = async (userData: RegisterData): Promise<{ success: boolean; error?: string }> => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const users = JSON.parse(localStorage.getItem('mathtropolis_users') || '[]');
      
      // Check if user already exists
      if (users.some((u: any) => u.email === userData.email || u.username === userData.username)) {
        return { success: false, error: 'User with this email or username already exists' };
      }

      const newUser = {
        id: Date.now().toString(),
        ...userData,
        level: 1,
        totalScore: 0,
        achievements: [],
        createdAt: new Date().toISOString(),
        lastLogin: new Date().toISOString(),
        preferences: {
          difficulty: 'medium' as const,
          soundEnabled: true,
          animationsEnabled: true
        }
      };

      users.push(newUser);
      localStorage.setItem('mathtropolis_users', JSON.stringify(users));

      const userProfile: User = {
        id: newUser.id,
        username: newUser.username,
        email: newUser.email,
        firstName: newUser.firstName,
        lastName: newUser.lastName,
        role: newUser.role,
        grade: newUser.grade,
        school: newUser.school,
        level: newUser.level,
        totalScore: newUser.totalScore,
        achievements: newUser.achievements,
        createdAt: newUser.createdAt,
        lastLogin: newUser.lastLogin,
        preferences: newUser.preferences
      };
      
      setUser(userProfile);
      localStorage.setItem('mathtropolis_user', JSON.stringify(userProfile));
      return { success: true };
    } catch (error) {
      return { success: false, error: 'Registration failed. Please try again.' };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('mathtropolis_user');
  };

  const updateProfile = async (data: Partial<User>): Promise<boolean> => {
    if (!user) return false;
    
    try {
      const updatedUser = { ...user, ...data };
      setUser(updatedUser);
      localStorage.setItem('mathtropolis_user', JSON.stringify(updatedUser));
      
      // Update in users array
      const users = JSON.parse(localStorage.getItem('mathtropolis_users') || '[]');
      const userIndex = users.findIndex((u: any) => u.id === user.id);
      if (userIndex !== -1) {
        users[userIndex] = { ...users[userIndex], ...data };
        localStorage.setItem('mathtropolis_users', JSON.stringify(users));
      }
      
      return true;
    } catch (error) {
      return false;
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}