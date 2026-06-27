'use client';
import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const getReply = (input: string): string => {
  const msg = input.toLowerCase();

  if (msg.includes('leave balance') || msg.includes('kitni leave'))
    return '📅 Aapki leave balance:\n• Casual Leave: 12 days/year\n• Sick Leave: 10 days/year\n• Earned Leave: 15 days/year\nLeave apply karne ke liye Leave section mein jaao.';

  if (msg.includes('salary') || msg.includes('payroll') || msg.includes('paisa'))
    return '💰 Salary har mahine ke aakhri working day ko account mein transfer hoti hai. Payslip dekhne ke liye Payroll section mein jaao.';

  if (msg.includes('attendance') || msg.includes('check in') || msg.includes('checkin'))
    return '✅ Office timing 9 AM se 6 PM hai. Check-in aur Check-out ke liye Attendance section mein jaao. Late aane pe manager ko inform karo.';

  if (msg.includes('sick leave') || msg.includes('bimar'))
    return '🏥 Sick leave ke liye:\n1. Leave section mein jaao\n2. Leave Type mein "Sick" select karo\n3. Doctor certificate 3 din se zyada leave pe zaroori hai.';

  if (msg.includes('casual leave'))
    return '🌴 Casual Leave:\n• Saal mein 12 din milte hain\n• 1 din pehle apply karna hoga\n• Manager approval zaroori hai.';

  if (msg.includes('work from home') || msg.includes('wfh'))
    return '🏠 Work from Home policy:\n• Hafte mein 2 din WFH allowed hai\n• Manager se prior approval lena hoga\n• Office hours same rahenge (9 AM - 6 PM).';

  if (msg.includes('document') || msg.includes('certificate'))
    return '📄 Documents ke liye HR se contact karo:\n• Salary Certificate\n• Experience Letter\n• Offer Letter copy\nHR email: hr@company.com';

  if (msg.includes('holiday') || msg.includes('chutti'))
    return '🎉 2025 ke main holidays:\n• Republic Day: 26 Jan\n• Holi: 14 Mar\n• Independence Day: 15 Aug\n• Diwali: 20 Oct\n• Christmas: 25 Dec\nFull list Announcements section mein hai.';

  if (msg.includes('appraisal') || msg.includes('increment') || msg.includes('hike'))
    return '📈 Performance appraisal saal mein ek baar hota hai (March-April). Manager ke saath goals set karo aur regular feedback lo.';

  if (msg.includes('resignation') || msg.includes('notice period'))
    return '📝 Notice Period policy:\n• Junior level: 30 days\n• Senior level: 60 days\n• Resignation letter HR ko email karo\nHR email: hr@company.com';

  if (msg.includes('pf') || msg.includes('provident fund'))
    return '🏦 PF (Provident Fund):\n• Basic salary ka 12% employee contribute karta hai\n• Company bhi 12% contribute karti hai\n• PF slip Payroll section mein milegi.';

  if (msg.includes('hello') || msg.includes('hi') || msg.includes('namaste') || msg.includes('hii'))
    return '👋 Namaste! Main aapka HR Copilot hoon. Aap mujhse poochh sakte ho:\n• Leave balance\n• Salary/Payroll\n• Attendance rules\n• Work from home policy\n• Holiday list\n• Aur bahut kuch!';

  if (msg.includes('thank') || msg.includes('shukriya') || msg.includes('dhanyawad'))
    return '😊 Aapka swagat hai! Koi aur sawaal ho toh zaroor poochho.';

  return '🤔 Mujhe samajh nahi aaya. Aap yeh topics ke baare mein poochh sakte ho:\n• Leave policy\n• Salary/Payroll\n• Attendance\n• Work from home\n• Holidays\n• Documents\n• PF\n• Notice period';
};

export default function CopilotPage() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: '👋 Namaste! Main aapka HR Copilot hoon. Leave, attendance, payroll ya koi bhi HR sawaal poochho!' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : '';

  useEffect(() => {
    if (!token) { router.push('/login'); return; }
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const userMsg: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);
    setTimeout(() => {
      const reply = getReply(input);
      setMessages(prev => [...prev, { role: 'assistant', content: reply }]);
      setLoading(false);
    }, 600);
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  const suggestions = ['Leave balance kya hai?', 'Salary kab milegi?', 'WFH policy?', 'Holiday list?'];

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      <div className="bg-white shadow px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold">AI</div>
          <div>
            <h1 className="font-semibold text-gray-800">HR Copilot</h1>
            <p className="text-xs text-green-500">Online</p>
          </div>
        </div>
        <button onClick={() => router.push('/dashboard/employee')} className="text-sm text-gray-500">← Back</button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xs md:max-w-md px-4 py-3 rounded-2xl text-sm whitespace-pre-line ${
              msg.role === 'user'
                ? 'bg-blue-600 text-white rounded-br-sm'
                : 'bg-white text-gray-800 shadow-sm border border-gray-100 rounded-bl-sm'
            }`}>
              {msg.content}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white px-4 py-3 rounded-2xl rounded-bl-sm shadow-sm border border-gray-100">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="bg-white border-t border-gray-100 p-4">
        <div className="flex gap-2 mb-3 flex-wrap">
          {suggestions.map(s => (
            <button key={s} onClick={() => setInput(s)}
              className="text-xs bg-gray-100 text-gray-600 px-3 py-1.5 rounded-full hover:bg-blue-50 hover:text-blue-600 transition">
              {s}
            </button>
          ))}
        </div>
        <div className="flex gap-3">
          <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={handleKey}
            placeholder="Koi bhi HR sawaal poochho..."
            className="flex-1 border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-900 bg-white focus:outline-none focus:border-blue-400" />
          <button onClick={sendMessage} disabled={loading || !input.trim()}
            className="bg-blue-600 text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-blue-700 disabled:opacity-50">
            Send
          </button>
        </div>
      </div>
    </div>
  );
}