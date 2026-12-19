'use client';
import { useEffect } from 'react';
import { supabase } from '@/lib/supabase';
export default function ViewTracker({ slug }: { slug: string }) {
  useEffect(() => { const k = 'raynet-seen-' + slug; if (sessionStorage.getItem(k)) return; sessionStorage.setItem(k, '1'); supabase?.rpc('bump_views', { p_slug: slug }); }, [slug]);
  return null;
}
