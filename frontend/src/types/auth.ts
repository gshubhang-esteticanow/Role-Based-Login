export type UserRole = 'owner' | 'manager' | 'employee';

export interface AuthUser {
  id?: string;
  role: UserRole;
  name?: string;
  phone?: string;
  username?: string;
  email?: string;
  salonName?: string;
  branch?: string;
  avatar?: string;
  token?: string;
}

export interface AuthResponse {
  success: boolean;
  message?: string;
  user?: AuthUser;
}

export interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  sendOtp: (phone: string) => Promise<AuthResponse>;
  verifyOtp: (phone: string, otp: string) => Promise<AuthResponse>;
  loginManagement: (role: 'owner' | 'manager', username: string, password: string) => Promise<AuthResponse>;
  loginStaff: (phone: string, name?: string) => void;
  loginOwner: (username: string, details?: Partial<AuthUser>) => void;
  loginManager: (username: string, details?: Partial<AuthUser>) => void;
  logout: () => void;
}
