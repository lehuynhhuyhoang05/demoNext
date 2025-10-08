// utils/supabase/middleware.ts
import { NextResponse, type NextRequest } from 'next/server';
import { createServerClient } from '@supabase/ssr';

export async function updateSession(request: NextRequest) {
  const response = NextResponse.next({ request: { headers: request.headers } });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        // Lấy toàn bộ cookies từ request
        getAll() {
          return request.cookies.getAll();
        },
        // Set lại toàn bộ cookies vào response
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, ...options }) => {
            // dùng object form để đúng kiểu Next 15
            response.cookies.set({ name, value, ...options });
          });
        },
      },
    }
  );

  // gọi 1 API auth để buộc refresh session nếu cần
  await supabase.auth.getUser();

  return response;
}
