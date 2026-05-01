import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || import.meta.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || import.meta.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || import.meta.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Supabase configuration error: URL or Anon Key is missing.');
  console.info('Ensure you have added VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to the Environment Variables.');
}

export const supabase = createClient(
  supabaseUrl || 'https://rbisznamoxkfbtoereub.supabase.co',
  supabaseAnonKey || 'sb_publishable_r84f4jG633XDTC_c0O1IUw_a8AqktpK'
);
