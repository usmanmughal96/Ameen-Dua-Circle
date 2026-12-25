const json = (data, status=200) => new Response(JSON.stringify(data), {status, headers: {"content-type":"application/json; charset=utf-8","cache-control":"no-store"}});
function safeEqual(a,b) {
  const x = new TextEncoder().encode(a), y = new TextEncoder().encode(b);
  let diff = x.length ^ y.length;
  for (let i=0; i<Math.max(x.length,y.length); i++) diff |= (x[i] || 0) ^ (y[i] || 0);
  return diff === 0;
}
export async function onRequestGet({request, env}) {
  const supplied = request.headers.get("x-ameen-admin-key") || "";
  const expected = env.AMEEN_ADMIN_PASSWORD || "";
  if (!expected || !safeEqual(supplied, expected)) return json({error:"Unauthorized"}, 401);
  if (!env.DB) return json({error:"Database is not configured"}, 503);
  try {
    const [summary, users, activity] = await Promise.all([
      env.DB.prepare(`SELECT COUNT(*) AS total_users,
        SUM(CASE WHEN last_seen_at >= datetime('now','-7 days') THEN 1 ELSE 0 END) AS active_7d,
        SUM(CASE WHEN consent_analytics=1 THEN 1 ELSE 0 END) AS consented_users,
        COALESCE(SUM(visit_count),0) AS total_visits FROM ameen_users`).first(),
      env.DB.prepare(`SELECT id,display_name,first_seen_at,last_seen_at,visit_count,consent_analytics
        FROM ameen_users WHERE consent_analytics=1 ORDER BY last_seen_at DESC LIMIT 200`).all(),
      env.DB.prepare(`SELECT u.display_name,a.activity_type,a.category,a.content_reference,a.automated,a.created_at
        FROM ameen_activity a JOIN ameen_users u ON u.id=a.user_id
        WHERE u.consent_analytics=1 ORDER BY a.created_at DESC LIMIT 200`).all()
    ]);
    return json({summary, users:users.results || [], activity:activity.results || []});
  } catch (error) {
    console.error("AMEEN admin error", error);
    return json({error:"Dashboard data unavailable"}, 500);
  }
}
