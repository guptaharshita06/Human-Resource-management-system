'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface Payroll {
  id: number;
  employeeName: string;
  month: string;
  basicSalary: number;
  hra: number;
  allowances: number;
  deductions: number;
  netSalary: number;
  status: string;
}

export default function AdminPayrollPage() {
  const [payrolls, setPayrolls] = useState<Payroll[]>([]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    employeeId: '', month: '', basicSalary: '',
    hra: '', allowances: '', deductions: ''
  });
  const router = useRouter();
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : '';

  const fetchPayrolls = () => {
    fetch('http://localhost:5055/api/Payroll/all', {
      headers: { Authorization: `Bearer ${token}` }
    }).then(r => r.json()).then(setPayrolls);
  };

  useEffect(() => {
    if (!token) { router.push('/login'); return; }
    fetchPayrolls();
  }, []);

  const handleCreate = async () => {
    if (!form.employeeId || !form.month || !form.basicSalary) {
      setError('EmployeeId, Month aur Basic Salary zaroori hai'); return;
    }
    setLoading(true); setError(''); setMessage('');
    try {
      const res = await fetch('http://localhost:5055/api/Payroll', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          employeeId: parseInt(form.employeeId),
          month: form.month,
          basicSalary: parseFloat(form.basicSalary),
          hra: parseFloat(form.hra || '0'),
          allowances: parseFloat(form.allowances || '0'),
          deductions: parseFloat(form.deductions || '0')
        })
      });
      if (res.ok) {
        setMessage('✅ Payroll create ho gaya!');
        setForm({ employeeId: '', month: '', basicSalary: '', hra: '', allowances: '', deductions: '' });
        fetchPayrolls();
      } else {
        const d = await res.json();
        setError(d.message || 'Error');
      }
    } catch { setError('Backend connect nahi ho raha'); }
    finally { setLoading(false); }
  };

  const markPaid = async (id: number) => {
    const res = await fetch(`http://localhost:5055/api/Payroll/${id}/paid`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` }
    });
    if (res.ok) { setMessage('✅ Payroll paid mark ho gaya!'); fetchPayrolls(); }
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold">Payroll Management</h1>
        <button onClick={() => router.push('/dashboard/admin')} className="text-sm text-gray-500">← Back</button>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 mb-8">
        <h2 className="font-medium mb-4">Create Payroll</h2>
        {message && <div className="bg-green-50 text-green-600 p-3 rounded-lg mb-3 text-sm">{message}</div>}
        {error && <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-3 text-sm">{error}</div>}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {[
            { label: 'Employee ID', key: 'employeeId', placeholder: '1' },
            { label: 'Month', key: 'month', placeholder: 'June 2025' },
            { label: 'Basic Salary', key: 'basicSalary', placeholder: '50000' },
            { label: 'HRA', key: 'hra', placeholder: '10000' },
            { label: 'Allowances', key: 'allowances', placeholder: '5000' },
            { label: 'Deductions', key: 'deductions', placeholder: '2000' },
          ].map(f => (
            <div key={f.key}>
              <label className="text-sm text-gray-600 mb-1 block">{f.label}</label>
              <input
                value={form[f.key as keyof typeof form]}
                onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                placeholder={f.placeholder}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 bg-white focus:outline-none focus:border-blue-400"
              />
            </div>
          ))}
        </div>
        <button onClick={handleCreate} disabled={loading}
          className="mt-4 bg-blue-600 text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-50">
          {loading ? 'Creating...' : 'Create Payroll'}
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              {['Employee', 'Month', 'Basic', 'HRA', 'Allowances', 'Deductions', 'Net Salary', 'Status', 'Action'].map(h => (
                <th key={h} className="text-left px-4 py-3 font-medium text-gray-600">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {payrolls.length === 0 ? (
              <tr><td colSpan={9} className="text-center py-12 text-gray-400">Koi payroll nahi hai</td></tr>
            ) : payrolls.map(p => (
              <tr key={p.id} className="hover:bg-gray-50">
                <td className="px-4 py-4 font-medium">{p.employeeName}</td>
                <td className="px-4 py-4 text-gray-600">{p.month}</td>
                <td className="px-4 py-4 text-gray-600">₹{p.basicSalary}</td>
                <td className="px-4 py-4 text-gray-600">₹{p.hra}</td>
                <td className="px-4 py-4 text-gray-600">₹{p.allowances}</td>
                <td className="px-4 py-4 text-red-500">₹{p.deductions}</td>
                <td className="px-4 py-4 font-medium text-green-600">₹{p.netSalary}</td>
                <td className="px-4 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${p.status === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    {p.status}
                  </span>
                </td>
                <td className="px-4 py-4">
                  {p.status === 'Pending' && (
                    <button onClick={() => markPaid(p.id)}
                      className="bg-green-500 text-white px-3 py-1 rounded text-xs hover:bg-green-600">
                      Mark Paid
                    </button>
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