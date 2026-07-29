import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { AuthUser, AuthContextType, AuthResponse } from '@/types/auth';
import { authService } from '@/services/authService';

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(() => authService.getStoredUser());
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    if (user) {
      authService.setStoredUser(user);
    } else {
      authService.removeStoredUser();
    }
  }, [user]);

  const sendOtp = async (phone: string): Promise<AuthResponse> => {
    return authService.sendOtp(phone);
  };

  const verifyOtp = async (phone: string, otp: string): Promise<AuthResponse> => {
    setIsLoading(true);
    try {
      const res = await authService.verifyOtp(phone, otp);
      if (res.success && res.user) {
        setUser(res.user);
      }
      return res;
    } finally {
      setIsLoading(false);
    }
  };

  const loginManagement = async (
    role: 'owner' | 'manager',
    username: string,
    password: string
  ): Promise<AuthResponse> => {
    setIsLoading(true);
    try {
      const res = await authService.loginManagement(role, username, password);
      if (res.success && res.user) {
        setUser(res.user);
      }
      return res;
    } finally {
      setIsLoading(false);
    }
  };

  const loginStaff = (phone: string, name?: string) => {
    const newUser = authService.createStaffUser(phone, name);
    setUser(newUser);
  };

  const loginOwner = (username: string, details?: Partial<AuthUser>) => {
    const newUser = authService.createOwnerUser(username, details);
    setUser(newUser);
  };

  const loginManager = (username: string, details?: Partial<AuthUser>) => {
    const newUser = authService.createManagerUser(username, details);
    setUser(newUser);
  };

  const logout = () => {
    setUser(null);
    authService.removeStoredUser();
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        sendOtp,
        verifyOtp,
        loginManagement,
        loginStaff,
        loginOwner,
        loginManager,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
