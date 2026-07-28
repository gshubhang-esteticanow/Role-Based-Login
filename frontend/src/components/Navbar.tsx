import React from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Menu, Bell, Sparkles, LogOut, Search } from 'lucide-react';

interface NavbarProps {
  onOpenMobileSidebar: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenMobileSidebar }) => {
  const { user, logout } = useAuth();

  if (!user) return null;

  const getRoleBadgeStyle = () => {
    switch (user.role) {
      case 'owner':
        return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'manager':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'employee':
      default:
        return 'bg-emerald-100 text-emerald-700 border-emerald-200';
    }
  };

  return (
    <header className="sticky top-0 z-30 h-16 bg-white/80 backdrop-blur-md border-b border-purple-100 px-4 sm:px-6 flex items-center justify-between shadow-xs">
      {/* Left side: Mobile Toggle & Search / Brand */}
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMobileSidebar}
          className="lg:hidden p-2 rounded-xl text-gray-600 hover:bg-purple-50 hover:text-[#6C5CE7] transition-colors border-0 cursor-pointer"
          aria-label="Open Sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Global Search Bar */}
        <div className="hidden sm:flex items-center gap-2 bg-[#F8F8FC] border border-gray-200 px-3 py-1.5 rounded-full w-64 focus-within:border-[#6C5CE7] focus-within:bg-white transition-all">
          <Search className="w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search appointments, staff..."
            className="bg-transparent text-xs text-gray-700 placeholder-gray-400 focus:outline-none w-full font-medium"
          />
        </div>
      </div>

      {/* Right side: Notifications, Role Pill, User Avatar & Logout */}
      <div className="flex items-center gap-3">
        {/* Portal Tag */}
        <div className="hidden md:flex items-center gap-1.5 px-3 py-1 bg-purple-50 text-[#6C5CE7] text-xs font-semibold rounded-full border border-purple-100">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{user.salonName || user.branch || 'Estetica Solutions'}</span>
        </div>

        {/* Role Badge */}
        <span
          className={`text-xs px-2.5 py-1 rounded-full font-bold uppercase border ${getRoleBadgeStyle()}`}
        >
          {user.role}
        </span>

        {/* Notifications */}
        <button
          className="relative p-2 rounded-xl text-gray-500 hover:text-[#6C5CE7] hover:bg-purple-50 transition-colors border-0 cursor-pointer"
          title="Notifications"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#6C5CE7] rounded-full ring-2 ring-white"></span>
        </button>

        {/* User Pill */}
        <div className="flex items-center gap-2 pl-2 border-l border-gray-200">
          <div className="text-right hidden sm:block">
            <p className="text-xs font-bold text-gray-900 leading-tight">
              {user.name || user.username || 'Staff'}
            </p>
            <p className="text-[10px] text-gray-400 capitalize">{user.role}</p>
          </div>

          <button
            onClick={logout}
            className="flex items-center gap-1.5 text-xs font-semibold text-gray-600 hover:text-red-600 bg-gray-100 hover:bg-red-50 px-2.5 py-1.5 rounded-xl transition-all border-0 cursor-pointer"
            title="Sign Out"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Sign Out</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
