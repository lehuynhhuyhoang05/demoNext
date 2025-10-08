// utils/supabase/server.ts
import { cookies } from 'next/headers';
import { createServerClient } from '@supabase/ssr';

export async function createSupabaseServerClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;
  if (!url || !key) {
    throw new Error('Missing Supabase envs');
  }

  // 🟢 Next 15: cookies() là Promise -> cần await
  const cookieStore = await cookies();

  return createServerClient(url, key, {
    cookies: {
      // đọc tất cả cookies hiện có
      getAll() {
        return cookieStore.getAll();
      },
      // GHI cookies (dùng cho signIn/signUp trong Server Actions)
      setAll(cookiesToSet) {
        for (const { name, value, ...options } of cookiesToSet) {
          cookieStore.set({ name, value, ...options });
        }
      },
    },
  });
}
