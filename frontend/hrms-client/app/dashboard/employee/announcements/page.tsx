'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface Announcement {
  id: number;
  title: string;
  content: string;
  category: string;
  createdBy: string;
  createdAt: string;
}

export default function EmployeeAnnouncementsPage() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const router = useRouter();
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : '';

  useEffect(() => {
    if (!token) { router.push('/login'); return; }
    fetch('http://localhost:5055/api/Announcement', {
      headers: { Authorization: `Bearer ${token}` }
    }).then(r => r.json()).then(setAnnouncements);
  }, []);

  const categoryColor = (c: string) =>
    c === 'Event' ? 'bg-blue-100 text-blue-700' :
    c === 'Policy' ? 'bg-purple-100 text-purple-700' :
    'bg-gray-100 text-gray-600';

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold">Announcements</h1>
        <button onClick={() => router.push('/dashboard/employee')} className="text-sm text-gray-500">← Back</button>
      </div>
      <div className="space-y-4">
        {announcements.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-12 text-center text-gray-400">Koi announcement nahi</div>
        ) : announcements.map(a => (
          <div key={a.id} className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center gap-3 mb-2">
              <h3 className="font-semibold text-gray-800">{a.title}</h3>
              <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${categoryColor(a.category)}`}>{a.category}</span>
            </div>
            <p className="text-gray-600 text-sm mb-2">{a.content}</p>
            <p className="text-xs text-gray-400">By {a.createdBy} • {new Date(a.createdAt).toLocaleDateString('en-IN')}</p>
          </div>
        ))}
      </div>
    </div>
  );
}