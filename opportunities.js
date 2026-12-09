import { supabase } from '../lib/supabase';
import { DEMO } from '../data/demo';

export const usingDemoData = !supabase;

export async function listOpportunities() {
  if (!supabase) return DEMO;
  const { data, error } = await supabase
    .from('opportunities')
    .select('*')
    .eq('is_published', true)
    .order('deadline', { ascending: true, nullsFirst: false });
  if (error) throw error;
  return data;
}
