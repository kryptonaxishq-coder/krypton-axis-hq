// Krypton Axis Configuration
const AXIS_CONFIG = {
  SUPABASE_URL: "https://hmaacrysitvzmokumlmq.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_4iRVTr6nnP_txa8jCR7gUw_oiZirI00",
  UPI_ID: "kryptonaxis@okaxis",
  BUSINESS_NAME: "Krypton Axis"
};

const supabaseClient = window.supabase.createClient(
  AXIS_CONFIG.SUPABASE_URL,
  AXIS_CONFIG.SUPABASE_ANON_KEY
);