'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

type ClassItem = {
  id?: string;
  time: string;
  course: string;
  note?: string | null;
  location?: string | null;
  order: number;
};

type DayItem = {
  id?: string;
  name: string;
  order: number;
  icon?: string | null;
  classes: ClassItem[];
};

export default function AdminClient({
  isLoggedIn: initialLoggedIn,
  username,
}: {
  isLoggedIn: boolean;
  username: string | null;
}) {
  const router = useRouter();
  const [loggedIn, setLoggedIn] = useState(initialLoggedIn);
  const [loginForm, setLoginForm] = useState({ username: 'admin', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [days, setDays] = useState<DayItem[]>([]);
  const [status, setStatus] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (loggedIn) {
      fetchTimetable();
    }
  }, [loggedIn]);

  async function fetchTimetable() {
    try {
      const res = await fetch('/api/timetable');
      if (res.ok) {
        const data = await res.json();
        setDays(data);
      }
    } catch (e) {
      console.error(e);
    }
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginForm),
      });
      const data = await res.json();
      if (res.ok) {
        setLoggedIn(true);
        router.refresh();
      } else {
        setError(data.error || 'Login failed');
      }
    } catch {
      setError('Network error');
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    setLoggedIn(false);
    setDays([]);
    router.refresh();
  }

  async function handleSave() {
    setSaving(true);
    setStatus('');
    try {
      const res = await fetch('/api/timetable', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(days),
      });
      if (res.ok) {
        const updated = await res.json();
        setDays(updated);
        setStatus('✅ Timetable saved successfully! Everyone will see the update.');
      } else {
        const data = await res.json();
        setStatus('❌ ' + (data.error || 'Save failed'));
      }
    } catch {
      setStatus('❌ Network error');
    } finally {
      setSaving(false);
      setTimeout(() => setStatus(''), 5000);
    }
  }

  function updateDay(idx: number, field: string, value: any) {
    const next = [...days];
    (next[idx] as any)[field] = value;
    setDays(next);
  }

  function updateClass(dayIdx: number, clsIdx: number, field: string, value: any) {
    const next = [...days];
    (next[dayIdx].classes[clsIdx] as any)[field] = value;
    setDays(next);
  }

  function addClass(dayIdx: number) {
    const next = [...days];
    next[dayIdx].classes.push({
      time: '',
      course: '',
      note: '',
      location: '',
      order: next[dayIdx].classes.length,
    });
    setDays(next);
  }

  function removeClass(dayIdx: number, clsIdx: number) {
    const next = [...days];
    next[dayIdx].classes.splice(clsIdx, 1);
    setDays(next);
  }

  if (!loggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
          <h1 className="text-2xl font-bold text-oou-dark mb-2">Admin Login</h1>
          <p className="text-gray-600 text-sm mb-6">OOU CYS Timetable Manager</p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
              <input
                type="text"
                value={loginForm.username}
                onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-oou-accent"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input
                type="password"
                value={loginForm.password}
                onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-oou-accent"
                required
              />
            </div>
            {error && <p className="text-red-500 text-sm">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-oou-purple text-white font-semibold py-3 rounded-lg hover:bg-oou-dark transition disabled:opacity-60"
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          <p className="text-xs text-gray-400 mt-6 text-center">
            Default: <code className="bg-gray-100 px-1 rounded">admin</code> / <code className="bg-gray-100 px-1 rounded">ooucys2026</code>
          </p>

          <div className="mt-4 text-center">
            <Link href="/" className="text-sm text-oou-purple hover:underline">
              ← Back to Timetable
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-oou-dark text-white py-4 px-4 shadow">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-xl font-bold">OOU CYS Admin</h1>
            <p className="text-sm opacity-80">Logged in as {username}</p>
          </div>
          <div className="flex gap-3">
            <Link href="/" className="text-sm underline opacity-90 hover:opacity-100">
              View Site
            </Link>
            <button onClick={handleLogout} className="text-sm bg-white/20 px-3 py-1 rounded hover:bg-white/30">
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        <div className="flex flex-wrap gap-3 mb-6">
          <button
            onClick={handleSave}
            disabled={saving}
            className="bg-green-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-green-700 transition disabled:opacity-60"
          >
            {saving ? 'Saving...' : '💾 Save to Database'}
          </button>
          <button
            onClick={fetchTimetable}
            className="bg-gray-200 text-gray-800 px-5 py-2.5 rounded-lg font-medium hover:bg-gray-300 transition"
          >
            ↻ Reload
          </button>
        </div>

        {status && (
          <div className="mb-4 px-4 py-3 rounded-lg bg-green-50 text-green-800 text-sm font-medium">
            {status}
          </div>
        )}

        <div className="space-y-6">
          {days.map((day, dayIdx) => (
            <div key={day.id || dayIdx} className="bg-white rounded-xl shadow-md overflow-hidden">
              <div className="bg-oou-purple text-white px-5 py-3 flex justify-between items-center gap-4">
                <input
                  type="text"
                  value={day.name}
                  onChange={(e) => updateDay(dayIdx, 'name', e.target.value)}
                  className="bg-transparent border-b border-white/40 font-bold text-lg w-40 focus:outline-none"
                />
                <button
                  onClick={() => addClass(dayIdx)}
                  className="text-sm bg-white/20 px-3 py-1 rounded hover:bg-white/30"
                >
                  + Add Class
                </button>
              </div>

              <div className="p-5 space-y-4">
                {day.classes.map((cls, clsIdx) => (
                  <div key={cls.id || clsIdx} className="border border-gray-200 rounded-lg p-4 relative">
                    <button
                      onClick={() => removeClass(dayIdx, clsIdx)}
                      className="absolute top-2 right-2 text-red-500 hover:text-red-700 text-sm"
                    >
                      ✕
                    </button>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs text-gray-500">Time</label>
                        <input
                          type="text"
                          value={cls.time}
                          onChange={(e) => updateClass(dayIdx, clsIdx, 'time', e.target.value)}
                          className="w-full border rounded px-3 py-2 text-sm"
                          placeholder="e.g. 8:00 AM – 10:00 AM"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-gray-500">Course Code</label>
                        <input
                          type="text"
                          value={cls.course}
                          onChange={(e) => updateClass(dayIdx, clsIdx, 'course', e.target.value)}
                          className="w-full border rounded px-3 py-2 text-sm font-semibold"
                          placeholder="e.g. COS101"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-gray-500">Note (Virtual, etc.)</label>
                        <input
                          type="text"
                          value={cls.note || ''}
                          onChange={(e) => updateClass(dayIdx, clsIdx, 'note', e.target.value)}
                          className="w-full border rounded px-3 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-gray-500">Location</label>
                        <input
                          type="text"
                          value={cls.location || ''}
                          onChange={(e) => updateClass(dayIdx, clsIdx, 'location', e.target.value)}
                          className="w-full border rounded px-3 py-2 text-sm"
                          placeholder="Computer Lab, Senate Chamber..."
                        />
                      </div>
                    </div>
                  </div>
                ))}
                {day.classes.length === 0 && (
                  <p className="text-gray-400 text-sm italic">No classes. Click "+ Add Class".</p>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg text-sm text-blue-800">
          <strong>Tip:</strong> Changes are saved to the real database. All students will see the updated timetable after you click Save.
        </div>
      </main>
    </div>
  );
}