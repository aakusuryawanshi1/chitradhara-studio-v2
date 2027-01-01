// Browser-safe Supabase configuration. Publishable key only; never put a secret/service-role key here.
window.chitradharaSupabase = window.supabase.createClient(
  'https://dquowlnjhudewydoggsx.supabase.co',
  'sb_publishable_2iaOT-S5OywWQuUf1Kbt-Q_w9fnOqcn',
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true
    }
  }
);
