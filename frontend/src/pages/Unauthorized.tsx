import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { ShieldAlert, ArrowLeft, Home } from 'lucide-react';

export const Unauthorized: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const getDashboardPath = () => {
    if (!user) return '/login';
    switch (user.role) {
      case 'owner':
        return '/owner/dashboard';
      case 'manager':
        return '/manager/dashboard';
      case 'employee':
      default:
        return '/employee/dashboard';
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F2FF] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 text-center shadow-xl border border-purple-100 space-y-6">
        <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
          <ShieldAlert className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-bold text-red-600 uppercase tracking-widest bg-red-50 px-3 py-1 rounded-full border border-red-100">
            Error 403 - Access Denied
          </span>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">
            Unauthorized Access
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
            You do not have permission to view this page with your current{' '}
            <span className="font-bold text-purple-700 capitalize">
              {user?.role || 'guest'}
            </span>{' '}
            account credentials.
          </p>
        </div>

        <div className="pt-2 flex flex-col gap-2">
          <button
            onClick={() => navigate(getDashboardPath(), { replace: true })}
            className="w-full bg-[#6C5CE7] hover:bg-purple-700 text-white font-bold py-3 px-4 rounded-2xl shadow-lg shadow-purple-500/20 transition-all text-xs sm:text-sm border-0 cursor-pointer flex items-center justify-center gap-2"
          >
            <Home className="w-4 h-4" />
            <span>Return to My Dashboard</span>
          </button>

          <button
            onClick={() => navigate(-1)}
            className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-2.5 px-4 rounded-2xl transition-all text-xs border-0 cursor-pointer flex items-center justify-center gap-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Go Back</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Unauthorized;
