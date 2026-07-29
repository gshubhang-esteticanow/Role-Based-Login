import { AuthUser, AuthResponse, UserRole } from '@/types/auth';
import dummyUsers from '@/context/dummyUsers.json';

const STORAGE_KEY = 'estetica_auth_user';

export const authService = {
  getStoredUser(): AuthUser | null {
    try {
      const item = localStorage.getItem(STORAGE_KEY);
      return item ? JSON.parse(item) : null;
    } catch {
      return null;
    }
  },

  setStoredUser(user: AuthUser): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } catch (e) {
      console.error('Failed to store auth user in localStorage', e);
    }
  },

  removeStoredUser(): void {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      console.error('Failed to remove auth user from localStorage', e);
    }
  },

  /**
   * Request OTP for Staff Mobile Login
   * TODO (Backend Integration): Replace mock timer with API endpoint call:
   * const res = await fetch('/api/auth/send-otp', { method: 'POST', body: JSON.stringify({ phone }) });
   */
  async sendOtp(phone: string): Promise<AuthResponse> {
    const cleanPhone = phone.trim();
    if (!cleanPhone || cleanPhone.length < 10) {
      return { success: false, message: 'Please enter a valid 10-digit mobile number.' };
    }
    // Simulate network delay
    await new Promise((res) => setTimeout(res, 300));
    return { success: true, message: 'OTP sent successfully.' };
  },

  /**
   * Verify OTP for Staff Login
   * TODO (Backend Integration): Replace mock timer with API endpoint call:
   * const res = await fetch('/api/auth/verify-otp', { method: 'POST', body: JSON.stringify({ phone, otp }) });
   */
  async verifyOtp(phone: string, otp: string): Promise<AuthResponse> {
    if (!otp || otp.length !== 4) {
      return { success: false, message: 'Please enter any 4-digit verification code.' };
    }

    // Simulate network delay
    await new Promise((res) => setTimeout(res, 400));

    const user: AuthUser = {
      id: `emp-${Date.now()}`,
      role: 'employee',
      name: `Staff (${phone.slice(-4)})`,
      phone,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    };

    return { success: true, user };
  },

  /**
   * Management Login (Owner or Manager)
   * TODO (Backend Integration): Replace dummyUsers check with API endpoint call:
   * const res = await fetch('/api/auth/login', { method: 'POST', body: JSON.stringify({ role, username, password }) });
   */
  async loginManagement(
    role: 'owner' | 'manager',
    username: string,
    password: string
  ): Promise<AuthResponse> {
    const trimmedUser = username.trim().toLowerCase();
    const trimmedPass = password.trim();

    if (!trimmedUser) {
      return { success: false, message: 'Please enter your username or email.' };
    }
    if (!trimmedPass) {
      return { success: false, message: 'Please enter your password.' };
    }

    // Simulate network latency
    await new Promise((res) => setTimeout(res, 400));

    const availableUsers = role === 'owner' ? dummyUsers.owners : dummyUsers.managers;

    const matchedUser = availableUsers.find(
      (u) =>
        (u.username.toLowerCase() === trimmedUser || u.email.toLowerCase() === trimmedUser) &&
        u.password === trimmedPass
    );

    if (matchedUser) {
      const user: AuthUser = {
        id: matchedUser.id,
        role: role as UserRole,
        name: matchedUser.name,
        username: matchedUser.username,
        email: matchedUser.email,
        salonName: (matchedUser as any).salonName || 'Estetica Premier Luxe',
        branch: (matchedUser as any).branch || 'Downtown Central Branch',
        phone: matchedUser.phone,
        avatar:
          role === 'owner'
            ? 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200'
            : 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
      };
      return { success: true, user };
    }

    return {
      success: false,
      message: 'Invalid credentials. Please select or enter valid user details.',
    };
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
