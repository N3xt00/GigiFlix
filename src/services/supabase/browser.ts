import { createBrowserClient } from '@supabase/ssr'
import { supabaseConfig } from '@/config/supabase'

export function createBrowserClientSupabase() {
  return createBrowserClient(supabaseConfig.url!, supabaseConfig.anonKey!)
}
