const allowed = new Set(["ease","rizq","family","forgive","guidance","protection"]);
const json = (data, status=200) => new Response(JSON.stringify(data), {status, headers: {"content-type":"application/json; charset=utf-8","cache-control":"no-store"}});
export async function onRequestPost({request, env}) {
  try {
    const origin = request.headers.get("Origin");
    if (origin && origin !== new URL(request.url).origin) return json({error:"Origin not allowed"}, 403);
    if (!env.DB) return json({error:"Analytics database is not configured"}, 503);
    const length = Number(request.headers.get("content-length") || 0);
    if (length > 4096) return json({error:"Request too large"}, 413);
    const body = await request.json();
    const name = String(body.name || "").trim().slice(0,40);
    const clientId = String(body.clientId || "");
    if (!name || !/^[0-9a-f-]{36}$/i.test(clientId) || body.analyticsConsent !== true)
      return json({error:"Name, valid client ID and consent are required"}, 400);
    const eventType = ["visit","dua_prepared","worker_started"].includes(body.eventType) ? body.eventType : "visit";
    const category = allowed.has(body.category) ? body.category : null;
    const reference = typeof body.reference === "string" ? body.reference.slice(0,40) : null;
    const user = await env.DB.prepare(`
      INSERT INTO ameen_users (display_name, client_id, consent_analytics, consent_version, consented_at, first_seen_at, last_seen_at, visit_count)
      VALUES (?, ?, 1, 'single-consent-v2', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, 1)
      ON CONFLICT(client_id) DO UPDATE SET display_name=excluded.display_name, consent_analytics=1,
      consent_version='single-consent-v2', last_seen_at=CURRENT_TIMESTAMP,
      visit_count=ameen_users.visit_count + CASE WHEN ?='visit' THEN 1 ELSE 0 END
      RETURNING id
    `).bind(name, clientId, eventType).first();
    await env.DB.prepare(`
      INSERT INTO ameen_activity (user_id, activity_type, category, content_reference, automated)
      VALUES (?, ?, ?, ?, ?)
    `).bind(user.id, eventType, category, reference, body.automated === true ? 1 : 0).run();
    return json({ok:true});
  } catch (error) {
    console.error("AMEEN tracking error", error);
    return json({error:"Could not record activity"}, 500);
  }
}
