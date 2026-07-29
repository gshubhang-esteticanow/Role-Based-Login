import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import logo from '@/assets/logo.png';
import {
  LayoutDashboard,
  Building2,
  Users,
  UserCheck,
  TrendingUp,
  Settings,
  Calendar,
  Clock,
  Scissors,
  FileText,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Shield,
  Briefcase,
  User
} from 'lucide-react';

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  collapsed,
  onToggleCollapse,
  mobileOpen = false,
  onCloseMobile,
}) => {
  const { user, logout } = useAuth();

  if (!user) return null;

  // Role based navigation links
  const getNavItems = () => {
    switch (user.role) {
      case 'owner':
        return [
          { name: 'Overview', path: '/owner/dashboard', icon: LayoutDashboard },
          { name: 'Salon Outlets', path: '/owner/branches', icon: Building2 },
          { name: 'Managers', path: '/owner/managers', icon: UserCheck },
          { name: 'All Staff', path: '/owner/staff', icon: Users },
          { name: 'Analytics & Revenue', path: '/owner/analytics', icon: TrendingUp },
          { name: 'Settings', path: '/owner/settings', icon: Settings },
        ];
      case 'manager':
        return [
          { name: 'Dashboard', path: '/manager/dashboard', icon: LayoutDashboard },
          { name: 'Appointments', path: '/manager/appointments', icon: Calendar },
          { name: 'Branch Staff', path: '/manager/staff', icon: Users },
          { name: 'Services Catalog', path: '/manager/services', icon: Scissors },
          { name: 'Daily Reports', path: '/manager/reports', icon: FileText },
        ];
      case 'employee':
      default:
        return [
          { name: 'My Dashboard', path: '/employee/dashboard', icon: LayoutDashboard },
          { name: 'Appointments', path: '/employee/appointments', icon: Calendar },
          { name: 'Work Schedule', path: '/employee/schedule', icon: Clock },
          { name: 'My Profile', path: '/employee/profile', icon: User },
        ];
    }
  };

  const navItems = getNavItems();

  const getRoleBadge = () => {
    switch (user.role) {
      case 'owner':
        return { label: 'Owner', icon: Shield, bg: 'bg-purple-100 text-purple-700' };
      case 'manager':
        return { label: 'Manager', icon: Briefcase, bg: 'bg-blue-100 text-blue-700' };
      case 'employee':
      default:
        return { label: 'Employee', icon: User, bg: 'bg-emerald-100 text-emerald-700' };
    }
  };

  const roleBadge = getRoleBadge();

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 bg-gray-900/50 backdrop-blur-xs z-40 lg:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 left-0 bottom-0 z-50 bg-white border-r border-purple-100 flex flex-col justify-between transition-all duration-300 shadow-xl lg:shadow-none
        ${collapsed ? 'w-20' : 'w-64'}
        ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}
      >
        {/* Header / Logo */}
        <div>
          <div className="h-16 flex items-center justify-between px-4 border-b border-purple-50">
            <div className="flex items-center gap-3 overflow-hidden">
              <img src={logo} alt="esteticanow" className="h-8 object-contain shrink-0" />
            </div>

            {/* Desktop Collapse Toggle */}
            <button
              onClick={onToggleCollapse}
              className="hidden lg:flex items-center justify-center w-7 h-7 rounded-lg bg-purple-50 text-[#6C5CE7] hover:bg-purple-100 transition-colors border-0 cursor-pointer"
              title={collapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
            >
              {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>
          </div>

          {/* Role Pill Banner */}
          {!collapsed && (
            <div className="mx-4 mt-4 p-2.5 rounded-xl bg-gradient-to-r from-purple-50 to-[#F4F2FF] border border-purple-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <roleBadge.icon className="w-4 h-4 text-[#6C5CE7]" />
                <span className="text-xs font-semibold text-gray-700 capitalize">
                  {user.role} Portal
                </span>
              </div>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${roleBadge.bg}`}>
                {user.role}
              </span>
            </div>
          )}

          {/* Navigation Links */}
          <nav className="p-3 space-y-1 mt-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={onCloseMobile}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 decoration-none ${isActive
                      ? 'bg-[#6C5CE7] text-white shadow-md shadow-purple-500/20 font-bold'
                      : 'text-gray-600 hover:bg-purple-50/80 hover:text-[#6C5CE7]'
                    } ${collapsed ? 'justify-center px-0' : ''}`
                  }
                  title={collapsed ? item.name : undefined}
                >
                  <Icon className="w-5 h-5 shrink-0" />
                  {!collapsed && <span className="truncate">{item.name}</span>}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* User Profile & Logout Section */}
        <div className="p-3 border-t border-purple-50 bg-gray-50/50">
          <div
            className={`flex items-center gap-3 p-2 rounded-xl bg-white border border-purple-100 shadow-xs ${collapsed ? 'justify-center p-1.5' : ''
              }`}
          >
            <div className="relative shrink-0">
              {user.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.name || user.username || 'User'}
                  className="w-9 h-9 rounded-full object-cover border border-purple-200"
                />
              ) : (
                <div className="w-9 h-9 rounded-full bg-[#6C5CE7] text-white font-bold flex items-center justify-center text-sm">
                  {(user.name || user.username || 'U').charAt(0).toUpperCase()}
                </div>
              )}
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-white"></span>
            </div>

            {!collapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-gray-800 truncate">
                  {user.name || user.username || 'Staff User'}
                </p>
                <p className="text-[10px] text-gray-500 truncate">
                  {user.email || user.phone || user.branch || user.salonName || 'Active Session'}
                </p>
              </div>
            )}

            {!collapsed && (
              <button
                onClick={logout}
                className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors border-0 cursor-pointer"
                title="Sign Out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            )}
          </div>

          {collapsed && (
            <button
              onClick={logout}
              className="mt-2 w-full flex items-center justify-center p-2 text-red-600 hover:bg-red-50 rounded-xl transition-colors border-0 cursor-pointer"
              title="Sign Out"
            >
              <LogOut className="w-4.5 h-4.5" />
            </button>
          )}
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
