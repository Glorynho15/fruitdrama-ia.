/**
 * FruitDrama AI V4 — Cloudflare Worker API starter
 * Deploy with: npx wrangler deploy
 * Set provider credentials with: npx wrangler secret put VIDEO_PROVIDER_API_KEY
 *
 * IMPORTANT: This starter deliberately does not invent a free video provider.
 * Connect a provider whose API terms, free quota, and commercial rights you have verified.
 */
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type,Authorization"
};
const json = (body, status=200) => new Response(JSON.stringify(body), {
  status, headers: {...cors, "Content-Type":"application/json; charset=utf-8"}
});
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") return new Response(null,{headers:cors});
    if (url.pathname === "/api/health" && request.method === "GET") {
      return json({
        ok:true,
        app:"FruitDrama AI V4",
        provider: env.VIDEO_PROVIDER_NAME || "non configuré",
        videoConfigured: Boolean(env.VIDEO_PROVIDER_API_KEY && env.VIDEO_PROVIDER_URL),
        message: "API en ligne. Le moteur vidéo doit être configuré."
      });
    }
    if (url.pathname === "/api/video" && request.method === "POST") {
      let body;
      try { body = await request.json(); } catch { return json({error:"JSON invalide."},400); }
      if (!body.prompt || typeof body.prompt !== "string" || body.prompt.length > 6000) {
        return json({error:"Le prompt est obligatoire et limité à 6 000 caractères."},400);
      }
      if (!env.VIDEO_PROVIDER_API_KEY || !env.VIDEO_PROVIDER_URL) {
        return json({
          status:"not_configured",
          error:"Moteur vidéo non configuré.",
          message:"Le Worker est connecté, mais aucun fournisseur vidéo n'est encore raccordé. Ajoute l'URL API et la clé comme secrets Cloudflare après avoir vérifié le quota gratuit du fournisseur."
        },503);
      }
      // Generic adapter contract: provider must accept {prompt, aspect_ratio}.
      // Adapt request/response mapping to the selected vendor's official API.
      try {
        const upstream = await fetch(env.VIDEO_PROVIDER_URL, {
          method:"POST",
          headers:{
            "Authorization":`Bearer ${env.VIDEO_PROVIDER_API_KEY}`,
            "Content-Type":"application/json"
          },
          body:JSON.stringify({
            prompt:body.prompt,
            aspect_ratio:body.aspect_ratio || "9:16"
          })
        });
        const contentType = upstream.headers.get("content-type") || "";
        if (!upstream.ok) {
          const detail = (await upstream.text()).slice(0,1200);
          return json({status:"provider_error",error:`Le fournisseur a répondu ${upstream.status}.`,detail},502);
        }
        if (contentType.includes("application/json")) {
          const result = await upstream.json();
          return json({status:"submitted",result,message:"Le fournisseur a accepté la demande. L'adaptateur de suivi/téléchargement doit être configuré selon son API."},202);
        }
        return new Response(upstream.body,{status:200,headers:{...cors,"Content-Type":contentType || "video/mp4"}});
      } catch (err) {
        return json({status:"network_error",error:"Échec de connexion au fournisseur vidéo."},502);
      }
    }
    return json({error:"Route introuvable."},404);
  }
};
