export const SUPABASE_CONFIG_STATUS = {
  isConfigured: Boolean(
    import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY
  ),
  mode: 'demo',
};