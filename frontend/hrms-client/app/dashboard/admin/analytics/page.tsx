'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface Stats {
  totalEmployees: number;
  totalPresent: number;
  totalLeaves: number;
  pendingLeaves: number;
  totalPayroll: number;
  totalAnnouncements: number;
}

export default function AnalyticsPage() {
  const [stats, setStats] = useState<Stats>({
    totalEmployees: 0, totalPresent: 0, totalLeaves: 0,
    pendingLeaves: 0, totalPayroll: 0, totalAnnouncements: 0
  });
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : '';

  useEffect(() => {
    if (!token) { router.push('/login'); return; }

    const headers = { Authorization: `Bearer ${token}` };

    Promise.all([
      fetch('http://localhost:5055/api/Employee', { headers }).then(r => r.json()),
      fetch('http://localhost:5055/api/Attendance/today', { headers }).then(r => r.json()),
      fetch('http://localhost:5055/api/Leave/all', { headers }).then(r => r.json()),
      fetch('http://localhost:5055/api/Payroll/all', { headers }).then(r => r.json()),
      fetch('http://localhost:5055/api/Announcement', { headers }).then(r => r.json()),
    ]).then(([employees, attendance, leaves, payrolls, announcements]) => {
      setStats({
        totalEmployees: employees.length,
        totalPresent: attendance.length,
        totalLeaves: leaves.length,
        pendingLeaves: leaves.filter((l: any) => l.status === 'Pending').length,
        totalPayroll: payrolls.reduce((sum: number, p: any) => sum + p.netSalary, 0),
        totalAnnouncements: announcements.length
      });
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const cards = [
    { label: 'Total Employees', value: stats.totalEmployees, color: 'bg-blue-500', icon: '👥' },
    { label: 'Present Today', value: stats.totalPresent, color: 'bg-green-500', icon: '✅' },
    { label: 'Total Leaves', value: stats.totalLeaves, color: 'bg-yellow-500', icon: '📅' },
    { label: 'Pending Leaves', value: stats.pendingLeaves, color: 'bg-red-500', icon: '⏳' },
    { label: 'Total Payroll', value: `₹${stats.totalPayroll.toLocaleString()}`, color: 'bg-purple-500', icon: '💰' },
    { label: 'Announcements', value: stats.totalAnnouncements, color: 'bg-indigo-500', icon: '📢' },
  ];

  if (loading) return (
    <div className="flex justify-center items-center h-screen">
      <p className="text-gray-500">Loading analytics...</p>
    </div>
  );

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold">Analytics Dashboard</h1>
        <button onClick={() => router.push('/dashboard/admin')} className="text-sm text-gray-500">← Back</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {cards.map(card => (
          <div key={card.label} className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm text-gray-500">{card.label}</p>
              <span className="text-2xl">{card.icon}</span>
            </div>
            <p className="text-3xl font-bold text-gray-800">{card.value}</p>
            <div className={`mt-3 h-1 rounded-full ${card.color} opacity-30`}></div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
          <h2 className="font-semibold mb-4">Quick Links</h2>
          <div className="space-y-2">
            {[
              { label: '👥 Manage Employees', path: '/dashboard/admin/employees' },
              { label: '📋 Attendance Records', path: '/dashboard/admin/attendance' },
              { label: '🏖️ Leave Requests', path: '/dashboard/admin/leave' },
              { label: '💰 Payroll', path: '/dashboard/admin/payroll' },
              { label: '📢 Announcements', path: '/dashboard/admin/announcements' },
            ].map(link => (
              <button key={link.path} onClick={() => router.push(link.path)}
                className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-50 text-sm text-gray-700 border border-gray-100 transition">
                {link.label}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
          <h2 className="font-semibold mb-4">Summary</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between py-2 border-b border-gray-50">
              <span className="text-gray-500">Attendance Rate Today</span>
              <span className="font-medium text-green-600">
                {stats.totalEmployees > 0
                  ? `${Math.round((stats.totalPresent / stats.totalEmployees) * 100)}%`
                  : '0%'}
              </span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-50">
              <span className="text-gray-500">Leave Approval Pending</span>
              <span className="font-medium text-yellow-600">{stats.pendingLeaves}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-50">
              <span className="text-gray-500">Total Payroll This Month</span>
              <span className="font-medium text-purple-600">₹{stats.totalPayroll.toLocaleString()}</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-gray-500">Active Announcements</span>
              <span className="font-medium text-indigo-600">{stats.totalAnnouncements}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}