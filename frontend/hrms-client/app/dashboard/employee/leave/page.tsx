'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface Leave {
  id: number;
  leaveType: string;
  fromDate: string;
  toDate: string;
  reason: string;
  status: string;
  managerComment: string | null;
}

export default function EmployeeLeavePage() {
  const [leaves, setLeaves] = useState<Leave[]>([]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    leaveType: 'Casual', fromDate: '', toDate: '', reason: ''
  });
  const router = useRouter();

  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : '';
  const employeeId = typeof window !== 'undefined' ? parseInt(localStorage.getItem('employeeId') || '1') : 1;

  const fetchLeaves = () => {
    fetch(`http://localhost:5055/api/Leave/employee/${employeeId}`, {
      headers: { Authorization: `Bearer ${token}` }
    }).then(r => r.json()).then(setLeaves);
  };

  useEffect(() => {
    if (!token) { router.push('/login'); return; }
    fetchLeaves();
  }, []);

  const handleSubmit = async () => {
    if (!form.fromDate || !form.toDate || !form.reason) {
      setError('Sab fields fill karo'); return;
    }
    setLoading(true); setError(''); setMessage('');
    try {
      const res = await fetch('http://localhost:5055/api/Leave/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ ...form, employeeId,
          fromDate: new Date(form.fromDate).toISOString(),
          toDate: new Date(form.toDate).toISOString()
        })
      });
      if (res.ok) {
        setMessage('✅ Leave apply ho gaya!');
        setForm({ leaveType: 'Casual', fromDate: '', toDate: '', reason: '' });
        fetchLeaves();
      } else {
        const d = await res.json();
        setError(d.message || 'Error');
      }
    } catch { setError('Backend connect nahi ho raha'); }
    finally { setLoading(false); }
  };

  const statusColor = (s: string) =>
    s === 'Approved' ? 'bg-green-100 text-green-700' :
    s === 'Rejected' ? 'bg-red-100 text-red-600' :
    'bg-yellow-100 text-yellow-700';

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold">Leave Management</h1>
        <button onClick={() => router.push('/dashboard/employee')} className="text-sm text-gray-500">← Back</button>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 mb-8">
        <h2 className="font-medium mb-4">Apply for Leave</h2>
        {message && <div className="bg-green-50 text-green-600 p-3 rounded-lg mb-3 text-sm">{message}</div>}
        {error && <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-3 text-sm">{error}</div>}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm text-gray-600 mb-1 block">Leave Type</label>
            <select value={form.leaveType} onChange={e => setForm({...form, leaveType: e.target.value})}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 bg-white focus:outline-none focus:border-blue-400">
              <option>Casual</option>
              <option>Sick</option>
              <option>Earned</option>
            </select>
          </div>
          <div>
            <label className="text-sm text-gray-600 mb-1 block">Reason</label>
            <input value={form.reason} onChange={e => setForm({...form, reason: e.target.value})}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 bg-white focus:outline-none focus:border-blue-400"
              placeholder="Leave ka reason likho" />
          </div>
          <div>
            <label className="text-sm text-gray-600 mb-1 block">From Date</label>
            <input type="date" value={form.fromDate} onChange={e => setForm({...form, fromDate: e.target.value})}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 bg-white focus:outline-none focus:border-blue-400" />
          </div>
          <div>
            <label className="text-sm text-gray-600 mb-1 block">To Date</label>
            <input type="date" value={form.toDate} onChange={e => setForm({...form, toDate: e.target.value})}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 bg-white focus:outline-none focus:border-blue-400" />
          </div>
        </div>
        <button onClick={handleSubmit} disabled={loading}
          className="mt-4 bg-blue-600 text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-50">
          {loading ? 'Applying...' : 'Apply Leave'}
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="text-left px-6 py-3 font-medium text-gray-600">Type</th>
              <th className="text-left px-6 py-3 font-medium text-gray-600">From</th>
              <th className="text-left px-6 py-3 font-medium text-gray-600">To</th>
              <th className="text-left px-6 py-3 font-medium text-gray-600">Reason</th>
              <th className="text-left px-6 py-3 font-medium text-gray-600">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {leaves.length === 0 ? (
              <tr><td colSpan={5} className="text-center py-12 text-gray-400">Koi leave nahi hai</td></tr>
            ) : leaves.map(l => (
              <tr key={l.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">{l.leaveType}</td>
                <td className="px-6 py-4 text-gray-600">{new Date(l.fromDate).toLocaleDateString('en-IN')}</td>
                <td className="px-6 py-4 text-gray-600">{new Date(l.toDate).toLocaleDateString('en-IN')}</td>
                <td className="px-6 py-4 text-gray-600">{l.reason}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColor(l.status)}`}>{l.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}