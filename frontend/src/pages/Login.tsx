import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Eye,
  EyeOff,
  ChevronDown,
  Lock,
  User,
  AlertCircle,
  ArrowLeft,
  Sparkles,
  Building2,
  UserCheck
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

// Esteticanow Logo Component matching design
const LogoBrand: React.FC = () => (
  <div className="flex items-center gap-2 select-none">
    <div className="relative w-8 h-8 rounded-full bg-[#8064F7] text-white flex items-center justify-center font-black text-lg shadow-sm">
      <span className="leading-none pr-0.5 italic font-sans">e</span>
      <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-white rounded-full"></span>
    </div>
    <div className="text-xl font-extrabold tracking-tight">
      <span className="text-[#7C64F7]">estetica</span>
      <span className="text-[#A496F9]">now</span>
    </div>
  </div>
);

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const { sendOtp, verifyOtp, loginManagement } = useAuth();

  // Role Tab State: 'employee' | 'manager' | 'owner'
  const [activeRole, setActiveRole] = useState<'employee' | 'manager' | 'owner'>('employee');

  // Employee (OTP) State
  const [phone, setPhone] = useState('');
  const [otpStep, setOtpStep] = useState<'phone' | 'otp'>('phone');
  const [enteredOtp, setEnteredOtp] = useState('');
  const [employeeError, setEmployeeError] = useState('');

  // Management State (Manager / Owner)
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [mgmtError, setMgmtError] = useState('');

  // Loading State
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handle Employee Get OTP (Delegates to auth context / backend)
  const handleGetOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setEmployeeError('');

    const cleanPhone = phone.trim();
    if (!cleanPhone || cleanPhone.length < 10) {
      setEmployeeError('Please enter a valid 10-digit mobile number.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await sendOtp(phone);
      if (res.success) {
        setOtpStep('otp');
        setEnteredOtp('');
      } else {
        setEmployeeError(res.message || 'Failed to send verification code.');
      }
    } catch {
      setEmployeeError('Failed to send verification code. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle Employee Verify OTP (Delegates to auth context / backend)
  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setEmployeeError('');

    if (!enteredOtp || enteredOtp.length !== 4) {
      setEmployeeError('Please enter any 4-digit verification code.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await verifyOtp(phone, enteredOtp);
      if (res.success) {
        navigate('/employee/dashboard', { replace: true });
      } else {
        setEmployeeError(res.message || 'Invalid verification code.');
      }
    } catch {
      setEmployeeError('Verification failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle Management Login for Manager or Owner
  const handleManagementLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setMgmtError('');

    const trimmedUser = username.trim();
    const trimmedPass = password.trim();

    if (!trimmedUser) {
      setMgmtError('Please enter your username or email.');
      return;
    }

    if (!trimmedPass) {
      setMgmtError('Please enter your password.');
      return;
    }

    if (activeRole !== 'manager' && activeRole !== 'owner') return;

    setIsSubmitting(true);
    try {
      const res = await loginManagement(activeRole, username, password);
      if (res.success && res.user) {
        if (res.user.role === 'owner') {
          navigate('/owner/dashboard', { replace: true });
        } else {
          navigate('/manager/dashboard', { replace: true });
        }
      } else {
        setMgmtError(res.message || 'Invalid credentials.');
      }
    } catch {
      setMgmtError('Sign in failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Switch Active Role Tab
  const switchRoleTab = (role: 'employee' | 'manager' | 'owner') => {
    setActiveRole(role);
    setEmployeeError('');
    setMgmtError('');
    setUsername('');
    setPassword('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F2FF] via-[#F1ECFF] to-[#ECE6FF] flex flex-col justify-between p-4 sm:p-6 font-sans text-gray-800 select-none">
      {/* Top Navbar Header */}
      <header className="w-full max-w-7xl mx-auto flex items-center justify-between">
        <LogoBrand />
        <div className="hidden sm:flex items-center gap-1.5 text-xs font-medium text-[#7C64F7] bg-white/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-purple-100/60 shadow-2xs">
          <Sparkles className="w-3.5 h-3.5 text-[#7C64F7]" />
          <span>Estetica Portal</span>
        </div>
      </header>

      {/* Main Login Card Container */}
      <main className="flex-1 flex items-center justify-center my-6">
        <div className="w-full max-w-[440px] bg-white rounded-[2.5rem] shadow-[0_20px_50px_rgba(124,100,247,0.08)] p-7 sm:p-9 border border-purple-50 relative overflow-hidden transition-all duration-300">

          {/* Top 3 Separate Role Toggle Tabs: Employee, Manager, Owner */}
          <div className="bg-[#F1EDFC] p-1 rounded-full flex items-center gap-1 mb-8">
            <button
              type="button"
              onClick={() => switchRoleTab('employee')}
              className={`flex-1 py-2.5 px-2.5 rounded-full text-s font-medium transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer border-0 ${activeRole === 'employee'
                ? 'bg-white text-[#7C64F7] font-bold shadow-xs'
                : 'text-[#6B7280] hover:text-gray-900'
                }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full transition-colors ${activeRole === 'employee' ? 'bg-[#7C64F7]' : 'bg-gray-400'
                  }`}
              />
              <span>Employee</span>
            </button>

            <button
              type="button"
              onClick={() => switchRoleTab('manager')}
              className={`flex-1 py-2.5 px-2.5 rounded-full text-s font-medium transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer border-0 ${activeRole === 'manager'
                ? 'bg-white text-[#7C64F7] font-bold shadow-xs'
                : 'text-[#6B7280] hover:text-gray-900'
                }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full transition-colors ${activeRole === 'manager' ? 'bg-[#7C64F7]' : 'bg-gray-400'
                  }`}
              />
              <span>Manager</span>
            </button>

            <button
              type="button"
              onClick={() => switchRoleTab('owner')}
              className={`flex-1 py-2.5 px-2.5 rounded-full text-s font-medium transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer border-0 ${activeRole === 'owner'
                ? 'bg-white text-[#7C64F7] font-bold shadow-xs'
                : 'text-[#6B7280] hover:text-gray-900'
                }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full transition-colors ${activeRole === 'owner' ? 'bg-[#7C64F7]' : 'bg-gray-400'
                  }`}
              />
              <span>Owner</span>
            </button>
          </div>

          {/* TAB 1: EMPLOYEE (MOBILE + OTP) */}
          {activeRole === 'employee' && (
            <div className="animate-fadeIn">
              {otpStep === 'phone' ? (
                <div>
                  <div className="mb-6">
                    <h2 className="text-3xl font-black text-gray-900 tracking-tight">Welcome!</h2>
                    <p className="text-xs sm:text-sm text-gray-500 mt-2 leading-relaxed">
                      Step into serenity with just a tap. Your journey to relaxation awaits.
                    </p>
                  </div>

                  <form onSubmit={handleGetOtp} className="space-y-5">
                    <div>
                      <label className="block text-[11px] font-bold text-gray-700 uppercase tracking-wider mb-2">
                        PHONE NUMBER
                      </label>
                      <div className="flex items-center border border-gray-200 focus-within:border-[#7C64F7] rounded-xl p-1 bg-white transition-all">
                        {/* Country Code Selection */}
                        <div className="flex items-center gap-1.5 px-3 py-2 text-gray-900 text-sm font-bold bg-white select-none">
                          <span className="text-gray-900 font-bold">IND</span>
                          <span className="ml-1 text-gray-900 font-bold">+91</span>
                          <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
                        </div>

                        {/* Mobile Number Input */}
                        <input
                          type="tel"
                          maxLength={10}
                          value={phone}
                          onChange={(e) => {
                            const val = e.target.value.replace(/\D/g, '');
                            setPhone(val);
                            if (employeeError) setEmployeeError('');
                          }}
                          placeholder="Enter 10-digit mobile number"
                          className="flex-1 bg-transparent px-3 py-2 text-sm font-medium text-gray-900 placeholder-gray-400 focus:outline-none"
                        />
                      </div>
                      <p className="text-[11px] text-gray-400 mt-2 font-medium leading-normal">
                        You'll receive an OTP on the number above. For now enter random number as OTP.
                      </p>
                    </div>

                    {employeeError && (
                      <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-100 rounded-xl text-red-600 text-xs font-medium">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{employeeError}</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={phone.length !== 10 || isSubmitting}
                      className={`w-full text-white font-bold py-3.5 px-4 rounded-xl shadow-sm transition-all duration-200 text-sm tracking-wide border-0 active:scale-[0.99] ${phone.length === 10 && !isSubmitting
                        ? 'bg-[#A493FA] hover:bg-[#8D77FA] cursor-pointer'
                        : 'bg-[#CBD0EC] cursor-not-allowed'
                        }`}
                    >
                      {isSubmitting ? 'Sending Code...' : 'Get Verification Code'}
                    </button>
                  </form>
                </div>
              ) : (
                <div className="animate-fadeIn">
                  {/* OTP Step Header */}
                  <div className="flex items-center justify-between mb-4">
                    <button
                      type="button"
                      onClick={() => setOtpStep('phone')}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#7C64F7] hover:text-purple-800 transition-colors bg-purple-50 px-3 py-1.5 rounded-full border-0 cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Change Number</span>
                    </button>
                    <span className="text-xs font-medium text-gray-400">+91 {phone}</span>
                  </div>

                  <h2 className="text-2xl font-extrabold text-gray-900">Enter OTP</h2>
                  <p className="text-xs sm:text-sm text-gray-500 mt-1">
                    Enter any 4-digit code to complete sign in.
                  </p>

                  <form onSubmit={handleVerifyOtp} className="space-y-5 mt-6">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                        Verification Code
                      </label>
                      <input
                        type="text"
                        maxLength={4}
                        value={enteredOtp}
                        onChange={(e) => {
                          const val = e.target.value.replace(/\D/g, '');
                          setEnteredOtp(val);
                          if (employeeError) setEmployeeError('');
                        }}
                        placeholder="4-digit code"
                        className="w-full text-center text-2xl tracking-[0.5em] font-black py-3 bg-[#F8F8FC] border border-gray-200 focus:border-[#7C64F7] focus:ring-4 focus:ring-[#7C64F7]/10 rounded-xl text-gray-900 focus:outline-none transition-all"
                      />
                    </div>

                    {employeeError && (
                      <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-100 rounded-xl text-red-600 text-xs font-medium">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{employeeError}</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={enteredOtp.length !== 4 || isSubmitting}
                      className={`w-full text-white font-bold py-3.5 px-4 rounded-xl shadow-sm transition-all duration-200 text-sm tracking-wide border-0 active:scale-[0.99] ${enteredOtp.length === 4 && !isSubmitting
                        ? 'bg-[#A493FA] hover:bg-[#8D77FA] cursor-pointer'
                        : 'bg-[#CBD0EC] cursor-not-allowed'
                        }`}
                    >
                      {isSubmitting ? 'Verifying...' : 'Verify & Sign In'}
                    </button>
                  </form>
                </div>
              )}
            </div>
          )}

          {/* TAB 2 & TAB 3: MANAGER & OWNER SIGN IN (USERNAME & PASSWORD) */}
          {(activeRole === 'manager' || activeRole === 'owner') && (
            <div className="animate-fadeIn">
              <div className="mb-6">
                <h2 className="text-3xl font-black text-gray-900 tracking-tight flex items-center gap-2">
                  {activeRole === 'owner' ? (
                    <>
                      <Building2 className="w-7 h-7 text-[#7C64F7]" />
                      <span>Owner Sign In</span>
                    </>
                  ) : (
                    <>
                      <UserCheck className="w-7 h-7 text-[#7C64F7]" />
                      <span>Manager Sign In</span>
                    </>
                  )}
                </h2>
                <p className="text-xs sm:text-sm text-gray-500 mt-2 leading-relaxed">
                  Sign in with your organizational credentials to access {activeRole} dashboard.
                </p>
              </div>

              <form onSubmit={handleManagementLogin} className="space-y-4">
                {/* Username Input */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                    Username / Email
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                      <User className="w-4 h-4" />
                    </span>
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => {
                        setUsername(e.target.value);
                        if (mgmtError) setMgmtError('');
                      }}
                      placeholder="Enter username or email"
                      className="w-full pl-10 pr-4 py-3 bg-[#F8F8FC] border border-gray-200 focus:border-[#7C64F7] rounded-xl text-sm font-medium text-gray-900 focus:outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Password Input */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                    Password
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                      <Lock className="w-4 h-4" />
                    </span>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (mgmtError) setMgmtError('');
                      }}
                      placeholder="Enter password"
                      className="w-full pl-10 pr-11 py-3 bg-[#F8F8FC] border border-gray-200 focus:border-[#7C64F7] rounded-xl text-sm font-medium text-gray-900 focus:outline-none transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-400 hover:text-gray-600 cursor-pointer bg-transparent border-0"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {mgmtError && (
                  <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-100 rounded-xl text-red-600 text-xs font-medium">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{mgmtError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full text-white font-bold py-3.5 px-4 rounded-xl shadow-sm transition-all duration-200 cursor-pointer text-sm tracking-wide border-0 mt-2 active:scale-[0.99] ${isSubmitting
                    ? 'bg-[#CBD0EC] cursor-not-allowed'
                    : 'bg-[#A493FA] hover:bg-[#8D77FA]'
                    }`}
                >
                  {isSubmitting ? 'Signing In...' : `Sign In as ${activeRole === 'owner' ? 'Owner' : 'Manager'}`}
                </button>
              </form>
            </div>
          )}

        </div>
      </main>

      {/* Footer Legal Terms */}
      <footer className="text-center text-xs text-[#71717A] font-medium">
        By login you agree to our{' '}
        <a href="#terms" className="text-[#7C64F7] font-semibold hover:underline">
          Terms & Conditions
        </a>{' '}
        and{' '}
        <a href="#privacy" className="text-[#7C64F7] font-semibold hover:underline">
          Privacy Policy
        </a>
      </footer>
    </div>
  );
};

export default Login;