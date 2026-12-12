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
  const classCount = days.reduce((count, day) => count + day.classes.length, 0);

  return (
    <div className="min-h-screen">
      <header className="relative overflow-hidden bg-gradient-to-br from-oou-dark via-oou-purple to-violet-700 text-white">
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
        <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-5 px-5 py-5 sm:px-8 sm:py-7">
          <div className="flex min-w-0 items-center gap-3 sm:gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-sm font-extrabold tracking-wide shadow-inner sm:h-14 sm:w-14">
              OOU
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-200">Olabisi Onabanjo University</p>
              <h1 className="mt-1 truncate text-base font-bold tracking-tight sm:text-xl">Cyber Security · 100 Level</h1>
            </div>
          </div>
          <Link
            href="/admin"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-sm font-semibold text-white transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-oou-purple sm:px-4"
          >
            <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10 2a5 5 0 00-5 5v2a2 2 0 00-2 2v5a2 2 0 002 2h10a2 2 0 002-2v-5a2 2 0 00-2-2H7V7a3 3 0 015.905-.75 1 1 0 001.937-.5A5.002 5.002 0 0010 2z" />
            </svg>
            <span className="hidden sm:inline">Admin panel</span>
            <span className="sm:hidden">Admin</span>
          </Link>
        </div>

        <div className="relative mx-auto max-w-6xl px-5 pb-10 pt-5 sm:px-8 sm:pb-14 sm:pt-8">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-violet-100">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
            OOU CYS · Learn · Build · Secure
          </p>
          <h2 className="max-w-2xl text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Your week, <span className="text-amber-300">at a glance.</span>
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-violet-100 sm:text-base">
            Stay on top of lectures and make every class count.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 pb-14 pt-8 sm:px-8 sm:pt-10">
        <section aria-labelledby="schedule-heading">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-oou-accent">Weekly schedule</p>
              <h3 id="schedule-heading" className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Class timetable
              </h3>
              <p className="mt-1 text-sm text-slate-600">Your Cyber Security 100-level lectures, organized by day.</p>
            </div>
            {days.length > 0 && (
              <div className="flex items-center gap-2 self-start rounded-xl border border-violet-100 bg-white/80 px-4 py-2.5 shadow-sm sm:self-auto">
                <span className="text-sm font-bold text-oou-dark">{days.length}</span>
                <span className="text-xs text-slate-500">days</span>
                <span aria-hidden="true" className="mx-1 h-4 w-px bg-violet-100" />
                <span className="text-sm font-bold text-oou-dark">{classCount}</span>
                <span className="text-xs text-slate-500">classes</span>
              </div>
            )}
          </div>

          {days.length === 0 ? (
            <div className="rounded-2xl border border-violet-100 bg-white px-6 py-14 text-center shadow-sm sm:py-16">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-50 text-oou-purple">
                <svg aria-hidden="true" className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3M4 11h16M5 5h14a1 1 0 011 1v13a1 1 0 01-1 1H5a1 1 0 01-1-1V6a1 1 0 011-1z" />
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900">Timetable not available yet</h3>
              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
                The timetable may still be loading or hasn&apos;t been added yet. Please refresh in a little while, or check that the database has been seeded.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {days.map((day, index) => (
                <article
                  key={day.id}
                  className="day-card overflow-hidden rounded-2xl border border-violet-100/80 bg-white shadow-sm"
                >
                  <div className="flex items-center justify-between border-b border-violet-100/80 bg-gradient-to-r from-violet-50 to-white px-5 py-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-xl shadow-sm ring-1 ring-violet-100" aria-hidden="true">
                        {day.icon || '📅'}
                      </span>
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-violet-500">Day {String(index + 1).padStart(2, '0')}</p>
                        <h4 className="font-bold text-slate-900">{day.name}</h4>
                      </div>
                    </div>
                    <span className="rounded-full bg-violet-100 px-2.5 py-1 text-xs font-semibold text-oou-dark">
                      {day.classes.length} {day.classes.length === 1 ? 'class' : 'classes'}
                    </span>
                  </div>

                  <div className="p-5">
                    {day.classes.length === 0 ? (
                      <p className="rounded-xl bg-slate-50 px-3 py-4 text-sm text-slate-500">No classes scheduled</p>
                    ) : (
                      <ol className="space-y-4">
                        {day.classes.map((cls) => (
                          <li key={cls.id} className="relative flex gap-3">
                            <span aria-hidden="true" className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-violet-500 ring-4 ring-violet-50" />
                            <div className="min-w-0 flex-1">
                              <p className="text-xs font-semibold tracking-wide text-violet-700">{cls.time}</p>
                              <p className="mt-1 break-words font-bold leading-snug text-slate-900">{cls.course}</p>
                              {cls.note && (
                                <span className="mt-2 inline-flex rounded-md bg-amber-50 px-2 py-1 text-[11px] font-semibold text-amber-800 ring-1 ring-inset ring-amber-200">
                                  {cls.note}
                                </span>
                              )}
                              {cls.location && (
                                <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
                                  <svg aria-hidden="true" className="h-3.5 w-3.5 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M10 18s6-5.686 6-10A6 6 0 104 8c0 4.314 6 10 6 10zm0-7a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
                                  </svg>
                                  {cls.location}
                                </p>
                              )}
                            </div>
                          </li>
                        ))}
                      </ol>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>

      <footer className="border-t border-violet-100 bg-white/70">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-5 text-center text-xs text-slate-500 sm:flex-row sm:px-8 sm:text-left">
          <p>Olabisi Onabanjo University · Cyber Security Department</p>
          <p className="font-medium text-oou-purple">Learn · Build · Secure</p>
        </div>
      </footer>
    </div>
  );
}
