import { createClient } from "npm:@supabase/supabase-js@2";

const supabaseUrl = Deno.env.get("SUPABASE_URL");
const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
const siteOrigin = Deno.env.get("SITE_ORIGIN");
const siteUrl = Deno.env.get("SITE_URL");

const corsHeaders = {
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Origin": siteOrigin || "null",
  "Vary": "Origin"
};

function respond(body: Record<string, string>, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" }
  });
}

Deno.serve(async request => {
  if (request.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (request.method !== "POST") return respond({ error: "Méthode non autorisée." }, 405);
  if (!supabaseUrl || !anonKey || !serviceRoleKey || !siteOrigin || !siteUrl) {
    return respond({ error: "La fonction d’invitation n’est pas configurée." }, 500);
  }
  if (request.headers.get("origin") !== siteOrigin) {
    return respond({ error: "Origine non autorisée." }, 403);
  }

  const authorization = request.headers.get("Authorization");
  if (!authorization?.startsWith("Bearer ")) {
    return respond({ error: "Connexion administrateur requise." }, 401);
  }

  const userClient = createClient(supabaseUrl, anonKey, {
    global: { headers: { Authorization: authorization } },
    auth: { persistSession: false }
  });
  const adminClient = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false }
  });

  const { data: userResult, error: userError } = await userClient.auth.getUser();
  if (userError || !userResult.user) return respond({ error: "Session invalide." }, 401);

  const { data: owner, error: ownerError } = await adminClient
    .from("admin_users")
    .select("role")
    .eq("user_id", userResult.user.id)
    .maybeSingle();

  if (ownerError) return respond({ error: "Impossible de vérifier les droits." }, 500);
  if (owner?.role !== "owner") return respond({ error: "Seul le propriétaire peut inviter un éditeur." }, 403);

  let email: string;
  try {
    const body = await request.json();
    email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  } catch {
    return respond({ error: "Corps de requête invalide." }, 400);
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return respond({ error: "Adresse e-mail invalide." }, 400);
  }

  const { data: inviteResult, error: inviteError } = await adminClient.auth.admin
    .inviteUserByEmail(email, { redirectTo: `${siteUrl}/admin.html` });
  if (inviteError) return respond({ error: inviteError.message }, 400);

  const { error: roleError } = await adminClient.from("admin_users").insert({
    user_id: inviteResult.user.id,
    email,
    role: "editor"
  });

  if (roleError) {
    await adminClient.auth.admin.deleteUser(inviteResult.user.id);
    return respond({ error: "Invitation annulée : impossible d’attribuer le rôle éditeur." }, 500);
  }

  return respond({ message: `Invitation envoyée à ${email}.` });
});
