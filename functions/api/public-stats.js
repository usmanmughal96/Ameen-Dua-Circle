const json = (data, status=200) => new Response(JSON.stringify(data), {status, headers: {"content-type":"application/json; charset=utf-8","cache-control":"no-store"}});
export async function onRequestGet({env}) {
  if (!env.DB) return json({error:"Analytics database is not configured"}, 503);
  try {
    const [summary, events, categories] = await Promise.all([
      env.DB.prepare(`SELECT COUNT(*) AS total_users, COALESCE(SUM(visit_count),0) AS total_visits,
        SUM(CASE WHEN last_seen_at >= datetime('now','-7 days') THEN 1 ELSE 0 END) AS active_7d,
        COUNT(*) AS consented_users FROM ameen_users WHERE consent_analytics=1`).first(),
      env.DB.prepare(`SELECT activity_type,COUNT(*) AS total FROM ameen_activity
        GROUP BY activity_type ORDER BY activity_type`).all(),
      env.DB.prepare(`SELECT category,COUNT(*) AS total FROM ameen_activity
        WHERE category IS NOT NULL GROUP BY category ORDER BY total DESC`).all()
    ]);
    return json({summary,events:events.results || [],categories:categories.results || []});
  } catch (error) {
    console.error("AMEEN public stats error", error);
    return json({error:"Dashboard data unavailable"}, 500);
  }
}
