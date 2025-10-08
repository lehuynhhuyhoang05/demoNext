import Link from 'next/link';
import { createSupabaseServerClient } from '@/utils/supabase/server';
import { signout } from './login/actions';

export default async function Home() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();

  return (
    <main className="space-y-3">
      <h1 className="text-2xl font-bold">Next + Supabase mini</h1>
      {user ? (
        <>
          <p>Xin chào: <b>{user.email}</b></p>
          <Link className="underline" href="/todos">→ Vào Todos</Link>
          <form action={signout} className="mt-2">
            <button className="px-3 py-1 border rounded">Đăng xuất</button>
          </form>
        </>
      ) : (
        <Link className="underline" href="/login">→ Đăng nhập/Đăng ký</Link>
      )}
      <p className="opacity-70">
        Health check API: <a className="underline" href="/api/health">/api/health</a>
      </p>
    </main>
  );
}
