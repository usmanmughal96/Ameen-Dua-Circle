const { neon } = require("@neondatabase/serverless");
module.exports=async function(req,res){
 if(req.method!=="GET")return res.status(405).json({error:"Method not allowed"});
 try{
  if(!process.env.DATABASE_URL)return res.status(503).json({error:"Analytics is not configured"});
  const sql=neon(process.env.DATABASE_URL);
  const [summary,events,categories]=await Promise.all([
   sql`SELECT COUNT(*)::int AS total_users, COALESCE(SUM(visit_count),0)::int AS total_visits, COUNT(*) FILTER (WHERE last_seen_at >= NOW()-INTERVAL '7 days')::int AS active_7d, COUNT(*)::int AS consented_users FROM ameen_users WHERE consent_analytics=true`,
   sql`SELECT activity_type, COUNT(*)::int AS total FROM ameen_activity a JOIN ameen_users u ON u.id=a.user_id WHERE u.consent_analytics=true GROUP BY activity_type ORDER BY activity_type`,
   sql`SELECT category, COUNT(*)::int AS total FROM ameen_activity a JOIN ameen_users u ON u.id=a.user_id WHERE u.consent_analytics=true AND category IS NOT NULL GROUP BY category ORDER BY total DESC`
  ]);
  res.setHeader("Cache-Control","no-store");
  return res.status(200).json({summary:summary[0],events,categories});
 }catch(e){console.error("AMEEN public stats error",e);return res.status(500).json({error:"Dashboard data unavailable"});}
};
