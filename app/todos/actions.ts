"use server";
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/utils/supabase/server';

export async function addTodo(formData: FormData) {
  const title = String(formData.get('title') || '').trim();
  if (!title) return;
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');
  await supabase.from('todos').insert({ title, user_id: user.id });
  revalidatePath('/todos');
}

export async function toggleTodo(id: string, nextValue: boolean) {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');
  await supabase.from('todos').update({ is_complete: nextValue }).eq('id', id).eq('user_id', user.id);
  revalidatePath('/todos');
}

export async function deleteTodo(id: string) {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');
  await supabase.from('todos').delete().eq('id', id).eq('user_id', user.id);
  revalidatePath('/todos');
}
