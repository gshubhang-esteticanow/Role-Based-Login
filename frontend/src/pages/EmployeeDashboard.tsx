import React, { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { getEmployeeDashboard } from '@/api/dashboard.api';
import {
  User,
  Calendar,
  Clock,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Phone,
  Scissors,
  Star
} from 'lucide-react';

export const EmployeeDashboard: React.FC = () => {
  const { user } = useAuth();
  const [apiMessage, setApiMessage] = useState<string>('Connecting to backend...');
  const [apiSuccess, setApiSuccess] = useState<boolean | null>(null);

  useEffect(() => {
    getEmployeeDashboard()
      .then((res) => {
        if (res.data && res.data.message) {
          setApiMessage(res.data.message);
          setApiSuccess(true);
        }
      })
      .catch((err) => {
        setApiMessage(err.response?.data?.message || 'Failed to connect to employee endpoint');
        setApiSuccess(false);
      });
  }, []);

  const employeeAppointments = [
    { time: '10:00 AM - 11:00 AM', client: 'Sarah Jenkins', service: 'Luxury Facial Treatment', duration: '60 mins', status: 'Completed', notes: 'Prefers lavender scent' },
    { time: '11:30 AM - 12:30 PM', client: 'Amanda Smith', service: 'Hair Trim & Blowdry', duration: '60 mins', status: 'In Progress', notes: 'Sensitive scalp' },
    { time: '02:00 PM - 03:00 PM', client: 'Jessica Taylor', service: 'Full Body Spa Therapy', duration: '60 mins', status: 'Upcoming', notes: 'First time client' },
    { time: '04:00 PM - 04:45 PM', client: 'Emily Watson', service: 'Manicure & Pedicure', duration: '45 mins', status: 'Upcoming', notes: 'Gel polish request' },
  ];

  return (
    <div className="space-y-6">
      {/* Employee Greeting Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="flex items-center gap-2 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-emerald-100 border border-white/20">
                <User className="w-3.5 h-3.5" />
                <span>Staff / Employee Portal</span>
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
              Employee Dashboard
            </h1>
            <p className="text-emerald-100 text-xs sm:text-sm mt-1 max-w-xl leading-relaxed">
              Hello <span className="font-bold underline text-white">{user?.name || user?.phone || 'Staff Member'}</span>! You have <span className="font-extrabold text-white">4 appointments</span> scheduled for today.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/20">
            <div className="text-right">
              <p className="text-xs text-emerald-100 font-medium">Shift Today</p>
              <p className="text-sm font-bold text-white">09:00 AM - 06:00 PM</p>
            </div>
          </div>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
        <div className="bg-white rounded-2xl p-5 border border-purple-100/60 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
            <Calendar className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-gray-500 font-semibold">Today's Clients</p>
            <p className="text-xl font-black text-gray-900">4 Booked</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-purple-100/60 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-700 flex items-center justify-center font-bold">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-gray-500 font-semibold">Completed</p>
            <p className="text-xl font-black text-gray-900">1 Service</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-purple-100/60 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
            <Star className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-gray-500 font-semibold">Staff Rating</p>
            <p className="text-xl font-black text-gray-900">4.95 / 5.0</p>
          </div>
        </div>
      </div>

      {/* Assigned Appointments List */}
      <div className="bg-white rounded-3xl p-6 border border-purple-100/80 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-gray-100 pb-4">
          <div>
            <h2 className="text-lg font-bold text-gray-900">My Assigned Appointments</h2>
            <p className="text-xs text-gray-500">Your personal service schedule for today</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {employeeAppointments.map((apt, idx) => (
            <div
              key={idx}
              className={`p-5 rounded-2xl border transition-all ${apt.status === 'In Progress'
                  ? 'border-emerald-300 bg-emerald-50/40 shadow-sm'
                  : 'border-gray-100 bg-[#FBFBFE] hover:border-purple-200'
                }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="flex items-center gap-1.5 text-xs font-bold text-gray-600 bg-white px-2.5 py-1 rounded-lg border border-gray-200">
                  <Clock className="w-3.5 h-3.5 text-emerald-600" />
                  {apt.time}
                </span>
                <span
                  className={`text-xs px-2.5 py-1 rounded-full font-bold ${apt.status === 'Completed'
                      ? 'bg-gray-100 text-gray-600'
                      : apt.status === 'In Progress'
                        ? 'bg-emerald-600 text-white shadow-xs'
                        : 'bg-blue-100 text-blue-700'
                    }`}
                >
                  {apt.status}
                </span>
              </div>

              <h3 className="text-base font-extrabold text-gray-900">{apt.client}</h3>
              <p className="text-xs font-semibold text-emerald-700 mt-0.5 flex items-center gap-1">
                <Scissors className="w-3.5 h-3.5" />
                {apt.service} ({apt.duration})
              </p>

              {apt.notes && (
                <p className="text-xs text-gray-500 mt-3 bg-white p-2.5 rounded-xl border border-gray-100">
                  <span className="font-bold text-gray-700">Client Note: </span>
                  {apt.notes}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EmployeeDashboard;
