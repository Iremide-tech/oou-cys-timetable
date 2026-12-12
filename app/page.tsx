import Link from 'next/link';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';
export const maxDuration = 15; // seconds

async function getTimetable() {
  try {
    // Fail fast if DB is sleeping or unreachable (common on Neon free tier)
    const timeout = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error('Database connection timeout')), 8000)
    );

    const query = prisma.day.findMany({
      include: {
        classes: {
          orderBy: { order: 'asc' },
        },
      },
      orderBy: { order: 'asc' },
    });

    const days = await Promise.race([query, timeout]);
    return days;
  } catch (error) {
    console.error('Failed to fetch timetable:', error);
    return [];
  }
}

export default async function HomePage() {
  const days = await getTimetable();

  return (
    <>
      {/* Header */}
      <header className="bg-gradient-to-r from-oou-dark to-oou-purple text-white shadow-lg">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center border-2 border-white/40">
                <span className="text-2xl font-bold">OOU</span>
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
                  OLABISI ONABANJO<br className="md:hidden" /> UNIVERSITY (OOU)
                </h1>
                <p className="text-oou-yellow font-semibold text-lg mt-1">
                  100-Level Cyber Security Timetable
                </p>
              </div>
            </div>
            <div className="text-center md:text-right">
              <p className="text-xl font-bold italic text-oou-yellow">Study Smart, Aim High!</p>
              <p className="text-sm opacity-90 mt-1">OOU CYS • Learn • Build • Secure</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-oou-dark">Weekly Schedule</h2>
          <p className="text-gray-600 mt-2">Academic Session Timetable for Cyber Security Students</p>
        </div>

        {days.length === 0 ? (
          <div className="text-center py-16 bg-white/60 rounded-2xl">
            <p className="text-gray-600 text-lg">Timetable not loaded yet.</p>
            <p className="text-sm text-gray-500 mt-2">
              Database may still be waking up (Neon free tier) or not seeded yet.
              <br />
              Wait 10–20 seconds and refresh, or check that you seeded the database.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {days.map((day) => (
              <div
                key={day.id}
                className="day-card bg-white rounded-2xl shadow-md overflow-hidden border border-purple-100"
              >
                <div className="bg-gradient-to-r from-oou-purple to-oou-accent px-5 py-3 flex items-center gap-2">
                  <span className="text-xl">{day.icon || '📅'}</span>
                  <h3 className="text-white font-bold text-lg tracking-wide">{day.name}</h3>
                </div>
                <div className="p-5">
                  {day.classes.length === 0 ? (
                    <p className="text-gray-500 italic">No classes scheduled</p>
                  ) : (
                    day.classes.map((cls) => (
                      <div
                        key={cls.id}
                        className="flex gap-3 items-start py-2 border-b border-purple-100 last:border-0"
                      >
                        <div className="w-2 h-2 mt-2 rounded-full bg-oou-accent flex-shrink-0" />
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-500">{cls.time}</p>
                          <p className="font-semibold text-oou-dark text-lg">
                            {cls.course}
                            {cls.note && (
                              <span className="ml-2 text-xs px-2 py-0.5 rounded-full bg-violet-100 text-violet-800 font-medium">
                                {cls.note}
                              </span>
                            )}
                          </p>
                          {cls.location && (
                            <p className="text-sm text-gray-500 mt-0.5">📍 {cls.location}</p>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-10 text-center">
          <Link
            href="/admin"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-oou-purple text-white rounded-full font-medium hover:bg-oou-dark transition shadow-md"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10 2a5 5 0 00-5 5v2a2 2 0 00-2 2v5a2 2 0 002 2h10a2 2 0 002-2v-5a2 2 0 00-2-2H7V7a3 3 0 015.905-.75 1 1 0 001.937-.5A5.002 5.002 0 0010 2z" />
            </svg>
            Admin Panel
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 bg-gradient-to-r from-oou-dark to-oou-purple text-white py-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="flex justify-center items-center gap-2 mb-3">
            <span className="text-2xl">🎓</span>
            <p className="text-xl font-bold">ACR Funke Cares</p>
            <span className="text-2xl">💜</span>
          </div>
          <p className="text-sm opacity-90">Olabisi Onabanjo University • Cyber Security Department</p>
          <p className="text-xs opacity-70 mt-2">Made with care for 100-Level CYS students</p>
        </div>
      </footer>
    </>
  );
}
