// ========================================
// CONEXÃO COM O SUPABASE
// ========================================

const SUPABASE_URL = "https://bkbpixcqwzqtxzyccbrb.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_uYku25gitvKfddbqzBb12w_Cg6XAxi3";

// Cria a conexão com o banco de dados
const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

console.log("Supabase conectado!");