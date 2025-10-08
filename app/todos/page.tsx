import { redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/utils/supabase/server';
import { addTodo, toggleTodo, deleteTodo } from './actions';

type Todo = {
  id: string;
  user_id: string;
  title: string;
  is_complete: boolean;
  created_at: string;
};

export default async function TodosPage() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const { data } = await supabase
    .from('todos')
    .select('*')
    .order('created_at', { ascending: false });

  const todos: Todo[] = data ?? [];

  return (
    <main className="space-y-4">
      <h2 className="text-xl font-semibold">Todos</h2>

      <form action={addTodo} className="flex gap-2">
        <input name="title" placeholder="Việc cần làm..." className="border p-2 rounded flex-1" />
        <button type="submit" className="px-3 py-1 border rounded">Thêm</button>
      </form>

      <ul className="space-y-2">
        {todos.map((t) => (
          <li key={t.id} className="flex items-center gap-3">
            {/* Toggle dùng bind để truyền tham số vào server action */}
            <form action={toggleTodo.bind(null, t.id, !t.is_complete)}>
              <button className="px-2 py-1 border rounded">
                {t.is_complete ? '✅' : '⬜️'}
              </button>
            </form>

            <span className={t.is_complete ? 'line-through' : ''}>{t.title}</span>

            {/* Delete cũng dùng bind */}
            <form action={deleteTodo.bind(null, t.id)} className="ml-auto">
              <button className="px-2 py-1 border rounded">🗑</button>
            </form>
          </li>
        ))}
      </ul>
    </main>
  );
}
