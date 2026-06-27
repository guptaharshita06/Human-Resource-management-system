'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminDashboard() {
  const router = useRouter();
  const [fullName, setFullName] = useState('');

  useEffect(() => {
    const role = localStorage.getItem('role');
    if (!role) { router.push('/login'); return; }
    setFullName(localStorage.getItem('fullName') || 'Admin');
  }, []);

  const handleLogout = () => { localStorage.clear(); router.push('/login'); };

  const features = [
    { label: '👥 Employees', path: '/dashboard/admin/employees', color: 'border-blue-200 hover:border-blue-400' },
    { label: '📋 Attendance', path: '/dashboard/admin/attendance', color: 'border-green-200 hover:border-green-400' },
    { label: '🏖️ Leave Requests', path: '/dashboard/admin/leave', color: 'border-yellow-200 hover:border-yellow-400' },
    { label: '💰 Payroll', path: '/dashboard/admin/payroll', color: 'border-purple-200 hover:border-purple-400' },
    { label: '📢 Announcements', path: '/dashboard/admin/announcements', color: 'border-indigo-200 hover:border-indigo-400' },
    { label: '📊 Analytics', path: '/dashboard/admin/analytics', color: 'border-red-200 hover:border-red-400' },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-white shadow px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-blue-600">Global HRMS</h1>
        <div className="flex items-center gap-4">
          <span className="text-gray-600 text-sm">Welcome, {fullName}</span>
          <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-1.5 rounded-lg text-sm hover:bg-red-600">Logout</button>
        </div>
      </div>
      <div className="p-6">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">Admin Dashboard</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {features.map(f => (
            <div key={f.path} onClick={() => router.push(f.path)}
              className={`bg-white rounded-xl p-6 shadow-sm border-2 ${f.color} cursor-pointer transition`}>
              <p className="text-gray-700 font-medium">{f.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}