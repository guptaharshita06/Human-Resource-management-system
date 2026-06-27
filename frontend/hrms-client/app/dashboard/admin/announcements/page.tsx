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

export default function AdminAnnouncementsPage() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ title: '', content: '', category: 'General', createdBy: 'Admin' });
  const router = useRouter();
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : '';

  const fetchAll = () => {
    fetch('http://localhost:5055/api/Announcement', {
      headers: { Authorization: `Bearer ${token}` }
    }).then(r => r.json()).then(setAnnouncements);
  };

  useEffect(() => {
    if (!token) { router.push('/login'); return; }
    fetchAll();
  }, []);

  const handleCreate = async () => {
    if (!form.title || !form.content) { setError('Title aur content zaroori hai'); return; }
    setLoading(true); setError(''); setMessage('');
    try {
      const res = await fetch('http://localhost:5055/api/Announcement', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(form)
      });
      if (res.ok) {
        setMessage('✅ Announcement create ho gaya!');
        setForm({ title: '', content: '', category: 'General', createdBy: 'Admin' });
        fetchAll();
      } else setError('Error aaya');
    } catch { setError('Backend connect nahi ho raha'); }
    finally { setLoading(false); }
  };

  const handleDelete = async (id: number) => {
    await fetch(`http://localhost:5055/api/Announcement/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` }
    });
    setMessage('🗑️ Deleted!');
    fetchAll();
  };

  const categoryColor = (c: string) =>
    c === 'Event' ? 'bg-blue-100 text-blue-700' :
    c === 'Policy' ? 'bg-purple-100 text-purple-700' :
    'bg-gray-100 text-gray-600';

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold">Announcements</h1>
        <button onClick={() => router.push('/dashboard/admin')} className="text-sm text-gray-500">← Back</button>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 mb-8">
        <h2 className="font-medium mb-4">New Announcement</h2>
        {message && <div className="bg-green-50 text-green-600 p-3 rounded-lg mb-3 text-sm">{message}</div>}
        {error && <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-3 text-sm">{error}</div>}
        <div className="space-y-3">
          <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })}
            placeholder="Title" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 bg-white focus:outline-none focus:border-blue-400" />
          <textarea value={form.content} onChange={e => setForm({ ...form, content: e.target.value })}
            placeholder="Content likho..." rows={3}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 bg-white focus:outline-none focus:border-blue-400" />
          <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 bg-white focus:outline-none focus:border-blue-400">
            <option>General</option>
            <option>Event</option>
            <option>Policy</option>
          </select>
          <button onClick={handleCreate} disabled={loading}
            className="bg-blue-600 text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-50">
            {loading ? 'Posting...' : 'Post Announcement'}
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {announcements.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-12 text-center text-gray-400">Koi announcement nahi</div>
        ) : announcements.map(a => (
          <div key={a.id} className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-semibold text-gray-800">{a.title}</h3>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${categoryColor(a.category)}`}>{a.category}</span>
                </div>
                <p className="text-gray-600 text-sm mb-2">{a.content}</p>
                <p className="text-xs text-gray-400">By {a.createdBy} • {new Date(a.createdAt).toLocaleDateString('en-IN')}</p>
              </div>
              <button onClick={() => handleDelete(a.id)} className="text-red-400 hover:text-red-600 text-sm ml-4">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}