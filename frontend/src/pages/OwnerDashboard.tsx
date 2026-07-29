import React, { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { getOwnerDashboard } from '@/api/dashboard.api';
import {
  Building2,
  Users,
  DollarSign,
  TrendingUp,
  Award,
  ArrowUpRight,
  ChevronRight,
  ShieldCheck,
  Calendar,
  Sparkles,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

export const OwnerDashboard: React.FC = () => {
  const { user } = useAuth();
  const [apiMessage, setApiMessage] = useState<string>('Connecting to backend...');
  const [apiSuccess, setApiSuccess] = useState<boolean | null>(null);

  useEffect(() => {
    getOwnerDashboard()
      .then((res) => {
        if (res.data && res.data.message) {
          setApiMessage(res.data.message);
          setApiSuccess(true);
        }
      })
      .catch((err) => {
        setApiMessage(err.response?.data?.message || 'Failed to connect to owner endpoint');
        setApiSuccess(false);
      });
  }, []);

  const stats = [
    {
      title: 'Total Monthly Revenue',
      value: '$48,920',
      change: '+14.5%',
      isPositive: true,
      icon: DollarSign,
      color: 'from-purple-500 to-indigo-600',
    },
    {
      title: 'Active Outlets',
      value: '4 Salons',
      change: '+1 New',
      isPositive: true,
      icon: Building2,
      color: 'from-blue-500 to-cyan-600',
    },
    {
      title: 'Total Managers & Staff',
      value: '38 Active',
      change: '+4 this mo.',
      isPositive: true,
      icon: Users,
      color: 'from-emerald-500 to-teal-600',
    },
    {
      title: 'Avg Customer Rating',
      value: '4.9 / 5.0',
      change: '+0.2',
      isPositive: true,
      icon: Award,
      color: 'from-amber-500 to-orange-600',
    },
  ];

  const branches = [
    { name: 'Estetica Downtown Luxe', manager: 'Marcus Sterling', revenue: '$18,450', staff: 12, growth: '+18%' },
    { name: 'Estetica Westside Hub', manager: 'Clara Oswald', revenue: '$14,200', staff: 10, growth: '+12%' },
    { name: 'Estetica Uptown Spa', manager: 'David Miller', revenue: '$10,870', staff: 9, growth: '+9%' },
    { name: 'Estetica Bayfront Suite', manager: 'Elena Rostova', revenue: '$5,400', staff: 7, growth: '+24%' },
  ];

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#6C5CE7] via-[#8064F7] to-[#A29BFE] rounded-3xl p-6 sm:p-8 text-white shadow-xl">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="flex items-center gap-2 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-purple-100 border border-white/20">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Owner Access Level</span>
              </div>

              {apiSuccess !== null && (
                <div
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold backdrop-blur-md border ${
                    apiSuccess
                      ? 'bg-emerald-500/20 text-emerald-100 border-emerald-300/30'
                      : 'bg-red-500/20 text-red-100 border-red-300/30'
                  }`}
                >
                  {apiSuccess ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" /> : <AlertCircle className="w-3.5 h-3.5 text-red-300" />}
                  <span>Backend: {apiMessage}</span>
                </div>
              )}
            </div>
            <h1 className="text-2xl sm:text-4xl font-black tracking-tight">
              Owner Dashboard
            </h1>
            <p className="text-purple-100 text-xs sm:text-sm mt-1 max-w-xl leading-relaxed">
              Welcome back, <span className="font-bold underline text-white">{user?.name || user?.username}</span>! Here is your multi-outlet performance overview and enterprise metrics.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="bg-white text-[#6C5CE7] hover:bg-purple-50 font-bold px-4 py-2.5 rounded-2xl text-xs sm:text-sm transition-all shadow-md cursor-pointer border-0 flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              <span>Generate Report</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div
              key={i}
              className="bg-white rounded-2xl p-5 border border-purple-100/60 shadow-sm hover:shadow-md transition-all duration-200 relative overflow-hidden group"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-gray-500">{stat.title}</span>
                <div
                  className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${stat.color} text-white flex items-center justify-center shadow-md`}
                >
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <div className="mt-4 flex items-baseline justify-between">
                <h3 className="text-2xl font-black text-gray-900 tracking-tight">{stat.value}</h3>
                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md flex items-center gap-0.5">
                  <ArrowUpRight className="w-3 h-3" />
                  {stat.change}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Outlets Overview Table */}
      <div className="bg-white rounded-3xl p-6 border border-purple-100/80 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-gray-100 pb-4">
          <div>
            <h2 className="text-lg font-bold text-gray-900">Branch Performance Overview</h2>
            <p className="text-xs text-gray-500">Live operational status across all salon outlets</p>
          </div>
          <button className="text-xs font-bold text-[#6C5CE7] hover:underline flex items-center gap-1 cursor-pointer bg-transparent border-0">
            <span>View All Outlets</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-gray-400 font-bold uppercase text-[11px] tracking-wider">
                <th className="py-3 px-4">Salon Outlet</th>
                <th className="py-3 px-4">Branch Manager</th>
                <th className="py-3 px-4">Monthly Revenue</th>
                <th className="py-3 px-4">Active Staff</th>
                <th className="py-3 px-4">Growth Rate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 font-medium">
              {branches.map((b, idx) => (
                <tr key={idx} className="hover:bg-purple-50/40 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-gray-900 flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-[#6C5CE7]" />
                    <span>{b.name}</span>
                  </td>
                  <td className="py-3.5 px-4 text-gray-700">{b.manager}</td>
                  <td className="py-3.5 px-4 font-extrabold text-purple-700">{b.revenue}</td>
                  <td className="py-3.5 px-4 text-gray-600">{b.staff} members</td>
                  <td className="py-3.5 px-4 font-bold text-emerald-600">{b.growth}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default OwnerDashboard;
