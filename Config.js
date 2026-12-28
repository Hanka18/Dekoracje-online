const SUPABASE_URL = "https://ahsfxkzldzwzdsxrcnrb.supabase.co/rest/v1/";
const SUPABASE_ANON_KEY = "sb_publishable_PbNdmDKmfDk0LFqHei_rRw_uhFoBGO2";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);
