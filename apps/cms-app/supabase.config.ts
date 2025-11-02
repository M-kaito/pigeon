export interface SupabaseEnvironmentConfig {
  url: string
  anonKey: string
  serviceRoleKey?: string
}

export interface SupabaseClientOptionsLike {
  auth?: { persistSession?: boolean; detectSessionInUrl?: boolean }
}

export const defaultSupabaseClientOptions: SupabaseClientOptionsLike = {
  auth: { persistSession: true, detectSessionInUrl: true },
}

export const loadSupabaseConfig = (): SupabaseEnvironmentConfig => {
  const url = process.env.SUPABASE_URL ?? ''
  const anonKey = process.env.SUPABASE_ANON_KEY ?? ''

  if (!url || !anonKey) {
    console.warn('[cms-app] Supabase環境変数が未設定です')
  }

  return { url, anonKey }
}
