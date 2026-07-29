import { AuthUser, AuthResponse, UserRole } from '@/types/auth';
import { login as apiLogin, verifyOTP as apiVerifyOTP } from '@/api/auth.api';
const STORAGE_KEY = 'estetica_auth_user';
const TOKEN_KEY = 'estetica_auth_token';
export const authService = {
  getStoredUser(): AuthUser | null {
    try {
      const item = localStorage.getItem(STORAGE_KEY);
      return item ? JSON.parse(item) : null;
    } catch {
      return null;
    }
  },
  getStoredToken(): string | null {
    try {
      return localStorage.getItem(TOKEN_KEY);
    } catch {
      return null;
    }
  },
  setStoredUser(user: AuthUser): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      if (user.token) {
        localStorage.setItem(TOKEN_KEY, user.token);
      }
    } catch (e) {
      console.error('Failed to store auth user in localStorage', e);
    }
  },
  removeStoredUser(): void {
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(TOKEN_KEY);
    } catch (e) {
      console.error('Failed to remove auth user from localStorage', e);
    }
  },
  /**
   * Request OTP for Staff Mobile Login
   * Validates phone number format before verification step.
   */
  async sendOtp(phone: string): Promise<AuthResponse> {
    const cleanPhone = phone.trim();
    if (!cleanPhone || cleanPhone.length < 10) {
      return { success: false, message: 'Please enter a valid 10-digit mobile number.' };
    }
    return { success: true, message: 'OTP sent successfully. Please enter any 4-digit verification code.' };
  },
  /**
   * Verify OTP for Staff Login using Backend Endpoint /api/auth/verify-otp
   */
  async verifyOtp(phone: string, otp: string): Promise<AuthResponse> {
    if (!otp || otp.length !== 4) {
      return { success: false, message: 'Please enter any 4-digit verification code.' };
    }

    try {
      const response = await apiVerifyOTP({ phone, otp });
      const data = response.data;
      if (data.success && data.token) {
        localStorage.setItem(TOKEN_KEY, data.token);
        const user: AuthUser = {
          id: data.user?.id || `emp-${Date.now()}`,
          role: (data.user?.role || 'employee') as UserRole,
          name: data.user?.name || `Staff (${phone.slice(-4)})`,
          phone,
          token: data.token,
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
        };
        this.setStoredUser(user);
        return { success: true, user, message: data.message };
      }
      return { success: false, message: data.message || 'OTP verification failed.' };
    } catch (error: any) {
      const errorMsg = error.response?.data?.message || 'Verification failed. Please check phone number and OTP.';
      return { success: false, message: errorMsg };
    }
  },
  /**
   * Management Login (Owner or Manager) using Backend Endpoint /api/auth/login
   */
  async loginManagement(
    role: 'owner' | 'manager',
    username: string,
    password: string
  ): Promise<AuthResponse> {
    const trimmedUser = username.trim();
    const trimmedPass = password.trim();
    if (!trimmedUser) {
      return { success: false, message: 'Please enter your username or email.' };
    }
    if (!trimmedPass) {
      return { success: false, message: 'Please enter your password.' };
    }
    try {
      const response = await apiLogin({ email: trimmedUser, password: trimmedPass });
      const data = response.data;
      if (data.success && data.token) {
        if (data.user?.role !== role) {
          return {
            success: false,
            message: `Role mismatch. Account role is "${data.user?.role}", but you selected "${role}".`,
          };
        }
        localStorage.setItem(TOKEN_KEY, data.token);
        const user: AuthUser = {
          id: data.user?.id || `${role}-${Date.now()}`,
          role: data.user?.role as UserRole,
          name: data.user?.name || trimmedUser,
          username: trimmedUser,
          email: data.user?.email || trimmedUser,
          token: data.token,
          salonName: 'Estetica Premier Luxe',
          branch: 'Downtown Central Branch',
          avatar:
            role === 'owner'
              ? 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200'
              : 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
        };
        this.setStoredUser(user);
        return { success: true, user, message: data.message };
      }
      return { success: false, message: data.message || 'Login failed.' };
    } catch (error: any) {
      const errorMsg = error.response?.data?.message || 'Sign in failed. Invalid username/email or password.';
      return { success: false, message: errorMsg };
    }
  },
  createStaffUser(phone: string, name?: string): AuthUser {
    return {
      id: `emp-${Date.now()}`,
      role: 'employee',
      name: name || `Staff (${phone.slice(-4)})`,
      phone,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    };
  },
  createOwnerUser(username: string, details?: Partial<AuthUser>): AuthUser {
    return {
      id: details?.id || `owner-${Date.now()}`,
      role: 'owner',
      name: details?.name || username,
      username,
      email: details?.email || `${username}@estetica.com`,
      salonName: details?.salonName || 'Estetica Premier Luxe',
      phone: details?.phone,
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200',
    };
  },
  createManagerUser(username: string, details?: Partial<AuthUser>): AuthUser {
    return {
      id: details?.id || `mgr-${Date.now()}`,
      role: 'manager',
      name: details?.name || username,
      username,
      email: details?.email || `${username}@estetica.com`,
      branch: details?.branch || 'Downtown Central Branch',
      phone: details?.phone,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    };
  },
};

