// Supabase auth (Google, email magic link, private admin link) and cloud design storage.
import { createClient, type Session } from '@supabase/supabase-js';
import { ADMIN_DOMAIN, SUPABASE_KEY, SUPABASE_URL } from './config';
import type { Design, Settings } from './types';

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
});

export const isAdminSession = (s: Session | null) => s?.user?.app_metadata?.role === 'admin';
export const displayName = (s: Session | null) => {
  if (!s) return '';
  const u = s.user.user_metadata?.username as string | undefined;
  return u ?? s.user.email ?? 'user';
};

/** Private admin link: https://site/#admin=<secret>. Signs in the strix3 admin account; nothing to type. */
export async function adminLinkLogin(secret: string) {
  const { data, error } = await supabase.auth.signInWithPassword({ email: `strix3@${ADMIN_DOMAIN}`, password: secret });
  if (error) throw new Error('That admin link is not valid (any more).');
  return data.session;
}

/** "Continue with Google": Supabase runs the OAuth flow and sends the user back here, signed in. */
export async function signInWithGoogle() {
  const redirectTo = `${location.origin}${location.pathname}`;
  const { error } = await supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo, queryParams: { prompt: 'select_account' } } });
  if (error) throw new Error(/not enabled|unsupported provider|provider is not/i.test(error.message) ? 'Google sign-in is not switched on yet. Use the email link below for now.' : error.message);
}

export async function sendMagicLink(email: string) {
  const e = email.trim().toLowerCase();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)) throw new Error('Enter a valid email address.');
  if (e.endsWith(`@${ADMIN_DOMAIN}`)) throw new Error('That address is reserved for admin accounts.');
  const redirect = `${location.origin}${location.pathname}`;
  const { error } = await supabase.auth.signInWithOtp({ email: e, options: { emailRedirectTo: redirect, shouldCreateUser: true } });
  if (error) throw new Error(error.message);
  return e;
}

export const signOut = () => supabase.auth.signOut();

export interface CloudDesign { id: string; owner: string; name: string; design: Design; settings: Partial<Settings>; updated_at: string }

export async function saveCloudDesign(design: Design, settings: Settings, id?: string): Promise<string> {
  const row = { name: design.name, design, settings };
  if (id) {
    const { error } = await supabase.from('designs').update(row).eq('id', id);
    if (error) throw new Error(error.message);
    return id;
  }
  const { data, error } = await supabase.from('designs').insert(row).select('id').single();
  if (error) throw new Error(error.message);
  return data.id as string;
}

export async function listCloudDesigns(): Promise<CloudDesign[]> {
  const { data, error } = await supabase.from('designs').select('*').order('updated_at', { ascending: false }).limit(200);
  if (error) throw new Error(error.message);
  return (data ?? []) as CloudDesign[];
}

export async function deleteCloudDesign(id: string) {
  const { error } = await supabase.from('designs').delete().eq('id', id);
  if (error) throw new Error(error.message);
}
