'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface Attendance {
  id: number;
  employeeId: number;
  employeeName: string;
  date: string;
  checkIn: string | null;
  checkOut: string | null;
  status: string;
}

export default function AttendancePage() {
  const [records, setRecords] = useState<Attendance[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) { router.push('/login'); return; }
    fetch('http://localhost:5055/api/Attendance/all', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => { setRecords(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const formatTime = (time: string | null) => {
    if (!time) return '--';
    return time.substring(0, 5);
  };

  if (loading) return <div className="flex justify-center items-center h-screen"><p className="text-gray-500">Loading...</p></div>;

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold">Attendance</h1>
        <button onClick={() => router.push('/dashboard/admin')} className="text-sm text-gray-500 hover:text-gray-700">← Back</button>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="text-left px-6 py-3 font-medium text-gray-600">Employee</th>
              <th className="text-left px-6 py-3 font-medium text-gray-600">Date</th>
              <th className="text-left px-6 py-3 font-medium text-gray-600">Check In</th>
              <th className="text-left px-6 py-3 font-medium text-gray-600">Check Out</th>
              <th className="text-left px-6 py-3 font-medium text-gray-600">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {records.length === 0 ? (
              <tr><td colSpan={5} className="text-center py-12 text-gray-400">Koi attendance record nahi hai.</td></tr>
            ) : (
              records.map(r => (
                <tr key={r.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium">{r.employeeName}</td>
                  <td className="px-6 py-4 text-gray-600">{new Date(r.date).toLocaleDateString('en-IN')}</td>
                  <td className="px-6 py-4 text-green-600">{formatTime(r.checkIn)}</td>
                  <td className="px-6 py-4 text-red-500">{formatTime(r.checkOut)}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${r.status === 'Present' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>
                      {r.status}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}