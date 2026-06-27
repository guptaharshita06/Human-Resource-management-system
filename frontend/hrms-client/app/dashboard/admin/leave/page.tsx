'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface Leave {
  id: number;
  employeeName: string;
  leaveType: string;
  fromDate: string;
  toDate: string;
  reason: string;
  status: string;
}

export default function AdminLeavePage() {
  const [leaves, setLeaves] = useState<Leave[]>([]);
  const [message, setMessage] = useState('');
  const router = useRouter();
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : '';

  const fetchLeaves = () => {
    fetch('http://localhost:5055/api/Leave/all', {
      headers: { Authorization: `Bearer ${token}` }
    }).then(r => r.json()).then(setLeaves);
  };

  useEffect(() => {
    if (!token) { router.push('/login'); return; }
    fetchLeaves();
  }, []);

  const updateStatus = async (id: number, status: string) => {
    const res = await fetch(`http://localhost:5055/api/Leave/${id}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ status, managerComment: `${status} by Admin` })
    });
    if (res.ok) { setMessage(`✅ Leave ${status}!`); fetchLeaves(); }
  };

  const statusColor = (s: string) =>
    s === 'Approved' ? 'bg-green-100 text-green-700' :
    s === 'Rejected' ? 'bg-red-100 text-red-600' :
    'bg-yellow-100 text-yellow-700';

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold">Leave Requests</h1>
        <button onClick={() => router.push('/dashboard/admin')} className="text-sm text-gray-500">← Back</button>
      </div>
      {message && <div className="bg-green-50 text-green-600 p-3 rounded-lg mb-4 text-sm">{message}</div>}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="text-left px-6 py-3 font-medium text-gray-600">Employee</th>
              <th className="text-left px-6 py-3 font-medium text-gray-600">Type</th>
              <th className="text-left px-6 py-3 font-medium text-gray-600">From</th>
              <th className="text-left px-6 py-3 font-medium text-gray-600">To</th>
              <th className="text-left px-6 py-3 font-medium text-gray-600">Reason</th>
              <th className="text-left px-6 py-3 font-medium text-gray-600">Status</th>
              <th className="text-left px-6 py-3 font-medium text-gray-600">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {leaves.length === 0 ? (
              <tr><td colSpan={7} className="text-center py-12 text-gray-400">Koi leave request nahi</td></tr>
            ) : leaves.map(l => (
              <tr key={l.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium">{l.employeeName}</td>
                <td className="px-6 py-4">{l.leaveType}</td>
                <td className="px-6 py-4 text-gray-600">{new Date(l.fromDate).toLocaleDateString('en-IN')}</td>
                <td className="px-6 py-4 text-gray-600">{new Date(l.toDate).toLocaleDateString('en-IN')}</td>
                <td className="px-6 py-4 text-gray-600">{l.reason}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColor(l.status)}`}>{l.status}</span>
                </td>
                <td className="px-6 py-4">
                  {l.status === 'Pending' && (
                    <div className="flex gap-2">
                      <button onClick={() => updateStatus(l.id, 'Approved')}
                        className="bg-green-500 text-white px-3 py-1 rounded text-xs hover:bg-green-600">Approve</button>
                      <button onClick={() => updateStatus(l.id, 'Rejected')}
                        className="bg-red-500 text-white px-3 py-1 rounded text-xs hover:bg-red-600">Reject</button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}