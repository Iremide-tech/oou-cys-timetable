# OOU 100-Level Cyber Security Timetable

Modern **Next.js 14** website for the Olabisi Onabanjo University (OOU) 100-Level Cyber Security students' weekly timetable.

**Features**
- Beautiful purple-themed responsive UI matching the official flyer
- Real PostgreSQL database (Prisma)
- Secure admin panel with login
- Full CRUD for days and classes — changes are instantly visible to the whole class
- Deployed on Vercel

## Live Site
https://oou-cys-timetable.vercel.app  
(Admin: `/admin`)

## Tech Stack
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Prisma + PostgreSQL
- JWT cookie auth for admin

## Quick Setup (Local)

1. Clone the repo
2. Copy environment variables:
   ```bash
   cp .env.example .env
   ```
3. Create a free PostgreSQL database (recommended: [Neon](https://neon.tech) or Vercel Postgres)
4. Put the connection string in `.env` as `DATABASE_URL`
5. Install & push schema + seed:
   ```bash
   npm install
   npx prisma db push
   npx tsx prisma/seed.ts
   ```
6. Run:
   ```bash
   npm run dev
   ```

Default admin credentials after seeding:
- **Username:** `admin`
- **Password:** `ooucys2026`

## Deploy on Vercel

1. The project is already linked to this GitHub repo.
2. In the Vercel dashboard → Project → Settings → Environment Variables, add:
   - `DATABASE_URL` → your Neon / Vercel Postgres connection string
   - `JWT_SECRET` → any long random string
3. Redeploy (or push a commit).
4. After first deploy, run the seed once (you can use Vercel CLI or a one-time script):
   ```bash
   npx prisma db push
   npx tsx prisma/seed.ts
   ```
   (Or connect to the DB with Prisma Studio / Neon SQL editor and insert the seed data.)

## Admin Panel

Go to `/admin` → login → edit any day/class → click **Save to Database**.  
All students will immediately see the updated timetable.

---

**OOU CYS • Learn • Build • Secure**  
*ACR Funke Cares* 💜