import { createClient } from '@supabase/supabase-js'

// ─── Replace these with your real Supabase credentials ───
// Get them from: https://supabase.com → your project → Settings → API
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || 'https://YOUR_PROJECT.supabase.co'
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || 'YOUR_ANON_KEY'

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
})

// ─── AUTH HELPERS ─────────────────────────────────────────
export const auth = {
  signUp: (email, password, fullName) =>
    supabase.auth.signUp({ email, password, options: { data: { full_name: fullName } } }),

  signIn: (email, password) =>
    supabase.auth.signInWithPassword({ email, password }),

  signOut: () => supabase.auth.signOut(),

  getUser: () => supabase.auth.getUser(),

  onAuthChange: (cb) => supabase.auth.onAuthStateChange(cb),
}

// ─── LISTINGS HELPERS ─────────────────────────────────────
export const listingsApi = {
  getAll: async ({ city, type, mode, maxPrice, furnished, verified, limit = 20, offset = 0 }) => {
    let q = supabase
      .from('listings')
      .select(`*, profiles:owner_id (full_name, phone, whatsapp, rating, review_count, is_verified, role)`)
      .eq('is_active', true)
      .order('is_featured', { ascending: false })
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1)

    if (city && city !== 'Toutes')    q = q.eq('city', city)
    if (type && type !== 'Tout')      q = q.eq('type', type)
    if (mode && mode !== 'all')       q = q.eq('mode', mode)
    if (maxPrice)                     q = q.lte('price', maxPrice)
    if (furnished)                    q = q.eq('furnished', true)
    if (verified)                     q = q.eq('is_verified', true)

    return q
  },

  getById: (id) =>
    supabase.from('listings')
      .select(`*, profiles:owner_id (*)`)
      .eq('id', id)
      .single(),

  create: (data) =>
    supabase.from('listings').insert(data).select().single(),

  update: (id, data) =>
    supabase.from('listings').update(data).eq('id', id).select().single(),

  delete: (id) =>
    supabase.from('listings').delete().eq('id', id),

  incrementViews: (id) =>
    supabase.rpc('increment_views', { listing_uuid: id }),

  getByOwner: (ownerId) =>
    supabase.from('listings')
      .select('*')
      .eq('owner_id', ownerId)
      .order('created_at', { ascending: false }),
}

// ─── SAVED LISTINGS ────────────────────────────────────────
export const savedApi = {
  getSaved: (userId) =>
    supabase.from('saved_listings')
      .select(`*, listings(*)`)
      .eq('user_id', userId),

  toggle: async (userId, listingId) => {
    const { data } = await supabase.from('saved_listings')
      .select('id').eq('user_id', userId).eq('listing_id', listingId).single()
    if (data) {
      return supabase.from('saved_listings').delete().eq('id', data.id)
    } else {
      return supabase.from('saved_listings').insert({ user_id: userId, listing_id: listingId })
    }
  },
}

// ─── MESSAGES ──────────────────────────────────────────────
export const messagesApi = {
  getConversations: (userId) =>
    supabase.from('conversations')
      .select(`*, listings(title, photos), tenant:tenant_id(full_name, avatar_url), owner:owner_id(full_name, avatar_url)`)
      .or(`tenant_id.eq.${userId},owner_id.eq.${userId}`)
      .order('last_at', { ascending: false }),

  getMessages: (convId) =>
    supabase.from('messages')
      .select(`*, sender:sender_id(full_name, avatar_url)`)
      .eq('conversation_id', convId)
      .order('created_at', { ascending: true }),

  sendMessage: async (convId, senderId, body) => {
    const { data, error } = await supabase.from('messages')
      .insert({ conversation_id: convId, sender_id: senderId, body })
    if (!error) {
      await supabase.from('conversations').update({ last_message: body, last_at: new Date().toISOString() }).eq('id', convId)
    }
    return { data, error }
  },

  startConversation: async (listingId, tenantId, ownerId, firstMessage) => {
    const { data: conv } = await supabase.from('conversations')
      .select('id').eq('listing_id', listingId).eq('tenant_id', tenantId).single()
    if (conv) return { data: conv }
    const { data: newConv, error } = await supabase.from('conversations')
      .insert({ listing_id: listingId, tenant_id: tenantId, owner_id: ownerId, last_message: firstMessage })
      .select().single()
    if (!error && firstMessage) {
      await supabase.from('messages').insert({ conversation_id: newConv.id, sender_id: tenantId, body: firstMessage })
    }
    return { data: newConv, error }
  },

  subscribeToMessages: (convId, cb) =>
    supabase.channel(`messages:${convId}`)
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages', filter: `conversation_id=eq.${convId}` }, cb)
      .subscribe(),
}

// ─── PAYMENTS ──────────────────────────────────────────────
export const paymentsApi = {
  create: (data) =>
    supabase.from('payments').insert(data).select().single(),

  update: (id, data) =>
    supabase.from('payments').update(data).eq('id', id),

  getByUser: (userId) =>
    supabase.from('payments').select('*').eq('user_id', userId).order('created_at', { ascending: false }),
}

// ─── PROFILES ──────────────────────────────────────────────
export const profilesApi = {
  get: (userId) =>
    supabase.from('profiles').select('*').eq('id', userId).single(),

  update: (userId, data) =>
    supabase.from('profiles').update(data).eq('id', userId),

  uploadAvatar: async (userId, file) => {
    const ext = file.name.split('.').pop()
    const path = `avatars/${userId}.${ext}`
    const { error } = await supabase.storage.from('avatars').upload(path, file, { upsert: true })
    if (error) return { error }
    const { data } = supabase.storage.from('avatars').getPublicUrl(path)
    return { url: data.publicUrl }
  },
}

// ─── STORAGE ───────────────────────────────────────────────
export const storageApi = {
  uploadPhoto: async (listingId, file, index) => {
    const ext = file.name.split('.').pop()
    const path = `listings/${listingId}/${index}.${ext}`
    const { error } = await supabase.storage.from('listing-photos').upload(path, file, { upsert: true })
    if (error) return { error }
    const { data } = supabase.storage.from('listing-photos').getPublicUrl(path)
    return { url: data.publicUrl }
  },
}

// ─── NOTIFICATIONS ─────────────────────────────────────────
export const notifsApi = {
  get: (userId) =>
    supabase.from('notifications').select('*').eq('user_id', userId).order('created_at', { ascending: false }).limit(30),

  markRead: (id) =>
    supabase.from('notifications').update({ read: true }).eq('id', id),

  markAllRead: (userId) =>
    supabase.from('notifications').update({ read: true }).eq('user_id', userId),
}
