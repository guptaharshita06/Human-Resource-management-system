'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface Attendance {
  id: number;
  date: string;
  checkIn: string | null;
  checkOut: string | null;
  status: string;
}

export default function EmployeeAttendancePage() {
  const [records, setRecords] = useState<Attendance[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const getEmployeeId = () => parseInt(localStorage.getItem('employeeId') || '1');
  const getToken = () => localStorage.getItem('token');

  const fetchRecords = () => {
    fetch(`http://localhost:5055/api/Attendance/employee/${getEmployeeId()}`, {
      headers: { Authorization: `Bearer ${getToken()}` }
    })
      .then(res => res.json())
      .then(data => setRecords(data));
  };

  useEffect(() => {
    const token = getToken();
    if (!token) { router.push('/login'); return; }
    fetchRecords();
  }, []);

  const handleCheckIn = async () => {
    setLoading(true); setMessage(''); setError('');
    try {
      const res = await fetch('http://localhost:5055/api/Attendance/checkin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getToken()}` },
        body: JSON.stringify({ employeeId: getEmployeeId() })
      });
      const data = await res.json();
      if (res.ok) { setMessage('✅ Check-in ho gaya!'); fetchRecords(); }
      else setError(data.message || 'Error');
    } catch { setError('Backend connect nahi ho raha'); }
    finally { setLoading(false); }
  };

  const handleCheckOut = async () => {
    setLoading(true); setMessage(''); setError('');
    try {
      const res = await fetch('http://localhost:5055/api/Attendance/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getToken()}` },
        body: JSON.stringify({ employeeId: getEmployeeId() })
      });
      const data = await res.json();
      if (res.ok) { setMessage('✅ Check-out ho gaya!'); fetchRecords(); }
      else setError(data.message || 'Error');
    } catch { setError('Backend connect nahi ho raha'); }
    finally { setLoading(false); }
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold">My Attendance</h1>
        <button onClick={() => router.push('/dashboard/employee')} className="text-sm text-gray-500 hover:text-gray-700">← Back</button>
      </div>

      {message && <div className="bg-green-50 text-green-600 p-3 rounded-lg mb-4 text-sm">{message}</div>}
      {error && <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-4 text-sm">{error}</div>}

      <div className="flex gap-4 mb-8">
        <button onClick={handleCheckIn} disabled={loading}
          className="bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 disabled:opacity-50">
          ✅ Check In
        </button>
        <button onClick={handleCheckOut} disabled={loading}
          className="bg-red-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-red-600 disabled:opacity-50">
          🚪 Check Out
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="text-left px-6 py-3 font-medium text-gray-600">Date</th>
              <th className="text-left px-6 py-3 font-medium text-gray-600">Check In</th>
              <th className="text-left px-6 py-3 font-medium text-gray-600">Check Out</th>
              <th className="text-left px-6 py-3 font-medium text-gray-600">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {records.length === 0 ? (
              <tr><td colSpan={4} className="text-center py-12 text-gray-400">Koi record nahi</td></tr>
            ) : (
              records.map(r => (
                <tr key={r.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">{new Date(r.date).toLocaleDateString('en-IN')}</td>
                  <td className="px-6 py-4 text-green-600">{r.checkIn ? r.checkIn.substring(0, 5) : '--'}</td>
                  <td className="px-6 py-4 text-red-500">{r.checkOut ? r.checkOut.substring(0, 5) : '--'}</td>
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