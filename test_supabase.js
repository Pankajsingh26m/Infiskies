const { createServerClient } = require('@supabase/ssr');
try {
  createServerClient('https://wkofakwigvjuvxzclykp.supabase.co', undefined, { cookies: {} });
  console.log("DID NOT THROW");
} catch (e) {
  console.log("THREW ERROR:", e.message);
}
