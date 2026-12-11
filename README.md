# OOU 100-Level Cyber Security Timetable

Beautiful, mobile-friendly website for the **Olabisi Onabanjo University (OOU)** 100-Level Cyber Security students' weekly timetable.

**Live site:** (will be available after Vercel deployment)

## Features

- Clean purple-themed design matching the official flyer
- Responsive day cards for Monday – Friday
- Shows course codes, times, virtual indicators, and locations (Computer Lab, Senate Chamber, etc.)
- **Admin panel** to easily update the schedule
- Changes can be saved in-browser or exported as JSON for permanent repo update

## How to Update the Timetable (Admin)

1. Go to `/admin.html` (or click **Admin Panel** on the main page)
2. Password: `ooucys2026`
3. Edit any day, add/remove classes, change times, notes or locations
4. Click **Save Changes** → updates appear for you on this browser immediately
5. (Recommended for everyone) Click **Export JSON**, then replace the content of `data.js` in this repo with the new data and push. The site will update for all users after Vercel redeploys.

## Tech

- Pure HTML + Tailwind CSS (CDN) + Vanilla JS
- No build step required
- Data lives in `data.js`

## Deploy on Vercel

1. Import this repository in [Vercel](https://vercel.com/new)
2. Framework Preset: **Other**
3. Deploy. Done!

---

**OOU CYS • Learn • Build • Secure**  
*ACR Funke Cares* 💜