// app/api/health/route.ts
import { NextResponse } from 'next/server';

// Chạy trên Node.js runtime để tránh cảnh báo Edge (tùy chọn)
export const runtime = 'nodejs';

export async function GET() {
  return NextResponse.json({ ok: true, time: new Date().toISOString() });
}
