'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface Payroll {
  id: number;
  month: string;
  basicSalary: number;
  hra: number;
  allowances: number;
  deductions: number;
  netSalary: number;
  status: string;
}

export default function EmployeePayrollPage() {
  const [payrolls, setPayrolls] = useState<Payroll[]>([]);
  const router = useRouter();
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : '';
  const employeeId = typeof window !== 'undefined' ? parseInt(localStorage.getItem('employeeId') || '1') : 1;

  useEffect(() => {
    if (!token) { router.push('/login'); return; }
    fetch(`http://localhost:5055/api/Payroll/employee/${employeeId}`, {
      headers: { Authorization: `Bearer ${token}` }
    }).then(r => r.json()).then(setPayrolls);
  }, []);

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold">My Payslips</h1>
        <button onClick={() => router.push('/dashboard/employee')} className="text-sm text-gray-500">← Back</button>
      </div>
      <div className="grid grid-cols-1 gap-4">
        {payrolls.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-12 text-center text-gray-400">
            Koi payslip nahi hai
          </div>
        ) : payrolls.map(p => (
          <div key={p.id} className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-semibold text-lg">{p.month}</h2>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${p.status === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                {p.status}
              </span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-gray-500 mb-1">Basic Salary</p>
                <p className="font-semibold text-gray-800">₹{p.basicSalary}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-gray-500 mb-1">HRA</p>
                <p className="font-semibold text-gray-800">₹{p.hra}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-gray-500 mb-1">Allowances</p>
                <p className="font-semibold text-gray-800">₹{p.allowances}</p>
              </div>
              <div className="bg-red-50 rounded-lg p-3">
                <p className="text-red-400 mb-1">Deductions</p>
                <p className="font-semibold text-red-600">- ₹{p.deductions}</p>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center">
              <p className="text-gray-500 text-sm">Net Salary</p>
              <p className="text-2xl font-bold text-green-600">₹{p.netSalary}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}