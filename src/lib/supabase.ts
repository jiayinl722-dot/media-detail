import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || ''
// anon public key（仅 SELECT 权限，RLS 已限制为只读，安全可放前端）
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || ''

export const SUPABASE_READY = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY)

// 未配置 Supabase 时不创建 client，避免 createClient 抛错导致整页崩溃
export const supabase: SupabaseClient | null = SUPABASE_READY
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null
