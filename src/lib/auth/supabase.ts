// Supabase Auth Helper
// Install: npm install @supabase/supabase-js

let supabaseClient: any = null

async function getClient() {
  if (supabaseClient) return supabaseClient
  try {
    const { createClient } = await import('@supabase/supabase-js')
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
    if (!url || !key) return null
    supabaseClient = createClient(url, key)
    return supabaseClient
  } catch {
    return null
  }
}

export async function signIn(email: string, password: string) {
  const client = await getClient()
  if (!client) return { success: false, error: 'Supabase not configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local' }
  try {
    const { data, error } = await client.auth.signInWithPassword({ email, password })
    if (error) return { success: false, error: error.message }
    return { success: true, user: data.user }
  } catch { return { success: false, error: 'Network error' } }
}

export async function signUp(email: string, password: string, name: string, phone?: string) {
  const client = await getClient()
  if (!client) return { success: false, error: 'Supabase not configured' }
  try {
    const { data, error } = await client.auth.signUp({ email, password, options: { data: { name, phone: phone || '' } } })
    if (error) return { success: false, error: error.message }
    return { success: true, user: data.user }
  } catch { return { success: false, error: 'Network error' } }
}

export async function resetPassword(email: string) {
  const client = await getClient()
  if (!client) return { success: false, error: 'Supabase not configured' }
  try {
    const { error } = await client.auth.resetPasswordForEmail(email, {
      redirectTo: `${process.env.NEXT_PUBLIC_APP_URL || ''}/auth/reset`,
    })
    if (error) return { success: false, error: error.message }
    return { success: true }
  } catch { return { success: false, error: 'Network error' } }
}

export async function signOut() {
  const client = await getClient()
  if (client) await client.auth.signOut()
}

export async function getUser() {
  const client = await getClient()
  if (!client) return null
  const { data: { user } } = await client.auth.getUser()
  return user
}
