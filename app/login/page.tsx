import { login, signup } from './actions';

export default function LoginPage() {
  return (
    <main className="space-y-4">
      <h2 className="text-xl font-semibold">Đăng nhập / Đăng ký</h2>

      <form action={login} className="grid gap-2 max-w-sm">
        <input name="email" type="email" placeholder="Email" required className="border p-2 rounded" />
        <input name="password" type="password" placeholder="Mật khẩu" required className="border p-2 rounded" />
        <div className="flex gap-2">
          <button type="submit" className="px-3 py-1 border rounded">Đăng nhập</button>
          <button formAction={signup} className="px-3 py-1 border rounded">Đăng ký</button>
        </div>
      </form>
    </main>
  );
}
