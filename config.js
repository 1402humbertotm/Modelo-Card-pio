/* =====================================================================
   CONEXÃO COM O SUPABASE (opcional)
   Vazio = modo demonstração: o painel funciona, mas tudo fica salvo
   só no navegador de quem está usando.
   Preenchido = produtos, fotos e pedidos ficam na nuvem e o site
   mostra as alterações do painel para todos os clientes.
   Pegue os dois valores em: Supabase > Project Settings > API
   ===================================================================== */
window.CARDAPIO_CONFIG = {
  supabaseUrl: "",   // ex.: "https://abcdefghijk.supabase.co"
  supabaseKey: ""    // chave "anon" ou "publishable" (nunca a service_role/secret)
};
