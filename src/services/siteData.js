import { supabase, isSupabaseConfigured } from '../lib/supabase';

export async function signInAdmin(email, password) {
  if (!isSupabaseConfigured) return { ok: false, reason: 'not-configured' };
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { ok: false, reason: error.message };
  return { ok: true, user: data.user };
}

export async function getAdminSession() {
  if (!isSupabaseConfigured) return null;
  const { data } = await supabase.auth.getSession();
  return data.session?.user || null;
}

export async function signOutAdmin() {
  if (!isSupabaseConfigured) return;
  await supabase.auth.signOut();
}

export async function loadSiteData() {
  if (!isSupabaseConfigured) return { ok: false, reason: 'not-configured', data: null };

  const { data, error } = await supabase
    .from('site_content')
    .select('content')
    .eq('id', 'main')
    .maybeSingle();

  if (error) return { ok: false, reason: error.message, data: null };
  return { ok: true, data: data?.content || null };
}

export async function saveSiteData(content) {
  if (!isSupabaseConfigured) return { ok: false, reason: 'not-configured' };

  const { error } = await supabase
    .from('site_content')
    .upsert(
      { id: 'main', content, updated_at: new Date().toISOString() },
      { onConflict: 'id' }
    );

  if (error) return { ok: false, reason: error.message };
  return { ok: true };
}

export function subscribeSiteData(onChange) {
  if (!isSupabaseConfigured) return null;

  return supabase
    .channel('site-content-main')
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'site_content', filter: 'id=eq.main' },
      (payload) => onChange(payload.new?.content || null)
    )
    .subscribe();
}

export async function uploadSiteImage(file, folder = 'site') {
  if (!isSupabaseConfigured) return { ok: false, reason: 'not-configured' };
  if (!file) return { ok: false, reason: 'file-required' };

  const safeName = file.name
    .toLowerCase()
    .replace(/[^a-z0-9.]+/g, '-')
    .replace(/^-|-$/g, '');
  const path = `${folder}/${Date.now()}-${safeName}`;

  const { error } = await supabase.storage
    .from('site-images')
    .upload(path, file, { cacheControl: '3600', upsert: false });

  if (error) return { ok: false, reason: error.message };

  const { data } = supabase.storage
    .from('site-images')
    .getPublicUrl(path);

  return { ok: true, url: data.publicUrl };
}
