import { redirect } from 'next/navigation';
import { getSession } from '@/lib/auth';
import AdminClient from './AdminClient';

export default async function AdminPage() {
  const session = await getSession();

  return <AdminClient isLoggedIn={!!session} username={session?.username || null} />;
}