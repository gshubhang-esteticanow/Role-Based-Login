import React, { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { getManagerDashboard } from '@/api/dashboard.api';
import {
  Briefcase,
  Calendar,
  Clock,
  Users,
  CheckCircle2,
  AlertCircle,
  Plus,
  Search,
  Scissors
} from 'lucide-react';

export const ManagerDashboard: React.FC = () => {
  const { user } = useAuth();
  const [apiMessage, setApiMessage] = useState<string>('Connecting to backend...');
  const [apiSuccess, setApiSuccess] = useState<boolean | null>(null);

  useEffect(() => {
    getManagerDashboard()
      .then((res) => {
        if (res.data && res.data.message) {
          setApiMessage(res.data.message);
          setApiSuccess(true);
        }
      })
      .catch((err) => {
        setApiMessage(err.response?.data?.message || 'Failed to connect to manager endpoint');
        setApiSuccess(false);
      });
  }, []);

  const stats = [
    { title: "Today's Appointments", value: '24 Bookings', change: '8 Completed', icon: Calendar, color: 'from-blue-500 to-indigo-600' },
    { title: 'Working Staff Today', value: '12 On Duty', change: '2 On Leave', icon: Users, color: 'from-purple-500 to-pink-600' },
    { title: 'Branch Revenue Today', value: '$2,450', change: '+12% vs yesterday', icon: Briefcase, color: 'from-emerald-500 to-teal-600' },
    { title: 'Pending Confirmations', value: '3 Requests', change: 'Action Required', icon: AlertCircle, color: 'from-amber-500 to-orange-600' },
  ];

  const todaysAppointments = [
    { time: '10:00 AM', client: 'Samantha Reed', service: 'Hair Styling & Color', staff: 'Elena Rostova', status: 'Completed', price: '$120' },
    { time: '11:30 AM', client: 'Michael Vance', service: 'Deep Tissue Massage', staff: 'David Miller', status: 'In Progress', price: '$95' },
    { time: '02:00 PM', client: 'Chloe Bennett', service: 'Facial Hydration Spa', staff: 'Jessica Alba', status: 'Confirmed', price: '$150' },
    { time: '03:30 PM', client: 'Oliver Queen', service: 'Beard Grooming & Haircut', staff: 'Marcus Vance', status: 'Confirmed', price: '$65' },
  ];

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="flex items-center gap-2 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-blue-100 border border-white/20">
                <Briefcase className="w-3.5 h-3.5" />
                <span>Manager Access Level</span>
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
              Manager Dashboard
            </h1>
            <p className="text-blue-100 text-xs sm:text-sm mt-1 max-w-xl leading-relaxed">
              Branch: <span className="font-bold underline text-white">{user?.branch || 'Downtown Central Branch'}</span>. Manage daily operations, appointment schedules, and staff rosters.
            </p>
          </div>

          <button className="bg-white text-indigo-700 hover:bg-blue-50 font-bold px-4 py-2.5 rounded-2xl text-xs sm:text-sm transition-all shadow-md cursor-pointer border-0 flex items-center gap-2 w-fit">
            <Plus className="w-4 h-4" />
            <span>New Appointment</span>
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div
              key={i}
              className="bg-white rounded-2xl p-5 border border-purple-100/60 shadow-sm hover:shadow-md transition-all duration-200"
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
                <span className="text-xs font-semibold text-gray-500">{stat.change}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Today's Schedule Table */}
      <div className="bg-white rounded-3xl p-6 border border-purple-100/80 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-4">
          <div>
            <h2 className="text-lg font-bold text-gray-900">Today's Appointment Roster</h2>
            <p className="text-xs text-gray-500">Live booking queue for your branch</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-gray-400 font-bold uppercase text-[11px] tracking-wider">
                <th className="py-3 px-4">Time</th>
                <th className="py-3 px-4">Client</th>
                <th className="py-3 px-4">Service</th>
                <th className="py-3 px-4">Assigned Staff</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 font-medium">
              {todaysAppointments.map((apt, idx) => (
                <tr key={idx} className="hover:bg-blue-50/30 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-gray-900 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-indigo-500" />
                    <span>{apt.time}</span>
                  </td>
                  <td className="py-3.5 px-4 font-bold text-gray-800">{apt.client}</td>
                  <td className="py-3.5 px-4 text-gray-600 flex items-center gap-1.5">
                    <Scissors className="w-3.5 h-3.5 text-purple-400" />
                    <span>{apt.service}</span>
                  </td>
                  <td className="py-3.5 px-4 text-gray-700">{apt.staff}</td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-bold ${apt.status === 'Completed'
                          ? 'bg-emerald-100 text-emerald-700'
                          : apt.status === 'In Progress'
                            ? 'bg-amber-100 text-amber-700'
                            : 'bg-blue-100 text-blue-700'
                        }`}
                    >
                      {apt.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-extrabold text-gray-900">{apt.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ManagerDashboard;
